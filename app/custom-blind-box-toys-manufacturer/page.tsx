import type { Metadata } from "next";
import Link from "next/link";
import SeoLandingPage from "@/components/SeoLandingPage";

const pagePath = "/custom-blind-box-toys-manufacturer";
const pageTitle = "Custom Blind Box Toy Manufacturer | Squishy Toys & Packaging";
const description =
  "Source custom squishy blind boxes from LINHAO Toys. Compare boxes, egg capsules and steamer-style packs, with PU minimums per shape and color and sample approval.";
const capsuleImage = "/images/products/custom-pu-capsule-blind-box-squishy-series/bear-bread-series.webp";
const quoteHref = "/contact#contact-inquiry";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: pagePath },
  keywords: ["custom blind box toy manufacturer", "OEM blind box toys", "blind box squishy manufacturer", "private label blind box toys", "capsule squishy toys wholesale"],
  openGraph: {
    title: pageTitle,
    description,
    url: pagePath,
    type: "website",
    images: [{ url: capsuleImage, alt: "Bear bread squishy designs with egg capsules and a matching counter display" }],
  },
  twitter: { card: "summary_large_image", title: pageTitle, description, images: [capsuleImage] },
};

const packagingFormats = [
  {
    title: "Individual blind box",
    description: "A shopper opens one branded box to reveal a toy. The toast collection illustrates three possible designs. Choose the box dimensions, artwork and quantity of each variant for your quote.",
    label: "View toast design concepts",
    href: "/products/custom-pu-toast-squishy-blind-box",
  },
  {
    title: "Egg capsule and counter display",
    description: "A shopper picks a capsule from a display tray. The bear bread, fruit and ocean references show this format. Specify the capsule size and number per tray. For vending, include your machine’s capsule diameter.",
    label: "View capsule and display references",
    href: "/products/custom-pu-capsule-blind-box-squishy-series",
  },
  {
    title: "Steamer-style presentation pack",
    description: "For a dumpling collection, decide whether shoppers receive one surprise toy or a set in a steamer-style pack. Specify the toy count, how the contents are concealed and where your branding goes.",
    label: "View dumpling designs and sample video",
    href: "/products/dumpling-squishy-blind-box",
  },
];

