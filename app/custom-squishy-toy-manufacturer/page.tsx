import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SeoLandingPage from "@/components/SeoLandingPage";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import SourcingEvidence from "@/components/SourcingEvidence";
import { absoluteUrl } from "@/lib/seo";
import { moldingPoster } from "@/lib/factory-tour";
import { souvenirPath } from "@/lib/souvenirs";
import { prioritySlugs, priorityTags, priorityDescriptions } from "@/lib/product-picks";

export const metadata: Metadata = {
  title: "Custom Squishy Toy Manufacturer | OEM & Private Label",
  description: "Looking for a custom squishy toy factory? See LINHAO’s molding workshop, PU samples and retail packaging. Get OEM pricing from 1,000 per shape and color.",
  alternates: { canonical: "/custom-squishy-toy-manufacturer" },
  keywords: ["squishy company", "custom squishy toys", "custom squishy toys manufacturer", "custom squishy toy manufacturer", "custom PU squishy toys", "OEM PU squishy manufacturer", "custom slow rising squishy toys", "custom TPR squeeze toys"],
  openGraph: {
    title: "Custom Squishy Toy Manufacturer | OEM & Private Label",
    description: "Custom PU shapes, recovery speeds, painted details and private-label packaging, plus selected TPR cube and smiley-face projects.",
    url: "/custom-squishy-toy-manufacturer",
    type: "website",
    images: [{ url: "/images/products/premium-custom-pu-character-figure.jpg", alt: "Custom squishy toy manufacturing and private-label product development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Squishy Toy Manufacturer | OEM & Private Label",
    description: "Custom PU shapes, recovery speeds, painted details and private-label packaging, plus selected TPR cube and smiley-face projects.",
    images: ["/images/products/premium-custom-pu-character-figure.jpg"],
  },
};

const sampleCases = [
  {
    id: "animal-character",
    image: "character-with-box.jpg",
    alt: "PU animal character in an orange shirt and blue trousers beside its printed box",
    title: "Character and retail box",
    text: "The shirt and trousers give the character a distinct outline. Compare the toy with its box artwork, then check the fit of your packed sample.",
    link: "View both character photos",
  },
  {
    id: "robot-mascot",
    image: "robot-mascot.jpg",
    alt: "White PU robot mascot with a green expression on a black face panel",
    title: "Mascot decoration",
    text: "The robot’s green smile sits on a black panel. For a branded mascot, mark the position of each facial feature on the front view before reviewing the paint on the curved surface.",
    link: "See the robot mascot",
  },
  {
    id: "strawberry",
    image: "strawberry.jpg",
    alt: "Red PU strawberry with recessed seed details and a sculpted green top",
    title: "Molded fruit texture",
    text: "The strawberry’s recessed seeds give it texture. Specify which details should be molded into the foam and where the painted leaves should meet the red fruit.",
    link: "Inspect the strawberry texture",
  },
];

export default function Page() {
  return <SeoLandingPage
    path="/custom-squishy-toy-manufacturer"
    eyebrow="LINHAO Toys · OEM and private label"
    title="Custom squishy toy manufacturer for brands"
    introduction="Our factory develops original PU foam squishies from buyer artwork. Compare real samples, see how we open a mold and tell us what you need for your own retail line."
    heroMedia={
      <figure className="min-w-0">
        <Link href="/factory" className="group block overflow-hidden rounded-2xl bg-slate-800">
          <Image src={moldingPoster} width={1280} height={720} preload sizes="(min-width: 1024px) 44vw, 92vw" className="h-auto w-full" alt="An operator opening a metal ball mold at LINHAO Toys" />
          <span className="flex items-center gap-3 px-4 py-4 text-sm font-bold text-white group-hover:underline">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-600">▶</span>
            Watch the 18-second factory tour
          </span>
        </Link>
        <figcaption className="mt-3 text-sm leading-6 text-slate-300">See mold storage, a ball mold opening and batches on racks. Ask which tooling your design needs.</figcaption>
      </figure>
    }
    buyerNote="Allow 12–15 days for sampling and typically 25–30 days for production after approval. Sample delivery, revisions and freight add time."
    buyingInfo={{
      topic: "Custom PU squishy toys",
      minimum: "MOQ 1,000 pieces per shape and color",
    }}
    productSlugs={[...prioritySlugs, "ultra-slow-rising-realistic-pu-food-squishy", "custom-pu-toast-squishy-blind-box", "custom-tpr-squishy-brand-inserts"]}
    cardDescriptions={priorityDescriptions}
    cardTags={{ ...priorityTags, "custom-bull-mascot-stress-toy": "AI mascot concept", "custom-jumbo-cookie-squishy-pillow": "Pillow style reference" }}
    preserveProductOrder
    imageFit="contain"
    productEyebrow="PU CASES & DESIGN REFERENCES"
    quoteLabel="Request a Custom Quote"
    quoteHref="#quote-form"
    lastReviewed="2026-12-30"
    browseLabel="View real samples"
    browseHref="#custom-samples"
    beforeProducts={
      <>
      <section id="custom-squishy-quote" className="scroll-mt-24 bg-slate-50 py-12" aria-labelledby="custom-quote-title">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 sm:px-6 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 id="custom-quote-title" className="text-3xl font-black tracking-tight text-slate-950">Get a quote for your custom squishy</h2>
            <p className="mt-4 leading-7 text-slate-600">Start with your email, estimated quantity and delivery country. Include a link to your design if available. We can clarify the remaining details with you.</p>
            <p className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-7 text-slate-800"><strong>Have a similar design in mind?</strong> <Link href="#custom-samples" className="font-bold text-blue-700 underline">Compare three photographed samples</Link> and tell us which features matter most for your design.</p>
          </div>
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <ProductInquiryForm productName="Custom squishy toy manufacturing" productUrl={absoluteUrl("/custom-squishy-toy-manufacturer")} formName="factory_oem_quote" showArtwork />
          </div>
        </div>
      </section>
      <section id="custom-samples" aria-labelledby="custom-sample-title" className="scroll-mt-24 bg-white py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-widest text-blue-700">Photographed PU samples</p>
          <h2 id="custom-sample-title" className="mt-3 text-3xl font-black tracking-tight text-slate-950">What to check before you approve a custom toy</h2>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {sampleCases.map((item) => (
              <article key={item.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200">
                <Image
                  src={`/images/cases/custom-pu/${item.image}`}
                  alt={item.alt}
                  width={1200}
                  height={1600}
                  sizes="(min-width: 1280px) 384px, (min-width: 768px) 31vw, 95vw"
                  className="h-72 w-full bg-slate-50 object-contain lg:h-80"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-slate-950">{item.title}</h3>
                  <p className="mb-5 mt-3 leading-7 text-slate-600">{item.text}</p>
                  <Link href={`/custom-pu-squishy-case-studies#${item.id}`} className="mt-auto font-bold text-blue-700 hover:underline">{item.link} →</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-6 rounded-2xl bg-blue-50 p-6 md:grid-cols-2 sm:p-8">
            <div>
              <h3 className="text-xl font-bold text-slate-950">Check recovery on a physical sample</h3>
              <p className="mt-3 leading-7 text-slate-700">A buyer requested an 8–12 second recovery time for a soft PU design. The workshop clip shows the sample being squeezed by hand. The timing in the brief was a target, so confirm recovery with a separate timed test.</p>
              <Link href="/custom-pu-squishy-case-studies/soft-foam-sampling" className="mt-4 inline-block font-bold text-blue-700 hover:underline">Watch the 17-second sample video →</Link>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-950">Match production to the approved sample</h3>
              <p className="mt-3 leading-7 text-slate-700">Keep one approved sample with the latest artwork and written specifications. Agree on dimensions, color boundaries and squeeze checks with the factory, then verify labels and carton counts for each design.</p>
              <Link href="/factory" className="mt-4 inline-block font-bold text-blue-700 hover:underline">Review our factory checks →</Link>
            </div>
          </div>
        </div>
      </section>
      <SourcingEvidence route="custom" />
      <section id="pu-sourcing-facts" className="scroll-mt-24 bg-white py-12" aria-labelledby="custom-project-route">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 id="custom-project-route" className="text-3xl font-black tracking-tight text-slate-950">Which supply option fits your project?</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Original PU shape", text: "For your own mascot, product replica, food or animal design. Review artwork, 3D proportions, physical feel and decoration before production.", href: "/custom-pu-squishy-manufacturer", label: "Review PU development" },
              { title: "Museum and city gifts", text: "Compare ten original concepts for gift shops, including vase, landmark and character designs. Share your authorized artwork and display size.", href: souvenirPath, label: "Explore souvenir concepts" },
              { title: "Existing-mold TPR customization", text: "For available TPR shapes with your colors, logo, hand feel and packaging. New original TPR molds are not part of this route.", href: "/tpr-squishy-toy-manufacturer", label: "See TPR options" },
              { title: "Ready-stock wholesale", text: "For buyers who want existing styles for resale. Request current stock, quantities per SKU, packing and dispatch details.", href: "/wholesale-squishy-toys", label: "Browse bulk squishy toys" },
            ].map((item) => (
              <article key={item.href} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-xl font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                <Link href={item.href} className="mt-5 inline-block font-bold text-blue-700 hover:underline">{item.label} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      </>
    }
    serviceType="Custom PU squishy toy OEM manufacturing with selected TPR development"
    productHeading="From mascot giveaways to retail collections"
    productDescription="The bull is an AI logo concept, the jumbo cookie is a size and style reference, and the painted character has a real sample video. Tell us which feature to keep in your version."
    capabilities={[
      { title: "Custom PU Shapes", text: "Develop character figures, food designs, toast collections and other original PU shapes from your artwork, with buyer-defined dimensions." },
      { title: "PU Feel & Recovery", text: "Specify soft slow-rise, extra-slow recovery or higher-rebound requirements. Confirm the finished feel and recovery speed against a physical sample." },
      { title: "Painted Details & Branding", text: "Plan facial features, food textures, color gradients, logos and painted details. Review finish quality and durability requirements during sample approval." },
      { title: "TPR Existing Molds", text: "Choose from existing square and other available TPR molds. Customize logo printing, colors, hand feel and packaging; new custom TPR shapes are not offered." },
      { title: "Private-Label Packaging", text: "Coordinate branded blind boxes, individual bags, labels, retail boxes, display trays and shipping marks." },
      { title: "Export Coordination", text: "Review destination, age grade and documentation needs before confirming production." },
    ]}
    process={[
      { title: "Choose the material", text: "For a new silhouette, send an outline and size for PU mold review. For a logo on an existing TPR shape, ask which molds are available." },
      { title: "Compare the same costs", text: "Separate tooling, sample fees, unit cost, printing, packaging and freight. Include your warehouse postcode for a shipping estimate." },
      { title: "Sign off on a packed sample", text: "Check the toy in its retail box as well as outside it. Record the artwork version, colors, hand feel, barcode position and pack size." },
      { title: "Check the production order", text: "Match colors and quantities to the approved reference. Agree on inspection points, carton marks and dispatch timing before shipment." },
    ]}
    buyerChecklist={[
      "Artwork, character sheet or annotated reference images",
      "Target dimensions and preferred squeeze or recovery feel",
      "Total quantity and quantity per design or colorway",
      "Logo, face artwork, print positions and surface effects",
      "Packaging format, barcode and private-label requirements",
      "Destination market, intended age grade and requested timing",
    ]}
    relatedPages={[
      { title: "Custom Food Squishy Manufacturing", text: "Review real PU food samples, ultra-slow recovery and moist-feeling texture, then specify your original shapes and packaging.", href: "/products/ultra-slow-rising-realistic-pu-food-squishy" },
      { title: "Custom Character Squishy Manufacturing", text: "Plan original character artwork, sculpted features, painted details and recovery speed around an approved physical sample.", href: "/products/premium-custom-pu-character-figure" },
      { title: "Logo Printing & Packaging Guide", text: "Choose artwork positions, finish requirements and branded packing before approving your sample.", href: "/resources/custom-squishy-toy-logo-printing-packaging-guide" },
      { title: "Real Custom PU Cases", text: "View character, robot and strawberry examples with customizable appearance and recovery speed.", href: "/custom-pu-squishy-case-studies" },
      { title: "Selected TPR Customization", text: "Explore ice-cube shapes, smiley-face designs and moving custom brand inserts.", href: "/tpr-squishy-toy-manufacturer" },
      { title: "Custom PU Squishy Manufacturer", text: "Plan original PU shapes, slow-rise recovery, artwork and private-label packaging around one approved sample.", href: "/custom-pu-squishy-manufacturer" },
      { title: "Custom Squishy MOQ & Cost Guide", text: "Understand how molds, design count, effects, packaging and volume shape a quotation.", href: "/resources/custom-squishy-toy-moq-cost-guide" },
      { title: "How to Prepare an OEM Brief", text: "Use a practical checklist for artwork, size, softness, quantity, packaging and market details.", href: "/resources/how-to-prepare-custom-squishy-toy-brief" },
      { title: "PU vs TPR vs Silicone", text: "Compare material routes by squeeze feel, recovery, appearance, surface behavior and packaging needs.", href: "/resources/pu-vs-tpr-vs-silicone-squishy-material-guide" },
      { title: "Sample Approval Checklist", text: "Approve dimensions, appearance, squeeze behavior, artwork and packaging against one production reference.", href: "/resources/custom-squishy-toy-sample-approval-checklist" },
      { title: "OEM / ODM Development Process", text: "See how a broader custom toy project moves from concept review to production coordination.", href: "/oem" },
    ]}
    faqs={[
      { question: "How can I verify your squishy toy factory before placing an order?", answer: "Review our factory footage of mold storage, molding stations and a ball mold opening. Compare a photographed sample with its retail box, then ask for a physical sample and inspection points for your own design." },
      { question: "Can you make my brand mascot from scratch?", answer: "Yes. For an original shape we review artwork and dimensions, prepare a 3D rendering and make a PU foam sample. For TPR products, we use existing molds and can review colors, feel, logo printing and packaging." },
      { question: "What is the minimum order for private-label PU squishies?", answer: "LINHAO starts at 1,000 pieces per shape and color. A bull mascot in one color and a character in one color require 2,000 pieces in total. Confirm retail box quantities separately." },
      { question: "How long do sampling and production take?", answer: "Allow 12–15 days for PU sampling and 25–30 days for production after sample approval. Add time for delivery of the sample, revisions, buyer review and freight." },
      { question: "What can a distributor request for repeat orders?", answer: "Keep a signed sample and its dated artwork, dimensions, packaging and carton specifications. Include the previous order reference and identify any changes so we can check the tooling, quantities and current price." },
      { question: "What affects the price of a custom squishy toy?", answer: "The shape and size affect tooling and material usage. Color count, decoration, scent, individual packaging and quantity affect unit cost. Ask for freight separately using the packed size and destination." },
      { question: "Can you review testing requirements for our market?", answer: "Send the intended age group, destination and retailer requirements with the design. We can then review testing and documentation for that product and packaging." },
    ]}
  />;
}
