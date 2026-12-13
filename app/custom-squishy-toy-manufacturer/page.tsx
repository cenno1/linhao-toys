import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SeoLandingPage from "@/components/SeoLandingPage";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import SourcingEvidence from "@/components/SourcingEvidence";

export const metadata: Metadata = {
  title: "Custom Squishy Toys Manufacturer | PU OEM & Private Label",
  description: "Meet LINHAO Toys, a squishy company making custom PU toys from your artwork. See real mascot, fruit and packaging samples. MOQ 500 per shape and color.",
  alternates: { canonical: "/custom-squishy-toy-manufacturer" },
  keywords: ["squishy company", "custom squishy toys", "custom squishy toys manufacturer", "custom squishy toy manufacturer", "custom PU squishy toys", "OEM PU squishy manufacturer", "custom slow rising squishy toys", "custom TPR squeeze toys"],
  openGraph: {
    title: "Custom Squishy Toys Manufacturer | PU OEM & Private Label",
    description: "Custom PU shapes, recovery speeds, painted details and private-label packaging, plus selected TPR cube and smiley-face projects.",
    url: "/custom-squishy-toy-manufacturer",
    type: "website",
    images: [{ url: "/images/products/premium-custom-pu-character-figure.jpg", alt: "Custom squishy toy manufacturing and private-label product development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Squishy Toys Manufacturer | PU OEM & Private Label",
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
    eyebrow="CUSTOM SQUISHY TOYS · FACTORY OEM & PRIVATE LABEL"
    title="Custom squishy toys manufacturer for original PU designs."
    introduction="LINHAO Toys is a squishy company that turns brand artwork into custom PU foam toys. We develop the shape, tune the squeeze and recovery, and prepare a decorated sample with your packaging for approval. For TPR toys, choose an existing mold and specify the colors, logo, feel and packaging."
    buyerNote="Custom PU orders start at 500 pieces per shape and per color. Allow 12–15 days for sampling and typically 25–30 days for production after approval. Sample delivery, revisions and freight add time."
    productSlugs={["premium-custom-pu-character-figure","ultra-slow-rising-realistic-pu-food-squishy","capybara-squishy-assortment","dumpling-squishy-blind-box","custom-smiling-burger-squishy","custom-croissant-squishy","custom-pu-toast-squishy-blind-box","custom-pu-ice-skate-squishy","custom-pu-high-rebound-ball","custom-tpr-squishy-brand-inserts"]}
    preserveProductOrder
    productEyebrow="PU CASES & DESIGN REFERENCES"
    quoteLabel="Request a Custom Quote"
    quoteHref="#custom-squishy-quote"
    lastReviewed="2026-12-13"
    browseLabel="Explore custom designs"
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
            <ProductInquiryForm productName="Custom squishy toy manufacturing" />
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
      <section className="bg-white py-16" aria-labelledby="custom-project-route">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 id="custom-project-route" className="text-3xl font-black tracking-tight text-slate-950">Choose the right route for your custom squishy.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { title: "Original PU shape", text: "For your own mascot, product replica, food or animal design. Review artwork, 3D proportions, physical feel and decoration before production.", href: "/custom-pu-squishy-manufacturer", label: "Review PU development" },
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
    productHeading="Explore custom PU designs, then selected TPR options."
    productDescription="Compare original PU mascot figures, realistic food, capybara characters, dumplings and croissants. Product pages identify actual photos, edited references and concept designs. Use the closest case to define your artwork, softness, scent and packaging brief; your finished specification is confirmed on a physical sample. TPR options use existing molds."
    capabilities={[
      { title: "Custom PU Shapes", text: "Develop character figures, food designs, toast collections and other original PU shapes from your artwork, with buyer-defined dimensions." },
      { title: "PU Feel & Recovery", text: "Specify soft slow-rise, extra-slow recovery or higher-rebound requirements. Confirm the finished feel and recovery speed against a physical sample." },
      { title: "Painted Details & Branding", text: "Plan facial features, food textures, color gradients, logos and painted details. Review finish quality and durability requirements during sample approval." },
      { title: "TPR Existing Molds", text: "Choose from existing square and other available TPR molds. Customize logo printing, colors, hand feel and packaging; new custom TPR shapes are not offered." },
      { title: "Private-Label Packaging", text: "Coordinate branded blind boxes, individual bags, labels, retail boxes, display trays and shipping marks." },
      { title: "Export Coordination", text: "Review destination, age grade and documentation needs before confirming production." },
    ]}
    process={[
{ title: "Artwork & 3D Rendering", text: "Send your design artwork. We prepare a 3D rendering to review the appearance before sampling. TPR projects use existing molds." },
{ title: "Sampling: 12–15 Days", text: "Develop the physical sample to check dimensions, colors, hardness or softness, scent for PU, logo and packaging." },
{ title: "Ship & Approve Samples", text: "We ship the sample for your review. Approve the appearance, hand feel and finish before proceeding to bulk production; delivery time is separate." },
{ title: "Bulk Production: 25–30 Days", text: "Produce against the approved sample and order specification. Confirm the order schedule and freight transit separately." },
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
      { question: "Can you manufacture custom squishy toys for our brand?", answer: "Yes. LINHAO develops custom PU foam squishy toys from your artwork, including mascots, food and animal shapes. Specify dimensions, colors, softness or hardness, scent, logo decoration and branded packaging. The project moves through 3D rendering, physical sampling and shipped-sample approval before bulk production. MOQ is 500 pieces per shape and per color." },
{ question: "How long do sampling and bulk production take?", answer: "The workflow is customer artwork, 3D rendering, sampling and sample shipment for approval. Sampling takes 12–15 days; bulk production takes 25–30 days. Confirm the schedule for your order; sample delivery and freight transit are separate." },
{ question: "Do these images show actual products or design references?", answer: "This collection includes actual PU product photos and videos as well as design references. Individual product pages identify what is shown; toast concepts are design references rather than finished production samples. Your own project is confirmed through an approved physical sample." },
      { question: "Which custom PU squishy toys can you develop?", answer: "We review custom character figures, realistic food squishies, toast blind-box collections, ice-skate shapes and other buyer-defined designs. Appearance, dimensions, color, recovery speed, painted details and packaging can be specified for sample review." },
      { question: "Do you also offer custom TPR squeeze toys?", answer: "TPR customization is limited to existing molds, including square and other available shapes. Logo printing, colors, hand feel and packaging can be customized. We do not currently offer new custom TPR shapes." },
      { question: "Can you manufacture a squishy from our own design?", answer: "For PU, we can review sketches, reference images or 3D files for an original shape and sampling plan. TPR projects are limited to existing molds, with custom colors, logos, hand feel and packaging." },
      { question: "What is the MOQ for a custom squishy toy?", answer: "MOQ is 500 pieces per shape and 500 pieces per color. Specify the quantity per shape and per color in your quotation request." },
      { question: "Can we add our logo and retail packaging?", answer: "Yes. Logo application, artwork, labels and private-label packaging can be included in the development brief." },
      { question: "Do you support samples before mass production?", answer: "Yes. Sampling and approval are part of the OEM process before the approved reference moves into production." },
      { question: "What affects the price of a custom squishy toy?", answer: "Shape and mold complexity, dimensions, material feel, design count, printing, visual effects, packaging and order quantity all affect the production plan and quotation." },
      { question: "Can testing be arranged for our destination market?", answer: "Testing can be reviewed for the exact product, age grade and destination market. The required scope must be confirmed before production rather than assumed from a different product." },
    ]}
  />;
}
