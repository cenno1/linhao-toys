import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TrackedLink from "@/components/TrackedLink";
import type { BuyerGuide } from "@/lib/guides";
import { industryGuides } from "@/lib/industry-guides";
import { MINIMUM_ORDER_QUANTITY } from "@/lib/order-minimum";
import { absoluteUrl } from "@/lib/seo";
import OrderPlanner from "./OrderPlanner";

const title = "Custom Squishy Toys by Industry | Gifts & Merchandise";
const description = "Plan custom stress balls and squishies for real estate, dental clinics, sports clubs, finance, food brands and creators. Estimate quantities and request a quote.";
const path = "/industries";
const cover = "/images/cases/custom-pu/robot-mascot.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", images: [{ url: cover, alt: "Robot mascot sample" }] },
  twitter: { card: "summary_large_image", title, description, images: [cover] },
};

const projects = [
  {
    id: "finance",
    audience: "Financial events",
    heading: "Custom bull stress balls for conferences",
    brief: "If two events share a mascot, keep the company mark on the bull and put each sponsor’s booking link on a separate card. Check the scan on a printed card, then match each version to its venue and receiving window.",
    caption: "AI concept showing the logo position on a seated bull. Request a physical print proof.",
    product: "View the bull design",
    guide: "Plan two deliveries and check the QR codes",
    quote: "Get a bull stress ball quote",
  },
  {
    id: "bakery",
    audience: "Bakeries & food brands",
    heading: "Giant cookie pillows for store giveaways",
    brief: "A larger cookie may stand out across the counter, but will all the cartons fit in your smallest store? Compare two trial packs at the same giveaway quantity. Allow time for the raised candy dots and the edge to recover before opening.",
    caption: "Cookie style reference. The carton sizes in this example are hypothetical. Request a trial pack for your dimensions.",
    product: "View the jumbo cookie pillow",
    guide: "Compare carton sizes and unpacking time",
    quote: "Get a cookie pillow quote",
  },
  {
    id: "creator",
    audience: "Creators & character brands",
    heading: "Custom character squishies for a first release",
    brief: "Count the figures inside each box before you commit to a second character. A popular lead can sell alone and in a pair, leaving extra sidekicks. Try changing the number of boxed pairs to see how many figures remain.",
    caption: "Physical PU figure sample. Supply your own or licensed artwork for a custom character.",
    product: "See the figure and squeeze video",
    guide: "Compare a solo launch with a two-character set",
    quote: "Get a character figure quote",
  },
  {
    id: "property",
    audience: "Real estate",
    heading: "House stress balls for open houses and closing gifts",
    brief: "Allow one house per visiting household at each viewing. Add a separate piece for every closing kit. Choose a roof that keeps the brokerage name visible beside listing sheets and inside the gift box.",
    caption: "LINHAO roof logo mockup. Confirm the print area and roof angle on a decorated sample.",
    product: "Compare the three house shapes",
    guide: "Test the roof logo and plan your handouts",
    quote: "Get a house stress ball quote"
  },
  {
    id: "dental",
    audience: "Dental clinics",
    heading: "Tooth stress balls for dental clinic giveaways",
    brief: "A common practice logo lets branches share stock. Compare the longest name on the side with a short mark on the crown. Enter the number of pieces available and the monthly handouts across all locations to see when stock runs short.",
    caption: "Molar shape and logo placement reference. Your order uses your own approved artwork.",
    product: "View the tooth stress ball",
    guide: "Check logo readability and restocking needs",
    quote: "Get a dental giveaway quote"
  },
  {
    id: "sports",
    audience: "Sports clubs",
    heading: "Custom football player squishies for game days",
    brief: "Should fans see different jerseys after unboxing? Try one color for each game and compare it with a single uniform in two printed sleeves. The estimate assumes one player pose and one jersey number.",
    caption: "AI-generated quarterback concept in a teal No. 17 jersey. Supply original or authorized team artwork.",
    product: "See the quarterback design",
    guide: "Compare jersey editions and check the player sample",
    quote: "Get a team mascot quote"
  },
] as const;

function getFigure(guide: BuyerGuide) {
  const figure = guide.sections.find((section) => section.figure)?.figure ??
    guide.sections.find((section) => section.comparison)?.comparison?.[0];
  if (!figure?.href) throw new Error(`Missing project photo for ${guide.slug}`);
  return { image: figure.image, alt: figure.alt, href: figure.href };
}

