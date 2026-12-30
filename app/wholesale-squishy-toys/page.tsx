import type { Metadata } from "next";
import Link from "next/link";
import { MINIMUM_ORDER_QUANTITY } from "@/lib/order-minimum";
import { wholesaleStyles } from "@/components/wholesale-styles";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import TrackedLink from "@/components/TrackedLink";
import WholesaleOrder from "@/components/WholesaleOrder";
import SeoLandingPage from "@/components/SeoLandingPage";
import SourcingEvidence from "@/components/SourcingEvidence";

const title = "Wholesale Squishy Toys for Resale | Bulk Supplier";
const description = "Buy bulk squishy toys for resale. Compare 21 clay-filled styles with a 1,000-piece minimum per style, check pieces per outer carton, and request wholesale pricing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/wholesale-squishy-toys",
    languages: {
      en: "/wholesale-squishy-toys",
      es: "/es/squishy-toys",
      de: "/de/squishy-toys",
      "x-default": "/wholesale-squishy-toys",
    },
  },
  keywords: ["wholesale squishy toys", "squishy toys in stock", "bulk squishy toys", "ready stock squishy toys", "squishy toy supplier", "squishy toys wholesale"],
  openGraph: {
    title,
    description,
    url: "/wholesale-squishy-toys",
    type: "website",
    images: [{ url: "/images/products/ready-stock-mango-squishy/hero.png", alt: "Ready-stock fruit squishy toys for bulk wholesale" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/products/ready-stock-mango-squishy/hero.png"],
  },
};

export default function Page() {
  const bun = wholesaleStyles.find(style => style.name === "Pineapple bun");
  const pack = bun?.cartons[0];
  const cartonCount = pack ? Math.ceil(MINIMUM_ORDER_QUANTITY / pack) : 0;
  return <SeoLandingPage
    path="/wholesale-squishy-toys"
    eyebrow="READY-STOCK WHOLESALE SQUISHY TOYS"
    title="Wholesale squishy toys for resale"
    introduction="Buy squishies in bulk for resale. Send your preferred styles, quantities and delivery country for current wholesale prices, carton sizes and shipping options."
    buyerNote="Choose from 21 clay-filled styles or send a product reference. We’ll confirm stock, packing and dispatch timing for your order."
    heroMedia={
      <aside className="rounded-2xl bg-white p-6 text-slate-950 sm:p-8" aria-labelledby="wholesale-route">
        <h2 id="wholesale-route" className="text-2xl font-black tracking-tight text-slate-950">What are you buying?</h2>
        <div className="mt-3 divide-y divide-slate-200">
          {[
            { name: "Existing styles for resale", href: "#first-wholesale-order", detail: "Compare 21 styles and enter the piece count for each style." },
            { name: "Slow-rising PU collections", href: "/slow-rising-squishy-wholesale", detail: "Plan a mixed display, recovery feel and private-label packing." },
            { name: "A new shape from your artwork", href: "/custom-pu-squishy-manufacturer#quote-form", detail: "Request a quote for your mascot, character or souvenir." },
          ].map(({ name, href, detail }) => (
            <Link key={href} href={href} className="group block py-4 last:pb-0">
              <span className="block font-bold text-blue-700 group-hover:underline">{name} →</span>
              <span className="mt-1 block text-sm leading-6 text-slate-600">{detail}</span>
            </Link>
          ))}
        </div>
      </aside>
    }
    buyingInfo={{
      topic: "Wholesale squishy toys for resale",
      minimum: "MOQ 1,000 pieces per style",
    }}
    productSlugs={["ready-stock-highland-cow-tpr-squishy", "ready-stock-chocolate-bar-squishy", "ready-stock-mango-squishy", "ready-stock-cheese-cube-squishy", "ready-stock-giant-strawberry-squishy", "ready-stock-giant-peach-squishy", "ready-stock-giant-banana-squishy", "ready-stock-dragon-fruit-squishy"]}
    preserveProductOrder
    browseLabel="Compare 21 styles"
    browseHref="#first-wholesale-order"
    quoteLabel="Get a wholesale quote"
    quoteHref="#quote-form"
    cardDescriptions={{
      "ready-stock-highland-cow-tpr-squishy": "Brown and orange Highland cow styles with a retail presentation box. View the packing photo and request availability by color.",
      "ready-stock-chocolate-bar-squishy": "Chocolate-bar squeeze toy in retail packaging. Request live quantity, unit packing and carton details.",
      "ready-stock-cheese-cube-squishy": "Boxed cheese-cube toy. Reference size: 12 × 12 × 12 cm. Confirm stock and outer-carton packing.",
      "ready-stock-mango-squishy": "Fruit-shaped squeeze toy. Reference size: 11.5 × 6 cm. Confirm available colors and carton quantities.",
      "ready-stock-giant-strawberry-squishy": "Jumbo fruit style for retail displays. Reference size: 16 × 13 cm. Ask for stock and packing details.",
      "ready-stock-giant-peach-squishy": "Jumbo peach for novelty assortments. Reference size: 17 × 15 cm. Confirm availability before ordering.",
      "ready-stock-giant-banana-squishy": "Oversized banana for display-focused ranges. Reference size: 35 × 7.5 cm. Request carton and freight details.",
      "ready-stock-dragon-fruit-squishy": "Colorful fruit style. Reference size: 18.2 × 12 cm. Request live quantity and packing information.",
    }}
    beforeProducts={
      <>
        <section id="wholesale-quote" className="scroll-mt-24 bg-slate-50 py-8 sm:py-12" aria-labelledby="wholesale-quote-title">
          <div className="mx-auto grid max-w-5xl items-start gap-5 px-5 sm:gap-8 sm:px-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <h2 id="wholesale-quote-title" className="text-3xl font-black tracking-tight text-slate-950">Request a bulk wholesale quote</h2>
              <p className="mt-3 leading-7 text-slate-600">Need a first order for your shop? Tell us your target price per toy and when the stock needs to arrive. We can check available styles even if you haven’t chosen one yet.</p>
              <TrackedLink href="#first-wholesale-order" method="quote" location="wholesale_style_quote" className="mt-3 inline-block py-2 text-sm font-bold text-blue-700 underline underline-offset-4">
                Choose from 21 clay-filled styles and enter quantities
              </TrackedLink>
              {pack && (
                <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                  <h3 className="font-black text-slate-950">How many full cartons should I request?</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">For the pineapple bun at {pack} pieces per carton, {cartonCount} full cartons contain {(cartonCount * pack).toLocaleString("en-US")} pieces. If you need exactly 1,000, ask us to confirm the final partial carton and freight before ordering.</p>
                </div>
              )}
            </div>
            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <ProductInquiryForm productName="Wholesale squishy toys for resale" formName="wholesale_quick" stockItem
                quoteOptions={[
                  "Suggest available styles for my budget and quantity.",
                  "Include pieces per carton, carton size and gross weight.",
                  "Quote freight and the earliest dispatch date separately.",
                ]} />
            </div>
          </div>
        </section>
        <WholesaleOrder />
        <SourcingEvidence route="wholesale" />
      </>
    }
    lastReviewed="2026-12-30"
    serviceType="Ready-stock wholesale squishy toy supply"
    productHeading="More wholesale squishy styles"
    productDescription="Reference items for live-stock checks. Quantity, color mix, carton packing and dispatch timing are reconfirmed with every inquiry."
    capabilities={[
      { title: "Live Stock Check", text: "Confirm current quantity and available colors before payment or shipment planning." },
      { title: "Bulk Quantity Tiers", text: "Request practical quantity options using the same product and packing specification." },
      { title: "Carton Information", text: "Confirm unit packing, carton quantity, carton dimensions and gross weight for freight comparison." },
      { title: "Dispatch Planning", text: "Match stock confirmation, payment, warehouse handling and the selected freight route to the receiving date." },
      { title: "Mixed Product Review", text: "Ask whether selected ready-stock SKUs can be combined in one wholesale shipment." },
      { title: "Product Documents", text: "Review available product specifications and applicable testing information for the exact item and market." },
    ]}
    process={[
      { title: "Select Stock Items", text: "Send the product names or links, required quantity and any acceptable color alternatives." },
      { title: "Verify Availability", text: "We check live quantity, unit packing, cartons and warehouse dispatch timing." },
      { title: "Confirm Freight", text: "Compare shipment options using the destination, carton data and requested receiving date." },
      { title: "Release Shipment", text: "Confirm the commercial terms, final quantity, inspection needs and shipping documents." },
    ]}
    buyerChecklist={[
      "Selected ready-stock product names, links or screenshots",
      "Total quantity and acceptable quantity per SKU or color",
      "Destination country, city or delivery postal code",
      "Required receiving date and preferred freight method",
      "Unit packing, barcode, carton or labeling requirements",
      "Any product document or destination-market requirement",
    ]}
    relatedPages={[
      { title: "Retail Displays & Testers", text: "Separate demonstration samples from sealed stock and use actual sell-through to plan replenishment.", href: "/resources/squishy-toy-retail-display-tester-stock-guide" },
      { title: "Custom Dumpling Squishies", text: "Compare dumpling shapes and blind-box packaging for a private-label assortment.", href: "/products/dumpling-squishy-blind-box" },
      { title: "Wholesale Packaging Guide", text: "Compare bags, blind packs, retail boxes, displays and online multipack directions.", href: "/resources/wholesale-squishy-toy-packaging-guide" },
      { title: "Squishy Durability Guide", text: "Understand how material, shape, seams, storage and squeeze behavior influence product lifespan.", href: "/resources/squishy-toy-durability-testing-quality-control-guide" },
      { title: "ASTM F963 Buyer Checklist", text: "Review ASTM F963-23, older report versions, CPC responsibilities and product-specific document checks.", href: "/resources/en71-astm-f963-cpc-toy-compliance-guide" },
      { title: "MOQ & Cost Planning", text: "Learn why product mix, packaging, setup and volume must be compared on one specification.", href: "/resources/custom-squishy-toy-moq-cost-guide" },
      { title: "Complete Product Catalog", text: "Review more current squishy, bag-charm, craft and gift product directions.", href: "/products" },
    ]}
    faqs={[
      { question: "Should I buy ready-stock squishies or order custom PU foam toys?", answer: "Choose existing styles when you can use the listed shapes and need a stock and dispatch check. For a new character, specific slow-rise feel or custom shape, allow for PU tooling, sampling and approval. Original PU orders start at 1,000 pieces per shape and color." },
      { question: "How should I plan a wholesale restock before a holiday?", answer: "Send each style, quantity, delivery postcode and latest acceptable warehouse arrival date. List acceptable substitute colors. Ask us to confirm live stock, the last available dispatch date and transit time before you schedule a promotion." },
      { question: "Where can I buy squishies in bulk for a first retail order?", answer: "Request a wholesale quote here with your quantity and delivery country. For a 1,000-piece trial of our clay-filled range, choose one style. For two styles, allow at least 1,000 of each. We check current quantities and packing before confirming a dispatch date." },
      { question: "How do I compare wholesale prices from two suppliers?", answer: "Request the same quantity, retail packaging and delivery terms from each supplier. Add goods, packing and freight quoted on the same basis, then divide by the number of saleable toys. Check whether duties and taxes are included before comparing totals." },
      { question: "Can you supply custom dumpling squishies and blind-box packaging?", answer: "Our custom PU dumpling route supports buyer-defined shapes, expressions and steamer-style or blind-box packaging for sample review. It is a development order, not a promise of ready stock. MOQ is 1,000 pieces per shape and color; confirm the approved sample, packing and schedule for your order." },
      { question: "Are the displayed wholesale squishy toys always in stock?", answer: "They are current ready-stock directions, but live quantity and colors must be reconfirmed because warehouse availability changes with orders." },
      { question: "What information is needed for a stock quotation?", answer: "Start with your email, estimated quantity and delivery country or region. If you already know the style, include its name or link, your preferred receiving date and any packing or document requirements." },
      { question: "Can several ready-stock squishy toys ship together?", answer: "A mixed shipment may be possible after the selected SKUs, quantity, carton data and warehouse availability are checked." },
      { question: "How fast can ready-stock squishy toys be dispatched?", answer: "Dispatch depends on live availability, payment, inspection, warehouse handling and the selected freight route. We confirm timing with the quotation." },
      { question: "What is the minimum order for the clay-filled collection?", answer: "The minimum is 1,000 pieces per style for the 21 clay-filled designs listed in the first-order table. Tell us the colour split and delivery destination for a packing and freight quote. Other ranges are quoted separately." },
      { question: "Can ready-stock items use custom labels or packaging?", answer: "Some secondary packing or labeling may be reviewed, but changes can affect quantity and dispatch timing. State the requirement before the stock quote is confirmed." },
    ]}
  />;
}

