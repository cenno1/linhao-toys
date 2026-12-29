import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { colorChangingGuide } from "@/lib/color-changing-guide";
import { buyerGuides } from "@/lib/guides";
import { industryGuides } from "@/lib/industry-guides";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/seo";

const title = "Squishy Toy Sourcing Guides for Wholesale & OEM Buyers";
const description =
  "Plan a custom squishy toy order. Compare costs and suppliers, choose materials, check samples and prepare packaging for retail.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resources" },
  keywords: ["toy sourcing guide", "custom squishy toy guide", "OEM toy buyer", "squishy toy MOQ", "toy supplier checklist"],
  openGraph: {
    title,
    description,
    url: "/resources",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, alt: "LINHAO Toys buyer sourcing guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [DEFAULT_OG_IMAGE],
  },
};

const mascotGuide = "custom-mascot-stress-relievers-guide";

const topics = [
  {
    id: "design",
    label: "Design & logos",
    heading: "Turn artwork into a toy",
    slugs: [
      colorChangingGuide.slug,
      mascotGuide,
      "how-to-prepare-custom-squishy-toy-brief",
      "custom-squishy-toy-logo-printing-packaging-guide",
      "custom-tpr-squishy-moving-logo-inserts",
      "quiet-fidget-toys-office-classroom-buyer-guide",
      "custom-plush-bag-charm-development-checklist",
    ],
  },
  {
    id: "industry",
    label: "Industry projects",
    heading: "Plan a giveaway or a merchandise launch",
    slugs: Object.values(industryGuides).map((guide) => guide.slug),
  },
  {
    id: "quotes",
    label: "Quotes & suppliers",
    heading: "Compare quotes and suppliers",
    slugs: [
      "custom-squishy-toy-moq-cost-guide",
      "how-to-choose-squishy-toy-manufacturer",
      "custom-toy-production-lead-time-guide",
      "wholesale-squishy-toy-buying-checklist",
    ],
  },
  {
    id: "materials",
    label: "Materials & feel",
    heading: "Choose the material and feel",
    slugs: [
      "pu-vs-tpr-vs-silicone-squishy-material-guide",
      "custom-pu-squishy-toys-feel-slow-rise-design",
      "squishy-toy-firmness-resistance-size-guide",
      "slow-rising-squishy-recovery-time-specification-guide",
      "taba-squishy-texture-firm-watery-buttery-guide",
      "butter-squishy-crunchy-tpr-or-slow-rising-pu",
      "plush-covered-vs-exposed-squishy-toy-guide",
      "non-sticky-squishy-surface-finish-guide",
    ],
  },
  {
    id: "quality",
    label: "Quality & testing",
    heading: "Check samples before production",
    slugs: [
      "custom-squishy-toy-sample-approval-checklist",
      "squishy-toy-durability-testing-quality-control-guide",
      "custom-pu-squishy-paint-rubbing-off-guide",
      "custom-squishy-keychain-attachment-durability-guide",
      "crunchy-butter-squishy-wholesale-sound-sample-guide",
      "scented-vs-unscented-squishy-toy-odor-control-guide",
      "silicone-squishy-sticky-oily-softness-quality-guide",
      "en71-astm-f963-cpc-toy-compliance-guide",
    ],
  },
  {
    id: "packaging",
    label: "Packaging & assortments",
    heading: "Plan packaging and assortments",
    slugs: [
      "wholesale-squishy-toy-packaging-guide",
      "blind-box-squishy-assortment-planning-guide",
      "custom-pu-food-squishy-blind-bag-guide",
      "custom-squishy-advent-calendar-design-guide",
      "taba-squishy-packaging-sticky-surface-guide",
    ],
  },
  {
    id: "retail",
    label: "Retail & care",
    heading: "Display, store and care for squishies",
    slugs: [
      "squishy-toy-retail-display-tester-stock-guide",
      "how-to-store-squishy-toys-guide",
      "private-label-squishy-toy-care-instructions-guide",
    ],
  },
];

// Keep editorial order and show future articles even before a topic is assigned.
function groupGuides() {
  const remaining = new Map(buyerGuides.map((guide) => [guide.slug, guide]));
  const groups = topics.map(({ slugs, ...topic }) => ({
    ...topic,
    guides: slugs.flatMap((slug) => {
      const guide = remaining.get(slug);
      remaining.delete(slug);
      return guide ? [guide] : [];
    }),
  }));
  if (remaining.size) {
    groups.push({
      id: "more",
      label: "More guides",
      heading: "More sourcing guides",
      guides: [...remaining.values()].sort((a, b) => b.updated.localeCompare(a.updated)),
    });
  }
  return groups.filter((group) => group.guides.length > 0);
}

