import { puSourcingQuestions } from "@/components/PuCustomBuyingGuide";
import Link from "next/link";
import type { ReactNode } from "react";
import ContactFloat from "@/components/ContactFloat";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import TrackedLink from "@/components/TrackedLink";
import ProductShowcase from "@/components/ProductShowcase";
import { products, type ProductFilterGroup } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";

type FAQItem = { question: string; answer: string };
type InfoItem = { title: string; text: string };
type RelatedPage = { title: string; text: string; href: string };

type Props = {
  path: string;
  title: string;
  introduction: string;
  productHeading: string;
  productDescription: string;
  initialFilter?: "all" | ProductFilterGroup;
  productSlugs?: string[];
  cardDescriptions?: Record<string, string>;
  beforeProducts?: ReactNode;
  heroMedia?: ReactNode;
  browseHref?: string;
  heroProductSlugs?: string[];
  cardGuides?: Record<string, { href: string; label: string }>;
  cardTags?: Record<string, string>;
  imageFit?: "cover" | "contain";
  browseLabel?: string;
  preserveProductOrder?: boolean;
  productEyebrow?: string;
  quoteHref?: string;
  quoteLabel?: string;
  buyingInfo?: {
    topic: string;
    minimum: string;
    quickForm?: { name: string; hint: string };
  };
  lastReviewed?: string;
  serviceType: string;
  relatedPages: RelatedPage[];
  faqs: FAQItem[];
} & (
  | { hero: ReactNode; eyebrow?: never; buyerNote?: never }
  | { hero?: never; eyebrow: string; buyerNote: string }
) & (
  | { projectDetails?: never; capabilities: InfoItem[]; process: InfoItem[]; buyerChecklist: string[] }
  | { projectDetails: ReactNode; serviceOutputs: string[] }
);

