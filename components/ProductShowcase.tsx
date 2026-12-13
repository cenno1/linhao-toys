"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Image from "next/image";
import { products, type ProductFilterGroup } from "@/lib/products";

type FilterOption = { label: string; value: "all" | ProductFilterGroup };

type ProductShowcaseProps = {
  initialFilter?: FilterOption["value"];
  productSlugs?: string[];
  prioritySlugs?: string[];
  cardDescriptions?: Record<string, string>;
  cardTags?: Record<string, string>;
  showFilters?: boolean;
  limit?: number;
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
  showFilters = true,
  limit,
  imageFit = "cover",
  showCatalogLink = false,
  eyebrow = "REAL SAMPLE GALLERY",
  heading = "Wholesale-ready squishy & plush SKUs for Amazon, retail and OEM.",
  description = "Review real product directions for wholesale, private-label and custom development projects.",
}: ProductShowcaseProps = {}) {
  const [activeFilter, setActiveFilter] =
    useState<FilterOption["value"]>(initialFilter);

  const visibleProducts = useMemo(
    () => {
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

      return limit ? orderedProducts.slice(0, limit) : orderedProducts;
    },
    [activeFilter, limit, productSlugs, prioritySlugs],
  );

  return (
    <section id="products" className="section v7-products">
      <div className="shell">
        <div className="v7-heading">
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
          {visibleProducts.map((p, index) => {

            return (
              <article className="v7-card" key={p.slug}>
                <Link href={`/products/${p.slug}`} className="v7-photo">
                  <Image
                    src={p.images.hero}
                    alt={p.alt ?? p.name}
                    width={1200}
                    height={900}
                    style={{ objectFit: p.slug === "house-squishy" || p.images.hero.includes("/stretchy-toys/") ? "contain" : imageFit }}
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
