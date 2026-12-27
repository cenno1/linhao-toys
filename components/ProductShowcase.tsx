"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { products, type ProductFilterGroup } from "@/lib/products";

type FilterOption = { label: string; value: "all" | ProductFilterGroup };

type ProductShowcaseProps = {
  initialFilter?: FilterOption["value"];
  productSlugs?: string[];
  prioritySlugs?: string[];
  cardDescriptions?: Record<string, string>;
  cardTags?: Record<string, string>;
  cardGuides?: Record<string, { href: string; label: string }>;
  showFilters?: boolean;
  limit?: number;
  newSquishyCount?: number;
  imageFit?: "cover" | "contain";
  showCatalogLink?: boolean;
  eyebrow?: string;
  heading?: string;
  description?: string;
};

const filters: FilterOption[] = [
  { label: "All", value: "all" },
  { label: "Squishy", value: "squishy" },
  { label: "Plush", value: "plush" },
  { label: "Bag Charms", value: "bag-charms" },
  { label: "Emotional Gifts", value: "emotional-gifts" },
  { label: "OEM", value: "oem" },
];

export default function ProductShowcase({
  initialFilter = "all",
  productSlugs,
  prioritySlugs,
  cardDescriptions,
  cardTags,
  cardGuides,
  showFilters = true,
  limit,
  newSquishyCount = 0,
  imageFit = "cover",
  showCatalogLink = false,
  eyebrow = "REAL SAMPLE GALLERY",
  heading = "Wholesale-ready squishy & plush SKUs for Amazon, retail and OEM.",
  description = "Review real product directions for wholesale, private-label and custom development projects.",
}: ProductShowcaseProps = {}) {
  const [activeFilter, setActiveFilter] =
    useState<FilterOption["value"]>(initialFilter);

  const filtered =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.filterGroup === activeFilter);

  const selectedProducts = productSlugs
    ? filtered.filter((product) => productSlugs.includes(product.slug))
    : filtered;

  // Rank only the requested surface; preserve catalog order for other callers.
  const priority = new Map(prioritySlugs?.map((slug, index) => [slug, index]));
  const orderedProducts = prioritySlugs
    ? [...selectedProducts].sort(
        (a, b) =>
          (priority.get(a.slug) ?? Number.MAX_SAFE_INTEGER) -
          (priority.get(b.slug) ?? Number.MAX_SAFE_INTEGER),
      )
    : selectedProducts;

  const visibleProducts = limit ? orderedProducts.slice(0, limit) : orderedProducts;

  // New products are prepended to the catalog. Editing an older item does not promote it.
  const arrivals = newSquishyCount > 0
    ? products.filter((item) => item.filterGroup === "squishy").slice(0, newSquishyCount)
    : [];
  const remaining = arrivals.length ? visibleProducts.filter((p) => !arrivals.includes(p)) : visibleProducts;

  return (
    <section id="products" className="section v7-products">
      <div className="shell">
        {arrivals.length > 0 && (
          <section id="new-squishy-toys" className="mb-12 scroll-mt-28" aria-labelledby="new-squishy-heading">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 id="new-squishy-heading" className="text-3xl font-black tracking-tight text-slate-950">New squishy toys</h2>
              <Link href="#more-products" className="text-sm font-bold text-blue-700 hover:underline">Browse the rest of the catalog ↓</Link>
            </div>
            <div className="v7-product-grid">
              {arrivals.map((item) => (
                <Link key={item.slug} href={`/products/${item.slug}`} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-400 hover:shadow-md">
                  <Image src={item.images.hero} alt={item.alt} width={600} height={600} sizes="(max-width: 980px) 46vw, 275px" className="aspect-square w-full object-contain p-2" />
                  <div className="flex flex-1 flex-col border-t border-slate-100 p-3 sm:p-5">
                    <span className="text-xs font-bold text-blue-700">{item.tag}</span>
                    <h3 className="mb-4 mt-2 text-sm font-extrabold leading-snug text-slate-950 group-hover:text-blue-700 sm:text-lg">{item.name}</h3>
                    <span className="mt-auto text-xs font-bold text-slate-600 sm:text-sm">
                      From {item.minimumOrderQuantity.toLocaleString("en-US")} pieces →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
        <div id={newSquishyCount ? "more-products" : undefined} className="v7-heading scroll-mt-28">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2>{heading}</h2>
          </div>
          <p>
            {description}
          </p>
        </div>
        {showFilters && <div className="v7-filters">
          {filters.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              aria-pressed={activeFilter === value}
              onClick={() => setActiveFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>}
        <div className="v7-product-grid">
          {remaining.map((p, index) => {
            const guide = cardGuides?.[p.slug];

            return (
              <article className="v7-card" key={p.slug}>
                <Link href={`/products/${p.slug}`} className="v7-photo">
                  <Image
                    src={p.images.hero}
                    alt={p.alt ?? p.name}
                    width={1200}
                    height={900}
                    style={{ objectFit: p.madeToOrderConcept || p.slug === "custom-food-squishy-fidget-toys" || p.slug === "house-squishy" || p.images.hero.includes("/stretchy-toys/") ? "contain" : imageFit }}
                    sizes="(max-width: 620px) 50vw, (max-width: 980px) 50vw, 25vw"
                    unoptimized={p.images.hero.includes("ready-stock-halloween-butter-bar-squishy") || p.images.hero.includes("ready-stock-chocolate-bar-squishy") || p.images.hero.includes("squeaky-tongue-popping-animal-squishy")}
                  />
                  <b style={cardTags ? { maxWidth: "calc(100% - 70px)" } : undefined}>{cardTags?.[p.slug] ?? p.tag}</b>
                  <em>{String(index + 1).padStart(2, "0")}</em>
                </Link>
                <div className="v7-card-copy">
                  <span>{p.category}</span>
                  <h3>
                    <Link href={`/products/${p.slug}`}>{p.name}</Link>
                  </h3>
                  <p>{cardDescriptions?.[p.slug] ?? p.note}</p>
                  <Link href={`/products/${p.slug}`}>View details →</Link>
                  {guide && (
                    <Link href={guide.href} className="mt-3 block border-t border-slate-200 pt-3 text-blue-800! hover:underline!">
                      {guide.label} →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        {showCatalogLink && (
          <div className="mt-10 text-center">
            <Link className="btn btn-outline" href="/products">
              View the complete product catalog
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
