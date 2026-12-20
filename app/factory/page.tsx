import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import BuyerEvidence from "@/components/BuyerEvidence";
import Image from "next/image";
import TrackedLink from "@/components/TrackedLink";
import { SITE_URL, absoluteUrl } from "@/lib/seo";
import { factoryPhotos, factoryUpdated, moldingPoster } from "@/lib/factory-tour";

const title = "Inside Our Squishy Toy Factory | Molding & Quality Checks";
const description = "Watch a ball mold open at LINHAO Toys. See workshop photos and learn what to confirm about custom tooling, approved samples, color quantities and packing.";
const video = "/videos/ball-molding.mp4";
const filmTitle = "From mold storage to molded sports balls";
const filmDescription = "An 18-second workshop film shows stored molds, a row of molding stations, an operator opening a ball mold and batches of sports balls on racks.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/factory" },
  openGraph: {
    title, description, url: "/factory", type: "website",
    images: [{ url: moldingPoster, width: 1280, height: 720, alt: "An operator opening a metal ball mold at LINHAO Toys" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [moldingPoster] },
};


const stages = [
  ["Brief & Reference", "Identify the current artwork, product specification, quantity split, package and destination market."],
  ["Sampling", "Develop and revise the product reference before production approval."],
  ["Material & Setup", "Prepare the approved construction, color references, artwork and production instructions."],
  ["Molding & Finishing", "Form the product and apply approved color, print, surface and assembled details."],
  ["Production Checks", "Review agreed appearance, dimensions, function and packing points during the order."],
  ["Packing & Handoff", "Confirm retail units, counts, carton marks and requested shipment documentation."],
];

const controlPoints = [
  ["Revision control", "One current specification, artwork set and sample revision should identify what production is expected to match."],
  ["Approved reference", "The accepted physical sample and written comments become the practical appearance and function reference."],
  ["Variant identification", "Design names, colors, artwork files and assortment ratios should remain connected throughout production and packing."],
  ["Inspection scope", "Buyer-required checkpoints, tolerances and inspection method should be agreed for the exact product before production."],
  ["Package verification", "Unit package, labels, barcode areas, quantities and master-carton details are reviewed as part of the packed product."],
  ["Document scope", "Reports and certificates must be checked against the identified product, materials, age grade and destination market."],
];

const faqs = [
  { question: "What becomes the production quality reference?", answer: "The approved physical sample should be connected to the current written specification, artwork, color references and packaging files under one revision." },
  { question: "Can a buyer define additional inspection points?", answer: "Yes. Product-specific dimensions, appearance, function, assortment and packing checks can be discussed before production and reflected in the agreed inspection scope." },
  { question: "Do existing certificates cover every factory product?", answer: "No. Existing documents apply only to the products and tested scope identified in each file. A new product may require a separate testing and documentation plan." },
  { question: "How can buyers reduce sample-to-bulk differences?", answer: "Use a controlled specification, retain the approved sample, close revision comments before production and define the checkpoints that matter for the product." },
];

export default function Page() {
  const pageUrl = absoluteUrl("/factory");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      about: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      dateModified: factoryUpdated,
      image: [absoluteUrl(moldingPoster), ...factoryPhotos.map(photo => absoluteUrl(photo.src))],
      video: { "@id": `${pageUrl}#film` },
    },
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "@id": `${pageUrl}#film`,
      name: filmTitle,
      description: filmDescription,
      thumbnailUrl: absoluteUrl(moldingPoster),
      contentUrl: absoluteUrl(video),
      duration: "PT18S",
      uploadDate: "2026-12-20",
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Custom toy production and quality coordination",
      serviceType: "Squishy toy manufacturing, inspection and packing coordination",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
      url: pageUrl,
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
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="bg-slate-950 py-10 text-white lg:py-16">
        <div className="shell grid items-center gap-8 lg:grid-cols-[.83fr_1.17fr] lg:gap-12">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-300">LINHAO Toys · Factory tour</p>
            <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Inside our squishy toy factory
            </h1>
            <p className="mt-5 max-w-xl leading-7 text-slate-200">
              Watch the mold open around an orange ball. The two halves meet along a seam.
              If your logo wraps around a curved surface, ask to see where that seam falls on the first sample.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <TrackedLink href="/contact" method="quote" location="factory_tour" className="btn btn-primary">
                Request a factory quote
              </TrackedLink>
              <Link className="text-sm font-bold hover:underline" href="/custom-stress-ball-manufacturer">
                Custom stress balls →
              </Link>
            </div>
          </div>
          <figure className="min-w-0">
            <video
              controls playsInline preload="none" poster={moldingPoster}
              width={1280} height={720} aria-label={filmTitle} aria-describedby="tour-caption"
              className="aspect-video w-full rounded-2xl bg-black"
            >
              <source src={video} type="video/mp4" />
              <track kind="captions" src="/videos/ball-molding.vtt" srcLang="en" label="English" default />
              <a href={video}>Open the factory video</a>
            </video>
            <figcaption id="tour-caption" className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-slate-300">
              <span>{filmTitle}</span>
              <span className="font-bold text-blue-200">00:18 · Silent film</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="shell py-12 sm:py-16">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">Workshop photos</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Four questions to ask before a production run
        </h2>
        <div className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2">
          {factoryPhotos.map((photo) => (
            <article key={photo.src}>
              <Image
                src={photo.src} alt={photo.alt} width={1536} height={864}
                sizes="(min-width: 1220px) 574px, (min-width: 768px) 48vw, 100vw"
                className="aspect-video w-full rounded-2xl object-cover"
              />
              <h3 className="mt-5 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">{photo.title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{photo.text}</p>
              <Link href={photo.href} className="mt-3 inline-block text-sm font-bold text-blue-700! hover:underline">
                {photo.label} →
              </Link>
            </article>
          ))}
        </div>
      </section>


      <section className="bg-[#f8fafc] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">Production stages</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-slate-950">
            How are custom squishy toys made?
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {stages.map(([title, text], index) => (
              <article key={title} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
                <div className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-7 text-2xl font-black tracking-tight text-slate-950">{title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-[.75fr_1.25fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">Control points</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950">
              What to put in the order specification
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Use these six checks to keep the same requirements in place
              between development, production, inspection and packing.
            </p>
          </div>
          <dl className="overflow-hidden rounded-[2rem] border border-slate-200 bg-[#f8fafc]">
            {controlPoints.map(([label, value]) => (
              <div key={label} className="grid gap-2 border-b border-slate-200 px-6 py-5 last:border-b-0 sm:grid-cols-[10rem_1fr]">
                <dt className="text-sm font-black text-slate-950">{label}</dt>
                <dd className="text-sm leading-6 text-slate-600">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-wrap gap-3 px-5 sm:px-6 lg:px-8">
          <Link className="btn btn-outline" href="/resources/custom-squishy-toy-sample-approval-checklist">Sample approval checklist</Link>
          <Link className="btn btn-outline" href="/resources/how-to-choose-squishy-toy-manufacturer">Supplier evaluation guide</Link>
          <Link className="btn btn-outline" href="/resources/en71-astm-f963-cpc-toy-compliance-guide">Compliance planning guide</Link>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">Factory FAQ</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Sample approval and inspection</h2>
          <div className="mt-8 space-y-3">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer list-none font-black text-slate-950">{question}<span className="float-right text-blue-600">+</span></summary>
                <p className="mt-4 pr-8 text-sm leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <BuyerEvidence />
      <CTA />
      <Footer />
    </main>
  );
}
