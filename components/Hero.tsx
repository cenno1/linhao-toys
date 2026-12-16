"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import WhatsAppButton from "@/components/WhatsAppButton";

const HERO_VIDEO = "/videos/oem-market-squishy-showcase.mp4";
const HERO_POSTER = "/images/products/glitter-bao-bun/hero.webp";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const desktop = window.matchMedia("(min-width: 769px)");
    if (!video) return;

    const startVideo = () => {
      if (!desktop.matches) {
        video.pause();
        video.removeAttribute("src");
        video.load();
        return;
      }

      if (!video.src) {
        video.poster = HERO_POSTER;
        video.src = HERO_VIDEO;
        video.load();
      }

      void video.play().catch(() => {
        // The canplay listener below retries once enough video data is available.
      });
    };

    video.addEventListener("canplay", startVideo);
    desktop.addEventListener("change", startVideo);
    startVideo();

    return () => {
      video.removeEventListener("canplay", startVideo);
      desktop.removeEventListener("change", startVideo);
    };
  }, []);

  return (
    <section className="v7-hero v7-hero-video">
      <div className="v7-hero-bg" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        {/* The mobile LCP image is intentionally served directly from the CDN.
            This avoids a cold Next Image optimization request before first paint. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="v7-hero-bg-fallback"
          src={HERO_POSTER}
          alt=""
          fetchPriority="high"
          decoding="sync"
        />
      </div>
      <div className="v7-hero-overlay" aria-hidden="true" />

      <div className="shell v7-hero-content">
        <div className="v7-copy">
          <span className="eyebrow">CUSTOM PU TOYS · EXISTING-MOLD TPR</span>
          <h1>
            Custom PU squishy toys
            <br />
            <span>for global buyers.</span>
          </h1>
          <p>
            Turn your artwork into PU character, food and animal squishy toys.
            Customize shape, colors, softness, scent and packaging. TPR projects
            use existing molds with custom colors, logos, hand feel and packaging.
          </p>
          <div className="hero-actions">
            <WhatsAppButton context="hero" />
            <a className="btn btn-primary btn-lg" href="#products">
              Explore product cases
            </a>
            <Link
              className="btn btn-outline btn-lg v7-hero-btn-outline"
              href="/contact"
            >
              Start an OEM project
            </Link>
          </div>
          <div className="v7-proof">
            <div>
              <b>1,000 pieces</b>
              <span>per shape and per color</span>
            </div>
            <div>
              <b>12–15 days</b>
              <span>sampling; delivery separate</span>
            </div>
            <div>
              <b>25–30 days</b>
              <span>bulk production; freight separate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

