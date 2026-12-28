"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductGalleryItem } from "@/lib/product-utils";

type ProductGalleryProps = {
  productName: string;
  items: ProductGalleryItem[];
  videoSrc?: string;
};

export default function ProductGallery({ productName, items, videoSrc }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex];
  const conceptSeries = items.length === 6 && items[0].id === "made-to-order-concept";
  const preserveFullImage = conceptSeries || active.id === "made-to-order-concept" || active.src.endsWith("/custom-food-squishy-fidget-toys.png") || active.src.includes("/house-squishy/") || active.src.includes("/stretchy-toys/") || active.src.includes("/transparent-gel-cube-squishy/") || active.src.includes("/apple-squishy/") || active.src.includes("/cat-soft-rubber-squishy-toys/") || active.src.includes("/custom-pickle-squishy-stress-balls/") || active.src.includes("/custom-mushroom-pu-squishy-toys/") || active.src.includes("/custom-tooth-shaped-pu-stress-balls/") || active.src.includes("/custom-tpr-kitten-squishy-multipack/") || active.src.includes("/custom-twisted-marshmallow-squishy/") || active.src.includes("/custom-bull-mascot-stress-toy/");
  const imageFit = active.src.includes("custom-pu-cruise-ship-squishy") || active.src.includes("dumpling-squishy-blind-box") || active.src.includes("custom-croissant-squishy") || active.src.includes("dumpling-advent-calendar-") || active.src.includes("pu-wrist-reflex-training-ball") || active.src.includes("custom-pu-high-rebound-ball") || active.src.includes("premium-custom-pu-character-figure") || active.src.includes("ultra-slow-rising-realistic-pu-food-squishy") || active.src.includes("custom-toast-waffle-pu-squishy-toys") ? "object-contain" : "object-cover";
  const useOriginalImage = active.src.includes("ready-stock-halloween-butter-bar-squishy") || active.src.includes("ready-stock-chocolate-bar-squishy") || active.src.includes("squeaky-tongue-popping-animal-squishy");

  return (
    <div>
      <div className={`relative ${conceptSeries ? "aspect-square max-w-lg mx-auto" : "aspect-[4/3]"} overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm`}>
        <Image
          key={active.src}
          src={active.src}
          alt={`${productName} — ${active.label}`}
          width={1200}
          height={900}
          sizes="(max-width: 1024px) 100vw, 52vw"
          className={`h-full w-full ${preserveFullImage ? "object-contain" : imageFit}`}
          priority
          unoptimized={conceptSeries || useOriginalImage}
        />
      </div>
      {conceptSeries && (
        <p aria-live="polite" className="mt-3 text-center text-xs leading-5 text-slate-600">
          <strong>{active.label}</strong> · All six views are AI illustrations. Confirm the feel and recovery on a physical sample.
        </p>
      )}
      {items.length > 1 && (
        <div className={conceptSeries ? "mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6" : items.length === 5 ? "mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5" : "mt-4 grid grid-cols-4 gap-3"}>
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              className={`overflow-hidden rounded-2xl border bg-white transition ${
                activeIndex === index
                  ? "border-blue-600 ring-2 ring-blue-600/20"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className={conceptSeries ? "relative aspect-square" : "relative aspect-[4/3]"}>
                <Image
                  src={item.src}
                  alt={`${productName} — ${item.label}`}
                  width={400}
                  height={300}
                  sizes="(max-width: 1024px) 25vw, 13vw"
                  className={`h-full w-full ${preserveFullImage ? "object-contain" : imageFit}`}
                  unoptimized={conceptSeries || item.src.includes("ready-stock-halloween-butter-bar-squishy") || item.src.includes("ready-stock-chocolate-bar-squishy") || item.src.includes("squeaky-tongue-popping-animal-squishy")}
                />
              </div>
              <span className="block px-2 py-2 text-[10px] font-bold leading-tight text-slate-600">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      )}
      {videoSrc && (
        <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-950 shadow-sm">
          <video
            controls
            playsInline
            preload="metadata"
            poster={items[0].src}
            aria-label={`${productName} squeeze and product demonstration video`}
            className={(videoSrc.includes("custom-pu-dumpling-squishy") || videoSrc.includes("premium-custom-pu-character-figure") || videoSrc.includes("ultra-slow-rising-realistic-pu-food-squishy")) ? "mx-auto aspect-[9/16] max-h-[720px] w-full object-contain" : "aspect-video w-full object-cover"}
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          <p className="px-5 py-3 text-xs font-bold text-slate-300">
            {videoSrc.includes("custom-pu-dumpling-squishy") ? "Reference sample video · facial design differs from the revised visualizations" : "Product demonstration · appearance, squeeze feel and recovery"}
          </p>
        </div>
      )}
    </div>
  );
}