export default function ResourcesPage() {
  const groups = groupGuides();
  const guides = groups.flatMap((group) => group.guides);
  const pageUrl = absoluteUrl("/resources");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${pageUrl}#collection`,
      url: pageUrl,
      name: title,
      description,
      mainEntity: { "@id": `${pageUrl}#guides` },
      publisher: { "@id": `${absoluteUrl("/")}#organization` },
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${pageUrl}#guides`,
      numberOfItems: guides.length,
      itemListElement: guides.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: guide.title,
        url: absoluteUrl(`/resources/${guide.slug}`),
      })),
    },
  ];

  return (
    <main>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="bg-[#081a3c] text-white">
        <div className="shell grid items-center gap-7 py-9 md:py-14 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-blue-300">
              {SITE_NAME} · {guides.length} buyer guides
            </p>
            <h1 className="mt-3 text-4xl font-black leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Squishy toy sourcing guides
            </h1>
            <p className="mt-4 max-w-xl leading-7 text-blue-100">
              Planning a custom design or a wholesale order? Compare supplier quotes, decide what to check on a sample and choose packaging for your store.
            </p>
            <Link href="/industries" className="mt-3 inline-block py-2 text-sm font-bold text-blue-200! hover:underline!">
              Try the six industry order planners <span aria-hidden="true">→</span>
            </Link>
          </div>
          <Link href="/case-studies/ultra-soft-slow-rebound-squishy" className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-3 transition-colors hover:bg-white/10 sm:gap-5 sm:p-4">
            <Image
              src="/images/cases/slow-rebound/in-hand.webp"
              width={544}
              height={544}
              sizes="(min-width: 640px) 144px, 80px"
              alt="A pale blue squishy sample resting in a hand"
              className="w-20 shrink-0 rounded-xl sm:w-36"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-blue-300">Case study · 30 sec</p>
              <h2 className="mt-2 text-lg font-bold leading-tight sm:text-2xl">From a 3D drawing to an ultra-soft squishy</h2>
              <p className="mt-3 text-sm font-bold text-blue-200 group-hover:underline">
                Watch the sample recover <span aria-hidden="true">→</span>
              </p>
            </div>
          </Link>
        </div>
      </section>
      <div className="shell grid items-start gap-8 py-8 sm:py-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
        <nav id="guide-topics" aria-label="Browse sourcing guides by topic" className="scroll-mt-24 lg:sticky lg:top-24">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-blue-700">Browse by topic</p>
          <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-1">
            {groups.map(({ id, label, guides }) => (
              <li key={id}>
                <a href={`#${id}`} className="flex h-full min-h-12 items-center justify-between gap-1 rounded-xl bg-slate-100 px-2.5 py-2 text-sm font-bold hover:bg-blue-100 sm:px-4">
                  <span>{label}</span>
                  <span className="text-sm font-bold text-blue-700">{guides.length}<span className="sr-only"> guides</span></span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div id="guides" className="min-w-0 space-y-10">
          {groups.map(({ id, heading, guides }) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
              <div className="mb-3 flex items-center justify-between gap-4">
                <h2 id={`${id}-heading`} className="text-2xl font-black tracking-tight sm:text-3xl">{heading}</h2>
                <a href="#guide-topics" className="shrink-0 py-3 text-sm font-bold text-blue-700! lg:hidden">
                  Topics <span aria-hidden="true">↑</span>
                </a>
              </div>
              <ul className="divide-y divide-slate-200 border-y border-slate-200">
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <Link href={`/resources/${guide.slug}`} className="group flex items-center gap-3 py-4 sm:gap-5">
                      {guide.slug === colorChangingGuide.slug && (
                        <Image
                          src={colorChangingGuide.caseStudy.image}
                          alt={colorChangingGuide.caseStudy.alt}
                          width={1200}
                          height={1200}
                          sizes="(min-width: 640px) 112px, 72px"
                          className="w-[72px] shrink-0 rounded-xl sm:w-28"
                        />
                      )}
                      {guide.slug === mascotGuide && (
                        <Image
                          src="/images/cases/custom-pu/robot-mascot.jpg"
                          alt="White and green PU robot mascot with a smiling face and black boots"
                          width={1200}
                          height={1600}
                          sizes="(min-width: 640px) 112px, 72px"
                          className="w-[72px] shrink-0 rounded-xl sm:w-28"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        {guide.slug === mascotGuide && (
                          <p className="mb-2 text-xs font-black uppercase tracking-wider text-blue-700">Featured guide</p>
                        )}
                        <h3 className={`break-words font-bold leading-snug group-hover:text-blue-700 ${guide.slug === mascotGuide ? "text-lg sm:text-2xl" : "sm:text-lg"}`}>
                          {guide.title}
                        </h3>
                        {guide.slug === mascotGuide && <p className="mt-2 hidden text-sm leading-6 text-slate-600 sm:block">{guide.description}</p>}
                        <p className="mt-1 text-xs text-slate-600">
                          {guide.readTime} · Updated <time dateTime={guide.updated}>{guide.updated}</time>
                        </p>
                      </div>
                      <span aria-hidden="true" className="text-xl text-blue-700">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <CTA />
      <Footer />
    </main>
  );
}
