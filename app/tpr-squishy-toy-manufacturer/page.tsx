import type { Metadata } from "next";
import SeoLandingPage from "@/components/SeoLandingPage";

export const metadata: Metadata = {
  title: "TPR Squishy Toy Manufacturer | OEM & Wholesale",
  description:
    "Choose a TPR squishy mold for your brand. Compare crunchy butter bars, squeeze tubes and clear cubes, then request wholesale pricing from 1,000 per shape and color.",
  alternates: { canonical: "/tpr-squishy-toy-manufacturer" },
  keywords: [
    "TPR squishy toy manufacturer",
    "TPR squishy toys wholesale",
    "custom TPR squeeze toys",
    "TPR stress toy supplier",
    "OEM TPR sensory toys",
  ],
  openGraph: {
    title: "TPR Squishy Toy Manufacturer | OEM & Wholesale",
    description:
      "Build custom TPR squeeze-toy assortments with controlled feel, color effects, branding and retail packaging.",
    url: "/tpr-squishy-toy-manufacturer",
    type: "website",
    images: [
      {
        url: "/images/products/custom-tpr-popsicle-butter-cube-squishy/hero.png",
        alt: "Custom TPR squishy toy assortment for OEM and wholesale buyers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TPR Squishy Toy Manufacturer | OEM & Wholesale",
    description:
      "Custom TPR squeeze toys with buyer-specified feel, color, branding and protective packaging.",
    images: ["/images/products/custom-tpr-popsicle-butter-cube-squishy/hero.png"],
  },
};

export default function Page() {
  return (
    <SeoLandingPage
      path="/tpr-squishy-toy-manufacturer"
      eyebrow="TPR SQUISHY TOY MANUFACTURER"
      title="Custom TPR squishy toys for OEM and wholesale"
      introduction="Choose an existing TPR squishy mold. Compare a crunchy butter bar, a soft tube or a clear cube with moving inserts. We can review colors, logo artwork, feel and packaging for each style."
      buyerNote="Allow 12–15 days for samples and 25–30 days for production after approval. Shipping time is separate."
      buyingInfo={{
        topic: "Custom TPR squishy toys",
        minimum: "MOQ 1,000 pieces per shape and color",
        quickForm: {
          name: "tpr_quote",
          hint: "Tell us which TPR toy you want and how it should feel or sound. A link to a butter bar, tube or insert design helps us identify the mold and quote the printed sample.",
        },
      }}
      quoteHref="#quote-form"
      quoteLabel="Get a TPR quote"
      browseLabel="Compare TPR styles"
      productSlugs={["custom-tpr-tube-squishy","custom-crunchy-butter-squishy","custom-tpr-popsicle-butter-cube-squishy","custom-tpr-squishy-brand-inserts","transparent-gel-cube-squishy","soft-sticky-squishy-assortment"]}
      preserveProductOrder
      productEyebrow="Existing TPR molds and sample references"
      lastReviewed="2026-12-30"
      serviceType="Custom TPR squishy toy OEM and wholesale manufacturing"
      productHeading="Which TPR squishy fits your retail range?"
      productDescription="Compare the effect of the moving filling, the size of the print area and how the toy fits its pack. Ask for a physical sample in your selected color before approval."
      cardDescriptions={{
        "custom-crunchy-butter-squishy": "Watch the TPR butter bar being squeezed. Hear the blocks move and compare options for your own printed wrapper artwork.",
        "custom-tpr-tube-squishy": "For a tube with a long print area, send your front label and preferred body color.",
      }}
      cardGuides={{
        "custom-crunchy-butter-squishy": { href: "/resources/crunchy-butter-squishy-wholesale-sound-sample-guide", label: "Compare sound samples" },
      }}
      capabilities={[
        { title: "Existing Mold Selection", text: "Choose from our available square and other existing TPR molds. Customization does not include new TPR shapes or new mold development." },
        { title: "Firmness & Feel", text: "Define the intended squeeze resistance, stretch, recovery and surface behavior with physical samples." },
        { title: "Color Effects", text: "Develop transparent, translucent, marbled, glitter or coordinated solid-color assortments." },
        { title: "Surface Protection", text: "Plan dust control, release film and protective packing around the approved material and finish." },
        { title: "Moving Brand Inserts", text: "Specify custom branded blocks or other plastic pieces inside suitable transparent squeeze designs. Confirm the insert shapes, construction and movement on a physical sample." },
        { title: "Market Review", text: "Confirm age grading, claims, destination-market testing and labeling before production." },
      ]}
      process={[
        { title: "Select a mold", text: "Match the outside shape to one of our existing TPR molds. Mark your logo and any insert artwork on a reference view." },
        { title: "Sample in 12–15 days", text: "Check the shell color, squeeze resistance and print on the sample. For a filled toy, compare the sound and movement as well." },
        { title: "Review the packed toy", text: "Check how the surface touches the packaging, whether the label stays readable and how the toy feels after unpacking." },
        { title: "Allow 25–30 days for production", text: "After sample approval, confirm quantities per color, packing, production dates and freight to your destination." },
]}
      buyerChecklist={[
        "Original artwork, sketch or reference product direction",
        "Target dimensions, weight and intended age grade",
        "Required firmness, stretch, recovery and surface feel",
        "Color, transparency, glitter, inclusions or print details",
        "Quantity per design or color and total order quantity",
        "Packaging format, destination market and launch timing",
      ]}
      relatedPages={[
        { title: "Custom PU Squishy Manufacturing", text: "Explore our primary PU range for detailed characters, realistic food, slow-rise toys and custom blind-box collections.", href: "/custom-pu-squishy-manufacturer" },
        { title: "Custom Squishy Manufacturing", text: "Review the broader OEM path from artwork and mold planning to approved production.", href: "/custom-squishy-toy-manufacturer" },
        { title: "PU vs TPR vs Silicone", text: "Compare material routes by feel, recovery, finish, durability questions and packaging needs.", href: "/resources/pu-vs-tpr-vs-silicone-squishy-material-guide" },
        { title: "Taba-Style Squishy Development", text: "Plan soft jelly-style products with coordinated tactile targets and protective packaging.", href: "/taba-squishy-manufacturer" },
        { title: "MOQ & Cost Planning", text: "Understand how molds, effects, design count, packaging and volume influence a quotation.", href: "/resources/custom-squishy-toy-moq-cost-guide" },
      ]}
      faqs={[
        { question: "Which TPR squishy should I choose for a sound effect?", answer: "For a crackling sound, compare a crunchy butter bar with moving blocks to your reference video. For visible movement, consider a clear body with a branded insert. Approve the sound and feel on the finished sample." },
        { question: "How long do sampling and bulk production take?", answer: "Allow 12–15 days to prepare a TPR sample after selecting the mold and reviewing the artwork. Allow 25–30 days for production after approval. Sample delivery, revisions and freight take additional time." },
        { question: "Can you customize ice-cube and smiley-face squeeze toys?", answer: "We can customize available cube molds and print smiley-face or logo artwork where suitable. Colors, hand feel and packaging can be customized; new TPR shapes are not currently offered." },
        { question: "Can branded blocks or plastic pieces move inside the toy?", answer: "For suitable transparent TPR squeeze designs, custom branded blocks or other plastic inserts can be developed to move when squeezed. Share the insert artwork, dimensions and preferred movement; construction and performance must be checked on a physical sample." },
        { question: "Can LINHAO manufacture custom TPR squishy toys from our artwork?", answer: "Send your artwork for logo printing and decoration on an existing TPR mold. We support custom colors, hand feel and packaging, but do not currently develop new TPR shapes." },
        { question: "What is the MOQ for a custom TPR squishy toy?", answer: "MOQ is 1,000 pieces per shape and color. Choose an existing mold and send the quantity per color for a quotation." },
        { question: "Can the firmness and surface feel be customized?", answer: "They can be reviewed during material and sample development. Approve the physical sample because words such as soft or sticky are not precise production specifications." },
        { question: "Do TPR squishy toys need protective packaging?", answer: "Many soft or surface-sensitive formats benefit from individual protective packing. The practical format depends on the approved compound, finish, retail channel and storage conditions." },
        { question: "Can you make transparent or glitter TPR squishies?", answer: "Transparent, translucent, marbled, glitter and other visual directions can be assessed after the shape, compound and safety requirements are reviewed." },
        { question: "Which compliance documents are required?", answer: "Requirements depend on the exact product, materials, age grade, claims and destination market. Existing reports must be checked against the final specification rather than applied to every TPR item." },
      ]}
    />
  );
}