function PackagingComparison() {
  return (
    <section aria-labelledby="packaging-formats" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <h2 id="packaging-formats" className="max-w-3xl text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Which pack will your customer buy?
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {packagingFormats.map((format) => (
            <article key={format.href} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="text-xl font-black text-slate-950">{format.title}</h3>
              <p className="mt-3 leading-7 text-slate-700">{format.description}</p>
              <Link href={format.href} className="mt-5 inline-block font-bold text-blue-700 underline underline-offset-4">{format.label}</Link>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl leading-7 text-slate-700">
          For a packing quote, give three counts separately: toys per retail pack, retail packs per display and displays per shipping carton.
          We confirm the counts and carton dimensions with your selected packaging.
        </p>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <SeoLandingPage
      path={pagePath}
      eyebrow="CUSTOM BLIND BOX TOY MANUFACTURER"
      title="Custom squishy blind box toys for retail collections"
      introduction="LINHAO Toys develops squishy blind box collections from your character or food artwork. For custom PU foam, the minimum is 1,000 pieces per shape and color. Two shapes with one colorway each require 2,000 toys in total."
      buyerNote="For custom PU projects, allow 12–15 days for sampling and 25–30 days for bulk production. Build sample shipping, your approval and freight transit into your launch schedule. Packaging quantities and timing are confirmed in your quotation."
      quoteHref={quoteHref}
      quoteLabel="Request a blind box quotation"
      browseLabel="Browse collectible toy designs"
      beforeProducts={<PackagingComparison />}
      productSlugs={["custom-pu-capsule-blind-box-squishy-series", "dumpling-squishy-blind-box", "custom-pu-toast-squishy-blind-box", "pu-slow-rise-animal-keychain", "capybara-squishy-assortment", "mini-animal-mix", "custom-pu-fruit-animal-figures"]}
      preserveProductOrder
      cardDescriptions={{
        "custom-pu-capsule-blind-box-squishy-series": "Bear bread, fruit and ocean themes in egg-shaped capsules. Compare capsule wraps and matching countertop displays.",
        "dumpling-squishy-blind-box": "Compare dumpling face concepts and a squeeze video of a reference sample with a different face. Choose individual boxes or a steamer-style pack.",
        "custom-pu-toast-squishy-blind-box": "Honey Butter, Strawberry Cream and Matcha toast design concepts. Choose the variants and box artwork for sampling.",
      }}
      productEyebrow="COLLECTIBLE SQUISHY DESIGNS"
      productHeading="Choose a toy design for your collection"
      productDescription="Explore food shapes, capsule characters and animal keychains. Include the design link with your quantity and packaging brief."
      lastReviewed="2026-12-16"
      serviceType="Custom blind box and collectible toy OEM manufacturing"
      capabilities={[
        { title: "Character development", text: "Send original or licensed artwork, including front and side views. Mark the facial features and colors that must carry through to the sample." },
        { title: "Variant planning", text: "List each shape and colorway on its own line with the order quantity. Identify any rare variants before the assortment is priced." },
        { title: "Squeeze and finish", text: "Approve the feel, recovery and painted details on a physical sample. For a keychain, check its attachment and fit inside the intended pack." },
        { title: "Retail packaging", text: "Supply the box or wrap artwork, barcode area and any insert copy. Approve the toy in its finished retail pack." },
        { title: "Assortment packing", text: "State whether you want a fixed mix per display or a randomized assortment. Confirm the packing method with the factory." },
        { title: "Market requirements", text: "Identify the destination and age grade so labeling and applicable testing can be reviewed for the finished toy and packaging." },
      ]}
      process={[
        { title: "Share your brief", text: "Send design references, the quantity of each variant, your retail format and the required arrival date." },
        { title: "Review the quote", text: "Confirm toy and packaging quantities, development costs, freight assumptions and the sample scope." },
        { title: "Approve the samples", text: "Check the toy, decoration, packaging fit and display layout before signing off on bulk production." },
        { title: "Confirm the packing plan", text: "Record the variant allocation and carton markings against the approved sample and packing instructions." },
      ]}
      buyerChecklist={[
        "Artwork or a product reference for each character or food shape",
        "Target toy dimensions and squeeze feel",
        "Quantity for each shape and color, including any rare variant",
        "Box, capsule or presentation pack and units per display",
        "Fixed or random assortment and units per shipping carton",
        "Destination, age grade and required arrival date",
      ]}
      relatedPages={[
        { title: "Blind Box Assortment Guide", text: "Plan variants, quantity allocation and sample approval for a collectible range.", href: "/resources/blind-box-squishy-assortment-planning-guide" },
        { title: "Custom Squishy Manufacturing", text: "Review custom shapes, mold development and physical sampling.", href: "/custom-squishy-toy-manufacturer" },
        { title: "MOQ & Cost Planning", text: "Compare quantity per design, packaging minimums and development costs.", href: "/resources/custom-squishy-toy-moq-cost-guide" },
        { title: "Request Collection Review", text: "Send the quantity per variant, delivery country and launch date for a quote.", href: quoteHref },
      ]}
      faqs={[
        { question: "Can I split 1,000 custom PU toys across two designs?", answer: "Each PU shape and colorway starts at 1,000 pieces. Two shapes with one colorway each require 2,000 toys in total. One shape in two colorways also requires 2,000 toys. Packaging minimums are quoted for the selected format." },
        { question: "Can I order a rare character for a mystery collection?", answer: "Send the quantity of the rare variant and the planned total. For example, a 5% rare variant in a run of 2,000 toys amounts to 100 pieces. If it requires its own PU shape or colorway, that allocation falls below the 1,000-piece minimum. Revise the variant quantities or collection size before approving the mix." },
        { question: "Can you use our own character artwork?", answer: "Yes. Send artwork you own or have permission to use, with the target dimensions and colors. We review the design and prepare a physical sample for approval." },
        { question: "Will a capsule fit our vending machine?", answer: "Share the machine’s capsule diameter specification before sampling. Confirm that the toy fits the closed capsule, then test the filled capsule in the intended machine." },
      ]}
    />
  );
}
