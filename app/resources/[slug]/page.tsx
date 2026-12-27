import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import TrackedLink from "@/components/TrackedLink";
import { buildWhatsAppUrl } from "@/lib/product-utils";
import { buyerGuides, getBuyerGuide } from "@/lib/guides";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return buyerGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getBuyerGuide((await params).slug);
  if (!guide) return {};
  const title = guide.seoTitle ?? guide.title;
  const cover = guide.caseStudy ?? guide.sections.find((section) => section.figure)?.figure ?? guide.sections.find((section) => section.comparison)?.comparison?.[0];
  return {
    title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: `/resources/${guide.slug}` },
    openGraph: {
      title,
      description: guide.description,
      type: "article",
      url: `/resources/${guide.slug}`,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      images: [{ url: cover?.image ?? DEFAULT_OG_IMAGE, alt: `${guide.title} by ${SITE_NAME}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: guide.description,
      images: [cover?.image ?? DEFAULT_OG_IMAGE],
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const guide = getBuyerGuide((await params).slug);
  if (!guide) notFound();

  const url = absoluteUrl(`/resources/${guide.slug}`);
  const cover = guide.caseStudy ?? guide.sections.find((section) => section.figure)?.figure ?? guide.sections.find((section) => section.comparison)?.comparison?.[0];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      datePublished: guide.published,
      dateModified: guide.updated,
      mainEntityOfPage: url,
      image: absoluteUrl(cover?.image ?? DEFAULT_OG_IMAGE),
      keywords: guide.keywords.join(", "),
      about: guide.keywords,
      citation: guide.sections.flatMap((section) => section.sources?.map((source) => source.href) ?? []),
      author: { "@id": `${absoluteUrl("/")}#organization` },
      publisher: { "@id": `${absoluteUrl("/")}#organization` },
      isPartOf: { "@type": "CollectionPage", "@id": `${absoluteUrl("/resources")}#collection` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Resources", item: absoluteUrl("/resources") },
        { "@type": "ListItem", position: 3, name: guide.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map(({ question, answer }) => ({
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
      <article>
        <header className="bg-slate-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-6">
            <nav className="text-sm font-bold text-slate-400">
              <Link href="/resources" className="text-blue-400 hover:underline">Buyer resources</Link>
              <span className="mx-2">/</span>
              <span>{guide.eyebrow}</span>
            </nav>
            <h1 className="mt-7 text-4xl font-black tracking-[-0.045em] sm:text-6xl">{guide.title}</h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">{guide.description}</p>
            <p className="mt-6 text-sm text-slate-400">
              Updated {guide.updated} · {guide.readTime}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6 sm:py-20">
          <section className="mb-14 rounded-[2rem] border border-blue-100 bg-blue-50/70 p-7 sm:p-9">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">Quick answer</p>
            <p className="mt-4 text-lg font-bold leading-8 text-slate-800">{guide.quickAnswer}</p>
          </section>
          {guide.editorialNote && (
            <div className="mb-10 text-sm leading-7 text-slate-600">
              <p>By <Link href="/about" className="font-bold text-blue-700 underline underline-offset-4">LINHAO Toys</Link></p>
              <p>{guide.editorialNote}</p>
            </div>
          )}
          {guide.caseStudy && (
            <figure className="mb-14 overflow-hidden rounded-3xl border border-slate-200">
              <Link href={guide.caseStudy.href}>
                <Image src={guide.caseStudy.image} alt={guide.caseStudy.alt} width={1200} height={1200} sizes="(min-width: 896px) 848px, 100vw" className="max-h-[560px] w-full object-contain bg-slate-50" />
              </Link>
              <figcaption className="p-6 text-sm leading-7 text-slate-600">{guide.caseStudy.caption} <Link href={guide.caseStudy.href} className="font-bold text-blue-600 hover:underline">{guide.caseStudy.linkLabel ?? "View product & video →"}</Link></figcaption>
            </figure>
          )}
          <div className="space-y-14">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-3xl font-black tracking-tight text-slate-950">{section.heading}</h2>
                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-8 text-slate-600">{paragraph}</p>
                  ))}
                </div>
                {section.comparison && (
                  <div className={`mt-7 grid gap-3 sm:gap-5 ${section.comparison.length === 3 ? "grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
                    {section.comparison.map((view) => (
                      <figure key={view.image} className="min-w-0">
                        <Image
                          src={view.image}
                          alt={view.alt}
                          width={view.href ? 900 : 720}
                          height={view.href ? 900 : 1280}
                          sizes={view.href ? "(min-width: 640px) 408px, 95vw" : "(min-width: 896px) 270px, 30vw"}
                          className={`w-full rounded-xl border border-slate-200 bg-white object-contain ${view.href ? "aspect-square" : "aspect-[9/16]"}`}
                        />
                        <figcaption className="mt-3 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
                          {view.href ? (
                            <Link href={view.href} className="block font-bold text-blue-700 underline underline-offset-4">{view.label} →</Link>
                          ) : <strong className="block text-slate-950">{view.label}</strong>}
                          {view.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                {section.demo && (
                  <div className="mt-6 rounded-2xl bg-slate-50 p-5">
                    <p className="text-sm leading-6 text-slate-700">{section.demo.caption}</p>
                    <details className="mt-4">
                      <summary className="cursor-pointer font-bold text-blue-700">{section.demo.label}</summary>
                      <video
                        controls playsInline muted preload="none"
                        poster={section.demo.poster}
                        aria-label={section.demo.label}
                        className={section.demo.square
                          ? "mx-auto mt-5 aspect-square w-full max-w-sm rounded-xl"
                          : "mx-auto mt-5 aspect-[9/16] w-full max-w-xs rounded-xl"}
                      >
                        <source src={section.demo.src} type="video/mp4" />
                        {section.demo.captions && (
                          <track kind="captions" src={section.demo.captions} srcLang="en" label="English" default />
                        )}
                      </video>
                    </details>
                    <Link href={section.demo.href} className="mt-3 inline-block text-sm font-bold text-blue-700 underline">Read the original sample brief →</Link>
                  </div>
                )}
                {section.figure && (
                  <figure className="mt-8 overflow-hidden rounded-3xl border border-slate-200">
                    <Link href={section.figure.href}>
                      <Image src={section.figure.image} alt={section.figure.alt} width={1200} height={1200} sizes="(min-width: 896px) 848px, 100vw" className="max-h-[560px] w-full object-contain bg-slate-50" />
                    </Link>
                    <figcaption className="p-6 text-sm leading-7 text-slate-600">
                      {section.figure.caption} <Link href={section.figure.href} className="font-bold text-blue-700 underline underline-offset-4">{section.figure.linkLabel}</Link>
                    </figcaption>
                  </figure>
                )}
                {section.sources && (
                  <div className="mt-5 space-y-2 text-sm leading-6 text-slate-600">
                    <p className="font-bold">Discussion sources</p>
                    {section.sources.map((source) => (
                      <p key={source.href}>
                        <a href={source.href} className="text-blue-600 underline underline-offset-4">{source.label}</a>
                      </p>
                    ))}
                  </div>
                )}
                {section.table && (
                  <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200" role="region" aria-label={`${section.heading}: comparison table`} tabIndex={section.table.stackOnMobile ? undefined : 0}>
                    <table className={section.table.numeric
                      ? "w-full table-fixed border-collapse text-right text-sm tabular-nums leading-5 [&_th]:p-2 [&_td]:p-2 sm:[&_th]:p-4 sm:[&_td]:p-4 [&_tr>*:first-child]:text-left [&_td:last-child]:font-bold [&_td:last-child]:text-blue-800"
                      : section.table.stackOnMobile
                        ? "w-full border-collapse text-left text-sm leading-6 max-sm:block max-sm:[&_thead]:sr-only max-sm:[&_tbody]:block max-sm:[&_tr]:block max-sm:[&_tbody_th]:block max-sm:[&_tbody_th]:bg-slate-100 max-sm:[&_td]:block max-sm:[&_td+td]:pt-0"
                        : "w-full min-w-[620px] border-collapse text-left text-sm leading-6"}>
                      <caption className="sr-only">{section.heading}</caption>
                      <thead className="bg-slate-100 text-slate-950">
                        <tr>{section.table.columns.map((column) => <th key={column} scope="col" className="p-4 font-bold">{column}</th>)}</tr>
                      </thead>
                      <tbody className="text-slate-700">
                        {section.table.rows.map((row) => (
                          <tr key={row[0]} className="border-t border-slate-200">
                            {row.map((cell, index) => index === 0
                              ? <th key={index} scope="row" className="p-4 align-top font-bold">{cell}</th>
                              : <td key={index} className="p-4 align-top">
                                  {section.table?.stackOnMobile && (
                                    <span aria-hidden="true" className="mb-1 block font-bold text-blue-800 sm:hidden">{section.table.columns[index]}</span>
                                  )}
                                  {cell}
                                </td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.comparisonLink && (
                  <p className="mt-5 leading-7">
                    <Link href={section.comparisonLink.href} className="font-bold text-blue-700 underline underline-offset-4">
                      {section.comparisonLink.label}
                    </Link>
                  </p>
                )}
                {section.quoteFor && (
                  <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white sm:p-7">
                    <h3 className="text-xl font-bold">Get a quote for your design</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-200">
                      Send your dimensions, quantity per color and delivery country. Ask for separate prices for packaging, tooling and freight.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <TrackedLink href={section.quoteHref ?? "/contact#contact-inquiry"} method="quote" location="guide_estimate" productName={section.quoteFor} className="btn btn-white">
                        Request a quote
                      </TrackedLink>
                      <TrackedLink href={buildWhatsAppUrl(section.quoteFor)} method="whatsapp" location="guide_estimate" productName={section.quoteFor}
                        target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white">
                        Ask on WhatsApp
                      </TrackedLink>
                    </div>
                  </div>
                )}
                {section.checklist && (
                  <ul className="mt-6 grid gap-3 rounded-3xl bg-[#f4f7fb] p-7 sm:grid-cols-2">
                    {section.checklist.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                        <span className="font-black text-blue-600">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-16">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">Buyer FAQ</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
              Questions buyers ask about this topic.
            </h2>
            <div className="mt-7 space-y-3">
              {guide.faqs.map(({ question, answer }) => (
                <details key={question} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <summary className="cursor-pointer list-none font-black text-slate-950">
                    {question}<span className="float-right text-blue-600">+</span>
                  </summary>
                  <p className="mt-4 pr-8 text-sm leading-7 text-slate-600">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <aside className="mt-16 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">Next steps</p>
            <h2 className="mt-4 text-2xl font-black text-slate-950">Continue your sourcing research.</h2>
            <div className="mt-6 flex flex-col gap-3">
              {guide.relatedLinks.map((link) => (
                <Link key={link.href} href={link.href} className="font-bold text-blue-600 hover:underline">
                  {link.label} →
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </article>
      <CTA />
      <Footer />
    </main>
  );
}
