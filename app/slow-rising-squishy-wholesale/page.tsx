import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/seo";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import SeoLandingPage from "@/components/SeoLandingPage";

const title = "Slow Rising Squishies Wholesale | Bulk PU Toys";
const description = "Order wholesale slow-rising PU squishies with your logo and retail packaging. Compare sample recovery and plan bulk quantities from 1,000 per shape and color.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/slow-rising-squishy-wholesale" },
  keywords: [
    "slow rising toys",
    "slow rebound toys",
    "slow rising squishy wholesale",
    "slow rising squishy manufacturer",
    "custom PU squishy toys",
    "PU squishy toy manufacturer",
    "slow rise squishies bulk",
  ],
  openGraph: {
    title,
    description,
    url: "/slow-rising-squishy-wholesale",
    type: "website",
    images: [
      {
        url: "/images/products/ultra-slow-rising-realistic-pu-food-squishy/textured-bun.jpg",
        alt: "Textured bread-bun PU slow-rising squishy sample",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/products/ultra-slow-rising-realistic-pu-food-squishy/textured-bun.jpg"],
  },
};

export default function Page() {
  return (
    <SeoLandingPage
      path="/slow-rising-squishy-wholesale"
      eyebrow="LINHAO Toys · Bulk PU foam orders"
      title="Slow-rising squishies for wholesale"
      introduction="Order slow-rising PU squishies in bulk for your own brand. Send a recovery reference, quantity per shape and color, and the number of toys in each retail display."
      buyerNote="Allow 12–15 days for sampling and 25–30 days for production after approval. Sample delivery, revisions and freight add time."
      quoteHref="#quote-form"
      quoteLabel="Get bulk PU pricing"
      browseLabel="Compare PU styles"
      heroMedia={
        <figure className="mx-auto w-full max-w-md">
          <video controls playsInline preload="none" aria-label="Physical PU food squishy sample squeeze demonstration" poster="/images/products/ultra-slow-rising-realistic-pu-food-squishy/textured-bun.jpg" className="aspect-square w-full rounded-2xl bg-white object-contain">
            <source src="/videos/ultra-slow-rising-realistic-pu-food-squishy.mp4" type="video/mp4" />
            <a href="/videos/ultra-slow-rising-realistic-pu-food-squishy.mp4">Watch the PU food squishy sample video</a>
          </video>
          <figcaption className="mt-3 text-sm leading-6 text-slate-300">Physical food sample · Watch the foam rise after release. Set a recovery target on your own size and shape.</figcaption>
        </figure>
      }
      beforeProducts={
        <section id="slow-rise-quote" className="scroll-mt-24 bg-slate-50 py-10 sm:py-14" aria-labelledby="slow-quote-title">
          <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 sm:px-6 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <h2 id="slow-quote-title" className="text-3xl font-black tracking-tight">Plan a mixed retail display</h2>
              <p className="mt-3 leading-7 text-slate-600">For a display with four pieces each of three shapes, start with one color per shape. Here’s how the minimum order fits.</p>
              <dl className="mt-6 divide-y divide-blue-100 rounded-2xl border border-blue-100 bg-white px-5">
                {[
                  ["Order", "3 shapes × 1,000 = 3,000 pieces"],
                  ["Display", "3 shapes × 4 = 12 pieces"],
                  ["Yield", "250 complete displays"],
                ].map(([label, result]) => (
                  <div key={label} className="flex flex-wrap justify-between gap-2 py-4">
                    <dt className="text-slate-600">{label}</dt><dd className="font-bold text-slate-950">{result}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm leading-6 text-slate-600">Example only. Confirm tray fit, packing cost and outer cartons with a packed sample. For a seasonal launch, include the warehouse arrival date so we can check the production and shipping calendar.</p>
              <Link href="/resources/slow-rising-squishy-recovery-time-specification-guide" className="mt-5 block font-bold text-blue-700 underline">How to compare two recovery samples →</Link>
              <Link href="/wholesale-squishy-toys" className="mt-3 block font-bold text-blue-700 underline">Need existing styles? Check wholesale stock →</Link>
            </div>
            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <h3 className="mb-3 text-2xl font-black">Request a bulk quote</h3>
              <ProductInquiryForm productName="Wholesale slow-rising PU toys" formName="slow_rise_wholesale" productUrl={absoluteUrl("/slow-rising-squishy-wholesale")}
                quoteOptions={[
                  "Compare unit prices at 1,000 and 3,000 pieces of one design.",
                  "Quote a mixed display with quantities by shape and color.",
                  "Include a decorated sample and a recovery video.",
                ]} />
            </div>
          </div>
        </section>
      }
      buyingInfo={{
        topic: "Wholesale slow-rising PU toys",
        minimum: "MOQ 1,000 pieces per shape and color",
      }}
      productSlugs={[
        "ultra-slow-rising-realistic-pu-food-squishy",
        "bakery-slow-rise-squishy-assortment",
        "premium-custom-pu-character-figure",
        "pu-slow-rise-animal-keychain",
        "custom-pu-fruit-animal-figures",
        "custom-pu-octopus-squishy",
      ]}
      preserveProductOrder
      lastReviewed="2026-12-30"
      serviceType="Custom PU slow-rising squishy wholesale and private-label manufacturing"
      productHeading="Slow-rise formats for food, character and collectible programs."
      productDescription="Review PU food samples, bakery assortments, animal keychains and character designs as starting points for an original wholesale collection."
      capabilities={[
        { title: "Original PU Shape", text: "Convert artwork into practical food, fruit, animal, mascot or promotional forms." },
        { title: "Recovery Target", text: "Approve the squeeze feel and recovery behavior with a defined sample and test method." },
        { title: "Color & Artwork", text: "Coordinate base colors, gradients, glitter effects, faces, logos and printed details." },
        { title: "Scent Review", text: "Assess scented or unscented routes with odor, ventilation, packing and market requirements in mind." },
        { title: "Assortment Planning", text: "Plan mixed characters, colors, blind packs, display trays and quantity per design." },
        { title: "Retail Packaging", text: "Develop individual bags, boxes, hangtags, barcode labels, displays and export cartons." },
      ]}
      process={[
        { title: "Set the Target", text: "Share the shape, size, recovery reference, artwork, quantity, market and packaging format." },
        { title: "Develop the Sample", text: "Review the mold, foam feel, color, print, scent direction and package protection." },
        { title: "Approve Performance", text: "Confirm appearance, dimensions, recovery test, artwork and retail presentation." },
        { title: "Produce & Inspect", text: "Use the approved reference for production checks, packing control and export preparation." },
      ]}
      buyerChecklist={[
        "Original artwork or reference shape with target dimensions",
        "Desired squeeze feel and recovery-time reference",
        "Quantity per design, colorway or assortment",
        "Face artwork, logo, print and optional scent direction",
        "Individual package, display and barcode requirements",
        "Destination market, age grade and required launch date",
      ]}
      relatedPages={[
        { title: "Custom Souvenir Collections", text: "Compare museum, city and aquarium concepts for a souvenir display and plan quantities by design.", href: "/custom-souvenirs-character-merchandise" },
        { title: "Custom PU Squishy Manufacturer", text: "Plan custom PU shape, recovery, decoration and private-label packaging in one buyer brief.", href: "/custom-pu-squishy-manufacturer" },
        { title: "Custom Squishy Manufacturing", text: "Review mold, sampling, decoration, packaging and sample-to-bulk controls.", href: "/custom-squishy-toy-manufacturer" },
        { title: "Recovery-Time Specification Guide", text: "Learn how to define and compare slow-rise recovery using a repeatable buyer reference.", href: "/resources/slow-rising-squishy-recovery-time-specification-guide" },
        { title: "Scented vs Unscented Squishies", text: "Plan odor, ventilation, packaging and sample approval for scented product routes.", href: "/resources/scented-vs-unscented-squishy-toy-odor-control-guide" },
        { title: "Wholesale Squishy Toys", text: "Compare ready-stock products when a faster bulk supply route is more important than a new mold.", href: "/wholesale-squishy-toys" },
      ]}
      faqs={[
        { question: "How do I compare bulk prices for slow-rising PU squishies?", answer: "Use the same dimensions, foam feel, recovery reference and decoration for every quote. Ask for the price per piece, packing per display, displays per carton and freight to the same postcode. List any tooling charges separately." },
        { question: "Can I reorder a seasonal collection in a new color?", answer: "Send the approved shape, new color reference and quantity. A new color starts at 1,000 pieces for that shape. Recheck the decorated sample and agree on the dispatch date before committing to a retail launch." },
        { question: "What are slow rising toys and slow rebound toys?", answer: "Both expressions are used here for soft PU foam squishies that gradually regain their shape after squeezing. They do not define a fixed recovery time. Agree the feel, recovery range and sample test method for your selected design." },
        { question: "Can LINHAO make a slow-rising squishy from our character artwork?", answer: "Yes. Send the artwork, required dimensions, quantity, recovery reference, print details, packaging and destination market for feasibility review." },
        { question: "How is slow-rise recovery time specified?", answer: "Use an approved physical sample and a repeatable test method, including squeeze conditions, temperature and timing. A marketing phrase alone is not sufficient for bulk control." },
        { question: "What is the MOQ for custom PU slow-rise squishies?", answer: "MOQ is 1,000 pieces per shape and color. One shape in two colors starts at 2,000 pieces. Send the quantity split and packaging requirements for a quotation." },
        { question: "How long do custom sampling and bulk production take?", answer: "Allow 12–15 days for PU sampling and 25–30 days for bulk production after sample approval. Buyer review, revisions, sample delivery and freight transit are separate. Confirm the schedule for the exact order and destination." },
        { question: "Can I order a mix of food and animal squishies in bulk?", answer: "Yes. For a 50/50 mix of a bun and a single animal in one color each, plan 1,000 of each shape. That gives 2,000 toys, enough for 200 ten-piece displays with five of each, subject to tray size and packing approval." },
        { question: "Are scented slow-rise squishies available?", answer: "A scent option can be reviewed. The scent, material, ventilation, packaging, claims and destination-market requirements must be approved for the exact product." },
        { question: "Can you provide private-label packaging?", answer: "Yes. Options may include individual bags, branded boxes, hangtags, inserts, barcode labels, display trays and export cartons, subject to the product and quantity." },
      ]}
    />
  );
}

