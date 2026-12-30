"use client";

import type { FormEvent } from "react";
import InquiryActions from "@/components/InquiryActions";
import type { Locale } from "@/lib/localized-catalog";
import { useInquirySubmission } from "@/lib/use-inquiry-submission";

const labels = {
  es: {
    heading: "¿Qué quiere fabricar?",
    email: "Correo electrónico", quantity: "Cantidad estimada", country: "País de entrega",
    quantityHint: "Ej. 1000 por forma y color",
    details: "Detalles del proyecto (opcional)",
    hint: "Forma, tamaño, enlace al diseño, embalaje y fecha de entrega",
    send: "Solicitar cotización",
  },
  de: {
    heading: "Was möchten Sie anfertigen lassen?",
    email: "E-Mail-Adresse", quantity: "Geplante Stückzahl", country: "Lieferland",
    quantityHint: "Z. B. 1.000 je Form und Farbe",
    details: "Projektdetails (optional)",
    hint: "Form, Größe, Link zum Entwurf, Verpackung und Liefertermin",
    send: "Angebot anfordern",
  },
};

const field = "mt-2 block w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-base font-normal text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600";

export default function LocalizedPuQuote({ locale }: { locale: Locale }) {
  const copy = labels[locale];
  const formName = locale + "_pu_quote";
  const { formRef, ...inquiry } = useInquirySubmission("Custom PU squishies (" + locale.toUpperCase() + ")", formName);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const sent = await inquiry.submit({
      email: value("email"), market: value("market"), quantity: value("quantity"),
      requirements: value("requirements"), projectType: "Custom OEM / ODM product",
      company: "", timeline: "", packaging: "", referenceUrl: "",
    }, value("website"));
    if (sent) form.reset();
  }

  return (
    <form id="quote-form" aria-labelledby="local-quote-heading" method="post" ref={formRef}
      onSubmit={send} onChange={inquiry.markStarted} onInvalidCapture={inquiry.markInvalid}
      aria-busy={inquiry.status === "sending"} className="min-w-0 scroll-mt-8 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7">
      <h3 className="mb-4 text-xl font-black text-slate-950" id="local-quote-heading">{copy.heading}</h3>
      <fieldset disabled={inquiry.status === "sending"} className="mb-5 grid min-w-0 gap-4 text-sm font-bold text-slate-700 sm:grid-cols-2">
        <label className="hidden" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <label className="sm:col-span-2">{copy.email}
          <input name="email" required type="email" autoComplete="email" maxLength={320} className={field} />
        </label>
        <label>{copy.quantity}
          <input name="quantity" required maxLength={100} placeholder={copy.quantityHint} className={field} />
        </label>
        <label>{copy.country}
          <input name="market" required autoComplete="country-name" maxLength={200} className={field} />
        </label>
        <label className="sm:col-span-2">{copy.details}
          <textarea name="requirements" rows={3} maxLength={3000} placeholder={copy.hint} className={field} />
        </label>
      </fieldset>
      <InquiryActions locale={locale} label={copy.send} status={inquiry.status} fallbackHref={inquiry.fallbackHref} location={formName} />
    </form>
  );
}