export default function IndustriesPage() {
  const items = projects.map(({ id }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: industryGuides[id].title,
    url: absoluteUrl(`/resources/${industryGuides[id].slug}`),
  }));
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      url: absoluteUrl(path),
      name: title,
      description,
      inLanguage: "en",
      publisher: { "@id": absoluteUrl("/#organization") },
      mainEntity: { "@type": "ItemList", numberOfItems: items.length, itemListElement: items },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Sourcing guides", item: absoluteUrl("/resources") },
        { "@type": "ListItem", position: 3, name: "Industries", item: absoluteUrl(path) },
      ],
    },
  ];

  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <div className="bg-[#081a3c] text-white">
          <div className="shell py-8 sm:py-12">
            <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-blue-200">
              <Link href="/" className="hover:underline!">Home</Link><span aria-hidden="true">/</span>
              <Link href="/resources" className="hover:underline!">Sourcing guides</Link><span aria-hidden="true">/</span>
              <span aria-current="page">Industries</span>
            </nav>
            <h1 className="mt-5 text-4xl font-black leading-[1.07] tracking-tight sm:text-5xl lg:text-6xl">Custom squishy toys by industry</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-blue-100 sm:text-lg">
              Choose a project and try your quantities. LINHAO’s minimum is <strong className="text-white">{MINIMUM_ORDER_QUANTITY.toLocaleString("en-US")} pieces per shape and color</strong>. Confirm print runs, packing and delivery costs with your quote.
            </p>
            <nav id="industries" aria-label="Choose your project" className="mt-6 grid scroll-mt-24 grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
              {projects.map(({ id, audience }) => (
                <a key={id} href={`#${id}`} className="flex min-h-12 items-center justify-between gap-1 rounded-xl bg-white/10 px-3 py-3 sm:px-4 text-sm font-bold hover:bg-white/20 sm:text-base">
                  {audience}<span aria-hidden="true" className="text-xl text-blue-200">↓</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
        <div className="shell divide-y divide-slate-200">
          {projects.map((project) => {
            const { id, audience, heading } = project;
            const guide = industryGuides[id];
            const figure = getFigure(guide);
            return (
              <section id={id} key={id} aria-labelledby={`${id}-heading`} className="grid scroll-mt-20 items-center gap-6 py-9 md:grid-cols-[2fr_3fr] md:gap-10 md:py-14 lg:gap-16">
                <figure className="min-w-0">
                  <Link href={figure.href} className="group block">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-[#f4f2f0] md:aspect-square">
                      <Image src={figure.image} alt={figure.alt} fill
                        sizes="(min-width: 1200px) 450px, (min-width: 768px) 39vw, 95vw"
                        className={id === "finance" ? "object-cover" : id === "bakery" ? "object-contain md:object-cover md:object-[center_70%]" : "object-contain"} />
                    </div>
                    <span className="mt-3 block text-sm font-bold text-blue-700 group-hover:underline">{project.product} →</span>
                  </Link>
                  <figcaption className="mt-1 text-sm leading-5 text-slate-600">{project.caption}</figcaption>
                </figure>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-blue-700">{audience}</p>
                    <a href="#industries" className="py-1 text-sm font-bold text-blue-700! hover:underline!">All industries ↑</a>
                  </div>
                  <h2 id={`${id}-heading`} className="mt-2 text-3xl font-black leading-[1.12] tracking-tight lg:text-4xl">{heading}</h2>
                  <p className="mt-3 leading-7 text-slate-700">{project.brief}</p>
                  <OrderPlanner industry={id} />
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <Link href={`/resources/${guide.slug}`} className="py-2 text-sm font-bold text-blue-700! hover:underline!">{project.guide} →</Link>
                    <TrackedLink method="quote" location={`industry_${id}`} productName={heading}
                      href={`${figure.href}#quote-form`} className="btn btn-primary">{project.quote}</TrackedLink>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
        <aside className="bg-blue-50">
          <div className="shell flex flex-wrap items-center justify-between gap-5 py-9">
            <div>
              <h2 className="text-2xl font-black tracking-tight">Developing a different mascot?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">Compare a robot’s antenna, a printed box and a bear sample before you mark up your artwork.</p>
            </div>
            <Link className="btn btn-primary" href="/resources/custom-mascot-stress-relievers-guide">Review mascot samples →</Link>
          </div>
        </aside>
      </main>
      <Footer />
    </>
  );
}
