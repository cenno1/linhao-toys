import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { productPicks } from "@/lib/product-picks";
import { buyerGuides } from "@/lib/guides";
import {
  localizedAlternates,
  localizedCatalog,
  localizedProductSlugs,
  locales,
} from "@/lib/localized-catalog";
import { SITE_LAST_MODIFIED, SITE_URL, absoluteUrl } from "@/lib/seo";

function absoluteLanguages(
  alternates: ReturnType<typeof localizedAlternates>,
) {
  return Object.fromEntries(
    Object.entries(alternates).map(([language, path]) => [
      language,
      absoluteUrl(path),
    ]),
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Keep dates tied to material page changes, not the date of each build.
  const reviewedPaths: Record<string, string> = {
    "/products": "2026-12-15",
    "/products/custom-food-grade-silicone-squishy": "2026-10-25",
    "/custom-squishy-toy-manufacturer": "2026-12-13",
    "/wholesale-squishy-toys": "2026-11-19",
    "/contact": "2026-11-19",
    "/custom-stress-ball-manufacturer": "2026-12-10",
    "/products/custom-bull-mascot-stress-toy": "2026-12-10",
    "/products/custom-tooth-shaped-pu-stress-balls": "2026-12-10",
    "/products/custom-football-player-slow-rising-squishy": "2026-12-10",
    "/products/premium-custom-pu-character-figure": "2026-12-10",
    "/ai-sourcing-profile": "2026-11-19",
    "/custom-blind-box-toys-manufacturer": "2026-11-23",
    "/slow-rising-squishy-wholesale": "2026-11-18",
    "": "2026-12-15",
    "/resources": "2026-12-13",
    "/custom-pu-squishy-manufacturer": "2026-10-25",
    "/custom-pu-squishy-case-studies": "2026-11-08",
    "/custom-pu-squishy-case-studies/soft-foam-sampling": "2026-11-08",
    "/oem": "2026-09-19",
  };
  const staticPaths = [
    "",
    "/products",
    "/custom-pu-squishy-case-studies",
    "/custom-pu-squishy-case-studies/soft-foam-sampling",
    "/resources",
    "/custom-squishy-toy-manufacturer",
    "/custom-pu-squishy-manufacturer",
    "/custom-stress-ball-manufacturer",
    "/custom-blind-box-toys-manufacturer",
    "/wholesale-squishy-toys",
    "/taba-squishy-manufacturer",
    "/trending-squishy-toys",
    "/custom-plush-bag-charms",
    "/tpr-squishy-toy-manufacturer",
    "/slow-rising-squishy-wholesale",
    "/oem",
    "/factory",
    "/about",
    "/ai-sourcing-profile",
    "/contact",
    "/privacy",
  ];

  const localizedMarketPages = locales.flatMap((locale) => [
    {
      url: absoluteUrl(`/${locale}`),
      lastModified: "2026-09-01",
      changeFrequency: "weekly" as const,
      priority: 0.85,
      alternates: {
        languages: absoluteLanguages(localizedAlternates("home")),
      },
    },
    {
      url: absoluteUrl(`/${locale}/squishy-toys`),
      lastModified: "2026-09-01",
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: absoluteLanguages(localizedAlternates("wholesale")),
      },
    },
    {
      url: absoluteUrl(`/${locale}/custom-pu-squishy-manufacturer`),
      lastModified: "2026-09-05",
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: {
        languages: absoluteLanguages(localizedAlternates("customPu")),
      },
    },
  ]);

  const localizedProductPages = locales.flatMap((locale) =>
    localizedCatalog[locale].products.map((product) => ({
      url: absoluteUrl(`/${locale}/products/${product.slug}`),
      lastModified: "2026-09-01",
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: [new URL(product.image, SITE_URL).toString()],
      alternates: {
        languages: absoluteLanguages(
          localizedAlternates("product", product.slug),
        ),
      },
    })),
  );

  return [
    ...staticPaths.map((path) => ({
      url: absoluteUrl(path || "/"),
      lastModified: reviewedPaths[path] ?? SITE_LAST_MODIFIED,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8,
      alternates:
        path === ""
          ? { languages: absoluteLanguages(localizedAlternates("home")) }
          : path === "/wholesale-squishy-toys"
            ? {
                languages: absoluteLanguages(
                  localizedAlternates("wholesale"),
                ),
              }
            : path === "/custom-pu-squishy-manufacturer"
              ? {
                  languages: absoluteLanguages(
                    localizedAlternates("customPu"),
                  ),
                }
              : undefined,
    })),
    ...localizedMarketPages,
    ...products.map((product) => {
      const hasLocalizedVersion = localizedProductSlugs.some(
        (localizedSlug) => localizedSlug === product.slug,
      );
      // Only the reviewed catalog received the December 15 comparison cards.
      const lastModified = [
        product.lastModified,
        reviewedPaths[`/products/${product.slug}`],
        productPicks[product.slug] ? "2026-12-15" : undefined,
      ].filter((date): date is string => Boolean(date)).sort().at(-1);

      return {
        url: absoluteUrl(`/products/${product.slug}`),
        lastModified: lastModified ?? (
          product.detailsOnRequest || product.availability === "ready-stock"
            ? SITE_LAST_MODIFIED
            : "2026-09-05"),
        changeFrequency: "monthly" as const,
        priority: 0.7,
        images: [new URL(product.images.hero, SITE_URL).toString()],
        alternates: hasLocalizedVersion
          ? {
              languages: absoluteLanguages(
                localizedAlternates("product", product.slug),
              ),
            }
          : undefined,
      };
    }),
    ...localizedProductPages,
    ...buyerGuides.map((guide) => ({
      url: absoluteUrl(`/resources/${guide.slug}`),
      lastModified: guide.updated,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];
}
