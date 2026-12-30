import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SeoLandingPage from "@/components/SeoLandingPage";

const pagePath = "/custom-blind-box-toys-manufacturer";
const pageTitle = "Blind Box Manufacturer for Custom Squishy Toys";
const description =
  "Order custom PU squishy toys with branded blind boxes, capsules or counter displays. Plan your character mix and get a quote from 1,000 pieces per shape and color.";
const capsuleImage = "/images/products/custom-pu-capsule-blind-box-squishy-series/bear-bread-series.webp";
const quoteHref = "#quote-form";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: pagePath },
  keywords: ["blind box manufacturer", "custom blind box toy manufacturer", "OEM blind box toys", "blind box squishy manufacturer", "private label blind box toys", "capsule squishy toys wholesale"],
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
          How will shoppers discover the toy inside?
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
          Tell us how many toys go in each retail pack, how many packs fill one display and how many displays go in a shipping carton.
          We confirm the counts and carton dimensions for your chosen packaging.
        </p>
        <p className="mt-4 max-w-3xl leading-7 text-slate-700">
          <strong>Example for a 12-box display.</strong> With one toy per box and four of each of three characters per display,
          250 displays use 1,000 toys per character. That gives you 3,000 blind boxes in total, assuming one colorway per character.
          Confirm the mix per display before approving the packing plan.
        </p>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <SeoLandingPage
      path={pagePath}
      eyebrow="OEM TOYS & PRIVATE LABEL PACKAGING"
      title="Blind box manufacturer for custom squishy toys"
      introduction="LINHAO Toys turns your original characters or food illustrations into slow-rising PU toys packed in branded blind boxes. Choose the toy designs, the retail pack and the mix of characters in each display."
      buyerNote="Allow 12–15 days for PU samples and 25–30 days for bulk production after sample approval. Plan extra time for sample shipping, review and freight. We confirm packaging quantities and timing in your quote."
      buyingInfo={{
        topic: "Custom blind box squishy toys and packaging",
        minimum: "Custom PU MOQ 1,000 pieces per shape and color",
        quickForm: {
          name: "blind_box_quote",
          hint: "Start with your total quantity and delivery country. If you know the character mix, add the number of toys per design and how many boxes you want in each display.",
        },
      }}
      heroMedia={
        <figure className="mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-slate-800">
          <Link href="/products/custom-character-squishy-blind-box" className="group block">
            <Image
              src="/images/products/custom-character-squishy-blind-box/packaging.webp"
              width={506}
              height={506}
              sizes="(min-width: 512px) 448px, 90vw"
              className="h-auto w-full"
              alt="AI concept of a lavender cloud sprite squishy beside a matching illustrated blind box"
            />
            <span className="block px-5 py-4 text-sm font-bold text-white group-hover:underline">
              Explore the character and box design · AI concept →
            </span>
          </Link>
        </figure>
      }
      quoteHref={quoteHref}
      quoteLabel="Get a blind box quote"
      browseLabel="Browse collectible toy designs"
      beforeProducts={<PackagingComparison />}
      productSlugs={["custom-character-squishy-blind-box", "custom-pu-capsule-blind-box-squishy-series", "dumpling-squishy-blind-box", "custom-pu-toast-squishy-blind-box", "pu-slow-rise-animal-keychain", "capybara-squishy-assortment", "mini-animal-mix", "custom-pu-fruit-animal-figures"]}
      preserveProductOrder
      cardDescriptions={{
        "custom-character-squishy-blind-box": "A cloud sprite and its matching box show how an original character can carry through to retail packaging. Explore the AI concept and plan your own series.",
        "custom-pu-capsule-blind-box-squishy-series": "Bear bread, fruit and ocean themes in egg-shaped capsules. Compare capsule wraps and matching countertop displays.",
        "dumpling-squishy-blind-box": "Compare dumpling face concepts and a squeeze video of a reference sample with a different face. Choose individual boxes or a steamer-style pack.",
        "custom-pu-toast-squishy-blind-box": "Honey Butter, Strawberry Cream and Matcha toast design concepts. Choose the variants and box artwork for sampling.",
      }}
      productEyebrow="COLLECTIBLE SQUISHY DESIGNS"
      productHeading="Choose a toy design for your collection"
      productDescription="Explore original characters, food shapes, capsule toys and animal keychains. Include the design link with your quantity and packaging brief."
      lastReviewed="2026-12-30"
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
        { title: "Contact the Sales Team", text: "Discuss delivery dates or a project that includes several product ranges.", href: "/contact#contact-inquiry" },
      ]}
      faqs={[
        { question: "Does the quote cover the toy and the box?", answer: "We quote custom squishy toys together with the retail packaging you request. Specify the box or capsule, character card and display tray you need. The PU minimum counts finished toys. If you need empty boxes only, ask us to review the packaging requirements separately." },
        { question: "Can I split 1,000 custom PU toys across two designs?", answer: "Each PU shape and colorway starts at 1,000 pieces. Two shapes with one colorway each require 2,000 toys in total. One shape in two colorways also requires 2,000 toys. Packaging minimums are quoted for the selected format." },
        { question: "Can I order a rare character for a mystery collection?", answer: "Send the quantity of the rare variant and the planned total. For example, a 5% rare variant in a run of 2,000 toys amounts to 100 pieces. If that character needs its own PU shape or colorway, 100 falls below the minimum. To get 1,000 of that variant at 5%, you would need 20,000 toys in total." },
        { question: "Can you use our own character artwork?", answer: "Yes. Send artwork you own or have permission to use, with the target dimensions and colors. We review the design and prepare a physical sample for approval." },
        { question: "Can you pack a fixed mix in each display?", answer: "Tell us whether the mix must be exact in each display or across the full order. An overall ratio alone does not tell a retailer how many of each character to expect in a single tray. Confirm the packing method and counts before production." },
        { question: "How long should I allow for a custom blind box launch?", answer: "Plan 12–15 days for PU sampling and 25–30 days for bulk production after approval. Send the date you need the goods at your warehouse so we can check packaging, sample shipping, revisions and freight against your launch schedule." },
        { question: "Will a capsule fit our vending machine?", answer: "Share the machine’s capsule diameter specification before sampling. Confirm that the toy fits the closed capsule, then test the filled capsule in the intended machine." },
      ]}
    />
  );
}