export default function SeoLandingPage(props: Props) {
  const faqs = props.path === "/custom-pu-squishy-manufacturer"
    ? [...props.faqs, ...puSourcingQuestions]
    : props.faqs;
  const reviewed = props.lastReviewed;
  const listedProducts = props.productSlugs
    ? [...(props.heroProductSlugs ?? []), ...props.productSlugs]
        .map((slug) => products.find((product) => product.slug === slug))
        .filter((product): product is (typeof products)[number] => Boolean(product))
    : products
        .filter((product) => !props.initialFilter || props.initialFilter === "all" || product.filterGroup === props.initialFilter)
        .slice(0, 6);
  const pageUrl = absoluteUrl(props.path);
  const buying = props.buyingInfo;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: props.title,
      description: props.introduction,
      inLanguage: "en",
      dateModified: reviewed,
      mainEntity: listedProducts.length
        ? {
            "@type": "ItemList",
            numberOfItems: listedProducts.length,
            itemListElement: listedProducts.map((product, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: product.name,
              url: absoluteUrl(`/products/${product.slug}`),
              image: absoluteUrl(product.images.hero),
            })),
          }
        : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: props.title,
      description: props.introduction,
      serviceType: props.serviceType,
      url: pageUrl,
      provider: { "@id": `${absoluteUrl("/")}#organization` },
      areaServed: "Worldwide",
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Brands, retailers, importers, distributors and online sellers",
      },
      serviceOutput: "serviceOutputs" in props ? props.serviceOutputs : props.capabilities.map(({ title }) => title),
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: props.title, item: absoluteUrl(props.path) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];

  return (
    <main>
      <Header quoteHref={props.quoteHref} productName={buying?.topic} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {props.hero ?? (
      <section className={"relative overflow-hidden bg-slate-950 text-white " + (buying ? "sourcing-hero py-9 sm:py-16" : "py-24 sm:py-28")}>
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className={"relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8" + (props.heroMedia ? " grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14" : "")}>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-400">{props.eyebrow}</p>
            <h1 className={"max-w-5xl font-black tracking-[-0.045em] sm:text-6xl " + (buying ? "mt-3 text-4xl leading-[1.08]" : "mt-5 text-5xl")}>{props.title}</h1>
            {buying && <p className="mt-4 text-base font-bold text-blue-200">{buying.minimum}</p>}
            <div className="flex flex-col">
              <p className="mt-6 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">{props.introduction}</p>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{props.buyerNote}</p>
              <div className={"flex flex-wrap items-center gap-3 " + (buying ? "order-first mt-5" : "mt-8")}>
                <TrackedLink href={props.quoteHref ?? "/contact"} method="quote" productName={buying?.topic} location={props.path + "_hero"} className="btn btn-primary">{props.quoteLabel ?? "Request a quotation"}</TrackedLink>
                <a href={props.browseHref ?? (props.browseLabel ? "#products" : "#buyer-brief")} className="btn border border-white/30 text-white">{props.browseLabel ?? "Prepare your brief"}</a>
              </div>
            </div>
            {reviewed && (
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
                Content reviewed {new Date(`${reviewed}T00:00:00Z`).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  timeZone: "UTC",
                })}
              </p>
            )}
          </div>
          {props.heroMedia}
        </div>
      </section>
      )}

      {buying?.quickForm && (
        <section id="factory-quote" aria-labelledby="factory-quote-title" className="scroll-mt-24 bg-slate-50 py-8 sm:py-12">
          <div className="mx-auto grid max-w-5xl items-start gap-5 px-5 sm:gap-8 sm:px-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <h2 id="factory-quote-title" className="text-3xl font-black tracking-tight text-slate-950">{props.quoteLabel}</h2>
              <p className="mt-3 leading-7 text-slate-600">{buying.quickForm.hint}</p>
            </div>
            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <ProductInquiryForm productName={buying.topic} formName={buying.quickForm.name} />
            </div>
          </div>
        </section>
      )}
      {props.beforeProducts}

      <ProductShowcase
        initialFilter={props.initialFilter}
        productSlugs={props.productSlugs}
        cardDescriptions={props.cardDescriptions}
        cardTags={props.cardTags}
        cardGuides={props.cardGuides}
        imageFit={props.imageFit}
        prioritySlugs={props.preserveProductOrder ? props.productSlugs : undefined}
        showFilters={false}
        eyebrow={props.productEyebrow ?? "RELATED PRODUCT SAMPLES"}
        heading={props.productHeading}
        description={props.productDescription}
      />

      {"serviceOutputs" in props ? props.projectDetails : (
        <>
          <section className="bg-[#f8fafc] py-24 sm:py-28">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-600">OEM / ODM CAPABILITIES</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-slate-950">
                What buyers can specify for their program.
              </h2>
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {props.capabilities.map(({ title, text }) => (
                  <article key={title} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
                    <h3 className="text-xl font-black text-slate-950">{title}</h3>
                    <p className="mt-4 leading-7 text-slate-600">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-600">SOURCING PROCESS</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-slate-950">
                From buyer brief to approved production.
              </h2>
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {props.process.map(({ title, text }, index) => (
                  <article key={title} className="rounded-[2rem] border border-slate-200 bg-[#f8fafc] p-7">
                    <span className="text-sm font-black text-blue-600">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-5 text-xl font-black text-slate-950">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="buyer-brief" className="bg-slate-950 py-20 text-white sm:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-400">QUOTATION CHECKLIST</p>
                <h2 className="mt-4 text-4xl font-black tracking-tight">Prepare a useful buyer brief.</h2>
                <p className="mt-5 leading-8 text-slate-300">
                  These details let the factory compare the same specification, identify missing decisions and return a more practical quotation path.
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {props.buyerChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm leading-6 text-slate-200">
                    <span className="font-black text-blue-400">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-600">RELATED BUYER TOPICS</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-slate-950">
            Continue planning your sourcing project.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {props.relatedPages.map(({ title, text, href }) => (
              <article key={href} className="rounded-[2rem] border border-slate-200 bg-[#f8fafc] p-7">
                <h3 className="text-xl font-black text-slate-950">
                  <Link href={href} className="hover:text-blue-600">{title}</Link>
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{text}</p>
                <Link href={href} className="mt-5 inline-flex text-sm font-black text-blue-600 hover:underline">
                  Read or explore →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="buyer-faq" className="section section-soft scroll-mt-24">
        <div className="shell faq-grid">
          <div><span className="eyebrow">Buyer FAQ</span><h2>Practical answers for sourcing teams.</h2></div>
          <div>
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<span>+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CTA quoteHref={props.quoteHref} productName={buying?.topic} productUrl={pageUrl} />
      <Footer />
      {buying && (
        <ContactFloat mobileOnly quoteHref={props.quoteHref} productName={buying.topic} productUrl={pageUrl} location="landing_mobile" />
      )}
    </main>
  );
}
