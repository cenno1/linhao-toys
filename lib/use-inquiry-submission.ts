"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { canTrackAnalytics, getQuoteEntry, trackEvent } from "@/lib/analytics";
import { identifyAiTrafficSource } from "@/lib/ai-traffic-source";
import { addAttributionToMailto, createInquiryAttribution, type InquiryAttribution } from "@/lib/inquiry-attribution";
import { buildProductInquiryMailtoFromForm, type ProductInquiryFormData } from "@/lib/product-utils";

function formContext(form: HTMLFormElement | null, productName: string, formName: string) {
  const entry = getQuoteEntry(form);
  return {
    form_name: formName, product_name: productName, source_page: window.location.pathname,
    ...(entry ? { quote_entry: entry } : {}),
  };
}

function validationDetails(input: HTMLInputElement) {
  // The wholesale table uses style names as input names. Send only fixed categories.
  const field = input.type === "number" || input.name === "quantity" ? "quantity"
    : input.name === "email" ? "email"
    : input.name === "market" || input.name === "destination" ? "destination"
    : input.name === "referenceUrl" ? "reference_url" : "other";
  const validity = input.validity;
  const reason = validity.valueMissing ? "required"
    : validity.rangeUnderflow ? "below_minimum"
    : validity.rangeOverflow ? "above_maximum"
    : validity.stepMismatch ? "invalid_step"
    : validity.typeMismatch || validity.patternMismatch || validity.badInput ? "invalid_format" : "invalid";
  return { validation_field: field, validation_reason: reason };
}

export function useInquirySubmission(productName: string, formName: string) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [fallbackHref, setFallbackHref] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const busy = useRef(false);
  const started = useRef(false);
  const attempt = useRef<{ signature: string; attribution: InquiryAttribution } | null>(null);
  const context = () => formContext(formRef.current, productName, formName);

  useEffect(() => {
    const form = formRef.current;
    if (!form || typeof IntersectionObserver === "undefined") return;
    const fields = form.querySelectorAll('input:not([type="hidden"]):not([name="website"]), textarea, select');
    let viewed = false;
    const observer = new IntersectionObserver(entries => {
      if (viewed || document.hidden || !entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.5)) return;
      viewed = trackEvent("inquiry_form_view", formContext(form, productName, formName));
      if (viewed) observer.disconnect();
    }, { threshold: 0.5 });

    function observeFields() {
      observer.disconnect();
      if (!viewed && !document.hidden && canTrackAnalytics()) {
        fields.forEach(field => observer.observe(field));
      }
    }

    observeFields();
    window.addEventListener("linhao-consent-accepted", observeFields);
    document.addEventListener("visibilitychange", observeFields);
    return () => {
      observer.disconnect();
      window.removeEventListener("linhao-consent-accepted", observeFields);
      document.removeEventListener("visibilitychange", observeFields);
    };
  }, [formName, productName]);

  function markStarted() {
    if (!started.current) {
      started.current = trackEvent("inquiry_form_start", context());
    }
    if (status === "success" || status === "error") setStatus("idle");
  }

  function markInvalid(event?: SyntheticEvent<HTMLFormElement> | "quantity" | "destination") {
    let details;
    if (event && typeof event !== "string") {
      // The browser emits an invalid event per failing input. Count only the first.
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || input !== event.currentTarget.querySelector("input:invalid")) return;
      details = validationDetails(input);
    } else {
      details = { validation_field: event ?? "other", validation_reason: event ? "required" : "invalid" };
    }
    markStarted();
    trackEvent("inquiry_validation_error", { ...context(), ...details });
  }

  async function submit(form: ProductInquiryFormData, website = "") {
    if (busy.current) return false;
    const honeypot = Boolean(website.trim());
    if (!honeypot) markStarted();
    busy.current = true;
    setStatus("sending");
    const signature = JSON.stringify({ productName, ...form, website });
    // Keep the same ID and attribution when retrying an unchanged request.
    if (!attempt.current || attempt.current.signature !== signature) {
      attempt.current = { signature, attribution: createInquiryAttribution() };
    }
    const attribution = attempt.current.attribution;
    const aiSource = identifyAiTrafficSource(attribution.referrerHost, attribution.utmSource);
    const eventData = { ...context(), lead_id: attribution.leadId, landing_page: attribution.landingPage,
      ai_source_platform: aiSource.platform, ai_source_basis: aiSource.basis };
    setFallbackHref(addAttributionToMailto(buildProductInquiryMailtoFromForm(productName, form), attribution));
    if (!honeypot) trackEvent("inquiry_submit_attempt", eventData);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName, ...form, ...attribution, website }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error("Submission not accepted");
      setStatus("success");
      // The API also replies ok to honeypots but returns a lead ID only for accepted mail.
      if (!honeypot && result.leadId === attribution.leadId) {
        trackEvent("generate_lead", eventData);
        trackEvent("quote_form_submit", eventData);
      }
      attempt.current = null;
      started.current = false;
      return true;
    } catch {
      setStatus("error");
      if (!honeypot) trackEvent("inquiry_submit_error", eventData);
      return false;
    } finally {
      window.clearTimeout(timer);
      busy.current = false;
    }
  }
  return { status, fallbackHref, formRef, markStarted, markInvalid, submit };
}
