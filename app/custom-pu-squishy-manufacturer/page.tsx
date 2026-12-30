import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import { absoluteUrl } from "@/lib/seo";
import { souvenirPath } from "@/lib/souvenirs";
import SeoLandingPage from "@/components/SeoLandingPage";
import { localizedAlternates } from "@/lib/localized-catalog";

const title = "Custom PU Squishy Manufacturer | Your Shape & Logo";
const description = "Turn your artwork into slow-rising PU foam squishies. Review tooling, a physical sample and branded packaging. Get a quote from 1,000 per shape and color.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/custom-pu-squishy-manufacturer",
    languages: localizedAlternates("customPu"),
  },
  keywords: [
    "custom PU squishy toys manufacturer",
    "custom PU toys manufacturer",
    "custom PU foam toys",
    "custom PU squishy manufacturer",
    "slow rising PU squishy",
    "custom shape squishy",
    "private label squishy packaging",
    "OEM PU squishy toys",
  ],
  openGraph: {
    title,
    description,
    url: "/custom-pu-squishy-manufacturer",
    type: "website",
    images: [
      {
        url: "/images/products/custom-pu-fruit-animal-figures/hero.png",
        alt: "Custom PU slow-rise fruit and animal squishy figures developed from buyer artwork",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/products/custom-pu-fruit-animal-figures/hero.png"],
  },
};

const projects = [
  {
    label: "Bull mascot",
    evidence: "AI concept",
    image: "/images/products/custom-bull-mascot-stress-toy/blue-bull-linhao.png",
    alt: "Blue bull with a logo on its belly",
    href: "/products/custom-bull-mascot-stress-toy",
  },
  {
    label: "Jumbo cookie",
    evidence: "Style reference",
    image: "/images/products/custom-jumbo-cookie-squishy-pillow/candy-dot-cookie.jpg",
    alt: "Round cookie pillow with raised candy dots",
    href: "/products/custom-jumbo-cookie-squishy-pillow",
  },
  {
    label: "Custom figure",
    evidence: "Sample and video",
    image: "/images/products/premium-custom-pu-character-figure.jpg",
    alt: "Painted PU character sample with a cap",
    href: "/products/premium-custom-pu-character-figure",
  },
  {
    label: "Souvenirs",
    evidence: "10 AI concepts",
    image: "/images/products/custom-museum-vase-stress-toy/hero.webp",
    alt: "Vase-shaped gift shop souvenir concept",
    href: souvenirPath,
  },
];

export default function Page() {
  return (
    <SeoLandingPage
      path="/custom-pu-squishy-manufacturer"
      eyebrow="LINHAO Toys · Custom PU foam manufacturer"
      title="Custom PU squishies from your artwork"
      introduction="Send us a sketch, character sheet or product photo. We’ll review which details to mold, where to print your logo and how to match the squeeze and recovery you want."
      buyerNote="Allow 12–15 days for sampling and 25–30 days for production after approval. We’ll check revisions, shipping and your arrival date separately."
      buyingInfo={{ topic: "Custom PU foam squishies from artwork", minimum: "MOQ 1,000 pieces per shape and color" }}
      quoteHref="#quote-form"
      quoteLabel="Get a custom PU quote"
      browseHref="#pu-sourcing-facts"
      browseLabel="See sample checks"
      heroMedia={
        <nav aria-label="Explore custom projects" className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4">
          {projects.map((project) => (
            <Link key={project.href} href={project.href} className="group min-w-0 overflow-hidden rounded-2xl bg-white text-slate-950 focus-visible:outline-4 focus-visible:outline-blue-300">
              <div className="relative aspect-[4/3] overflow-hidden bg-white">
                <Image fill src={project.image} alt={project.alt} className="object-contain motion-safe:transition-transform motion-safe:group-hover:scale-105" sizes="(min-width: 1280px) 270px, (min-width: 1024px) 22vw, 44vw" />
              </div>
              <div className="border-t border-slate-100 px-3 py-3 sm:px-4">
                <span className="block text-sm font-black text-slate-950 group-hover:text-blue-700 sm:text-base">{project.label} <span aria-hidden="true">→</span></span>
                <span className="text-xs font-semibold text-slate-600">{project.evidence}</span>
              </div>
            </Link>
          ))}
        </nav>
      }
      beforeProducts={
        <section className="bg-slate-50 py-10 sm:py-14" aria-labelledby="pu-quote-title">
          <div className="mx-auto grid max-w-6xl items-start gap-7 px-5 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
            <div>
              <h2 id="pu-quote-title" className="text-3xl font-black tracking-tight text-slate-950">What would you like us to make?</h2>
              <p className="mt-3 leading-7 text-slate-600">Start with your email, quantity and delivery country. For a confidential design, describe the shape and ask us how to share the files privately.</p>
              <div id="pu-sourcing-facts" className="mt-7 scroll-mt-24">
                <h3 id="pu-facts-heading" className="text-lg font-black text-slate-900">What to check on your sample</h3>
                <dl className="mt-2 divide-y divide-slate-200">
                  {[
                    ["Mascots and figures", "Mark the outline of the horns or hair on a side view. Check face alignment and logo position after squeezing."],
                    ["Oversized food shapes", "Specify both diameter and thickness. Confirm material, recovery and packed carton size for the exact cushion."],
                    ["Museum and city gifts", "Mark the landmark or motif visitors should recognize. Confirm artwork rights and review the shelf-facing side inside the box."],
                  ].map(([term, detail]) => (
                    <div key={term} className="py-3">
                      <dt className="font-bold text-slate-900">{term}</dt>
                      <dd className="mt-1 text-sm leading-6 text-slate-600">{detail}</dd>
                    </div>
                  ))}
                </dl>
                <Link className="mt-2 block font-bold text-blue-700 underline" href="/custom-pu-squishy-case-studies/soft-foam-sampling">Watch a physical PU sample being squeezed →</Link>
              </div>
            </div>
            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <ProductInquiryForm
                productName="Custom PU foam squishies from artwork"
                productUrl={absoluteUrl("/custom-pu-squishy-manufacturer")}
                formName="pu_design_quote"
                showArtwork
                projectOptions={["Bull or brand mascot", "Jumbo cookie or food shape", "Custom character figure", "Museum or city souvenir", "Other original shape"]}
              />
            </div>
          </div>
        </section>
      }
      productSlugs={["premium-custom-pu-character-figure", "custom-color-changing-pu-squishy", "custom-museum-vase-stress-toy", "custom-landmark-stress-ball", "custom-pu-fruit-animal-figures", "custom-pu-ice-skate-squishy"]}
      preserveProductOrder
      imageFit="contain"
      productEyebrow="PU samples and design concepts"
      lastReviewed="2026-12-30"
      serviceType="Custom PU slow-rising squishy OEM and private-label manufacturing"
      productHeading="Compare details before you send a design"
      productDescription="Watch the character sample to judge how a face looks in motion. Use the color-changing, vase and landmark concepts to mark which details need molding, paint or a special finish."
      capabilities={[
        {
          title: "Custom Shape & Size",
          text: "Review sketches, character artwork, 3D files or reference products for a practical PU shape, dimensions and mold route.",
        },
        {
          title: "Slow-Rise Hand Feel",
          text: "Define softness and recovery with an approved physical sample and a repeatable comparison method instead of relying on a marketing phrase alone.",
        },
        {
          title: "Color & Decoration",
          text: "Plan base colors, gradients, faces, logos, printed details and surface effects around the approved design.",
        },
        {
          title: "Scent Direction",
          text: "State whether the product should be scented or unscented so odor, ventilation, packing and destination-market requirements can be reviewed.",
        },
        {
          title: "Private-Label Packaging",
          text: "Coordinate individual bags, branded boxes, hangtags, inserts, barcode labels, display trays and export cartons for the exact product.",
        },
        {
          title: "U.S. & European Testing",
          text: "For the exact product and destination, documentation can be arranged against ASTM F963 and CPSIA with CPC for the U.S., and EN 71 for relevant European-market projects.",
        },
      ]}
      process={[
        { title: "Mark the drawing", text: "Send front and side views, dimensions and the quantity for each color. Highlight details that must stay recognizable." },
        { title: "Review the 3D shape", text: "Check the outline, base and thickness of projections. Decide which details need tooling and which can be printed." },
        { title: "Squeeze the sample", text: "Allow 12–15 days to make a physical sample. After delivery, check the feel, recovery, decoration and packaging. Record changes before signing off." },
        { title: "Approve the production run", text: "Keep a dated sample and the final artwork. Allow 25–30 days for production after approval, then add freight time for your destination." },
      ]}
      buyerChecklist={[
        "Sketch, character sheet, 3D file or annotated reference images",
        "Finished dimensions and any thin or vulnerable shape features",
        "Target squeeze feel and slow-rise recovery reference or video",
        "Colors, face artwork, logo, print and scent direction if required",
        "Total quantity and quantity per design, colorway or assortment",
        "Individual packaging, display, barcode and label requirements",
        "Destination market, intended age grade and required receive date",
        "Any product-specific testing or documentation requested by your buyer",
      ]}
      relatedPages={[
        { title: "Museum and City Souvenirs", text: "Explore ten original design concepts for museums, visitor attractions and gift shops.", href: souvenirPath },
        { title: "Color-Changing PU Designs", text: "Mark which areas should change color and which should keep your brand colors.", href: "/resources/custom-color-changing-pu-squishy-design-guide" },
        {
          title: "Real Custom PU Cases",
          text: "See actual character, robot and strawberry designs with customizable appearance and recovery speed. MOQ from 1,000 pieces.",
          href: "/custom-pu-squishy-case-studies",
        },
        {
          title: "Custom Squishy Toys Manufacturer",
          text: "Use the custom squishy toys manufacturer entry for brand development, quotations and PU cases; TPR customization uses existing molds.",
          href: "/custom-squishy-toy-manufacturer",
        },
        {
          title: "Slow-Rising Squishy Wholesale",
          text: "Plan recovery targets, assortments, artwork and packaging for slow-rise collections.",
          href: "/slow-rising-squishy-wholesale",
        },
        {
          title: "PU vs TPR vs Silicone",
          text: "Compare material routes by hand feel, recovery, appearance and packaging behavior.",
          href: "/resources/pu-vs-tpr-vs-silicone-squishy-material-guide",
        },
        {"title":"No Added Fragrance","text":"Approve packed-sample odor with softness, recovery and finish.","href":"/resources/scented-vs-unscented-squishy-toy-odor-control-guide"},
        {"title":"Surface Finish and Paint Wear","text":"Prepare rubbing and appearance checks for the decorated sample.","href":"/resources/custom-pu-squishy-paint-rubbing-off-guide"},
        {
          title: "Recovery-Time Specification",
          text: "Define a repeatable slow-rise reference for sample and production approval.",
          href: "/resources/slow-rising-squishy-recovery-time-specification-guide",
        },
        {
          title: "Sample Approval Checklist",
          text: "Check dimensions, appearance, recovery, artwork and packaging before production.",
          href: "/resources/custom-squishy-toy-sample-approval-checklist",
        },
        {
          title: "Packaging Guide",
          text: "Compare individual packaging, retail displays, labels and export protection.",
          href: "/resources/wholesale-squishy-toy-packaging-guide",
        },
      ]}
      faqs={[
        { question: "Can you make an original PU foam shape from a drawing?", answer: "Yes. Start with a sketch and the finished size. We review thin features, the base and the decoration with you before making a 3D rendering and a physical sample. For TPR, we offer existing molds." },
        { question: "Can I ask for a quote before sharing confidential artwork?", answer: "Yes. Give us the approximate shape, dimensions, number of colors, quantity and destination. Ask about private file sharing before sending protected artwork. We confirm tooling and decoration costs after design review." },
        { question: "What should a custom PU quote cover?", answer: "Ask for mold and sample fees, unit cost at your quantity, logo or paint work, individual packaging and freight as separate items. For a size comparison, keep the design and packing requirements the same." },
        { question: "Can the body change color while the logo stays the same?", answer: "Mark the fixed artwork and the areas for a heat-sensitive or UV-responsive finish. Review both color states, the logo edges and the return to the original color on a decorated sample." },
        { question: "How do I approve the slow-rise feel and surface finish?", answer: "Compare the finished samples at the same temperature, squeeze depth and hold time. Check recovery, paint transfer, cracking and odor after unpacking. Ask for no added fragrance if needed." },
        { question: "How early should I order for a seasonal launch?", answer: "Send the date the goods must reach your warehouse and the delivery postcode. Plan 12–15 days for sampling and 25–30 days for production after approval. Add sample shipping, review, revisions, holiday closures and freight. Confirm the available production window before booking a launch." },
        { question: "Can you supply private-label packaging and product documents?", answer: "Share your pack format, barcode and label requirements, destination and intended age group. We can review bags, boxes or displays and the testing scope for that exact product and market." },
      ]}
    />
  );
}
