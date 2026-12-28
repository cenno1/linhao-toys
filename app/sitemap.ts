import type { MetadataRoute } from "next";
import { factoryPhotos, factoryUpdated, moldingPoster } from "@/lib/factory-tour";
import { products } from "@/lib/products";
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
  const minimumOrderUpdate = "2026-12-16";
  const reviewedPaths: Record<string, string> = {
    "": "2026-12-17",
    "/ai-sourcing-profile": "2026-12-27",
    "/wholesale-squishy-toys": "2026-12-28",
    "/custom-blind-box-toys-manufacturer": minimumOrderUpdate,
    "/custom-pu-squishy-manufacturer": minimumOrderUpdate,
    "/custom-pu-squishy-case-studies": minimumOrderUpdate,
    "/custom-squishy-toy-manufacturer": "2026-12-28",
    "/custom-stress-ball-manufacturer": "2026-12-27",
    "/tpr-squishy-toy-manufacturer": "2026-12-28",
    "/slow-rising-squishy-wholesale": "2026-12-28",
    "/taba-squishy-manufacturer": "2026-12-28",
    "/custom-plush-bag-charms": minimumOrderUpdate,
    "/trending-squishy-toys": minimumOrderUpdate,
    "/products": "2026-12-28",
    "/custom-souvenirs-character-merchandise": "2026-12-28",
    "/contact": minimumOrderUpdate,
    "/industries": "2026-12-26",
    "/resources": "2026-12-26",
    "/custom-pu-squishy-case-studies/soft-foam-sampling": "2026-11-08",
    "/factory": factoryUpdated,
    "/oem": "2026-12-21",
  };
  const staticPaths = [
    "",
    "/products",
    "/custom-souvenirs-character-merchandise",
    "/custom-pu-squishy-case-studies",
    "/custom-pu-squishy-case-studies/soft-foam-sampling",
    "/industries",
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
      lastModified: minimumOrderUpdate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
      alternates: {
        languages: absoluteLanguages(localizedAlternates("home")),
      },
    },
    {
      url: absoluteUrl(`/${locale}/squishy-toys`),
      lastModified: minimumOrderUpdate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: absoluteLanguages(localizedAlternates("wholesale")),
      },
    },
    {
      url: absoluteUrl(`/${locale}/custom-pu-squishy-manufacturer`),
      lastModified: minimumOrderUpdate,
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
      lastModified: minimumOrderUpdate,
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
      images: path === "/factory"
        ? [absoluteUrl(moldingPoster), ...factoryPhotos.map(photo => absoluteUrl(photo.src))]
        : undefined,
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
    {
      url: absoluteUrl("/case-studies/ultra-soft-slow-rebound-squishy"),
      lastModified: "2026-12-21",
      images: ["concept", "drawing", "in-hand", "sequence"].map(name =>
        absoluteUrl(`/images/cases/slow-rebound/${name}.webp`),
      ),
    },
    ...localizedMarketPages,
    ...products.map((product) => {
      const hasLocalizedVersion = localizedProductSlugs.some(
        (localizedSlug) => localizedSlug === product.slug,
      );
      const lastModified = product.lastModified && product.lastModified > minimumOrderUpdate
        ? product.lastModified
        : minimumOrderUpdate;

      return {
        url: absoluteUrl(`/products/${product.slug}`),
        lastModified,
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
