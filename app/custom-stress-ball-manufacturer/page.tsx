import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import SeoLandingPage from "@/components/SeoLandingPage";
import SourcingEvidence from "@/components/SourcingEvidence";

const title = "Stress Balls with Company Logo | Custom Manufacturer";
const description = "Source stress balls with company logo, custom PU mascots and tooth-shaped promotional gifts. Compare branding options, sample references and 500-piece order routes.";
const photoRoot = "/images/company-logo-stress-balls";
const sportsPhotos = [
  { file: "rugby-shapes", width: 667, height: 567, alt: "Oval rugby-ball shapes with logos positioned on the side panels" },
  { file: "yellow-navy", width: 960, height: 960, alt: "Yellow and navy round ball with lettering across its central panels" },
  { file: "green-blue", width: 960, height: 960, alt: "Green and blue round ball showing a second panel colour combination" },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/custom-stress-ball-manufacturer" },
  keywords: [
    "custom stress ball manufacturer",
    "stress balls with company logo",
    "logo stress relievers",
    "custom squeeze toy supplier",
    "OEM stress balls",
    "promotional stress ball manufacturer",
    "private label squeeze toys",
    "custom mascot stress balls",
    "tooth shaped stress balls",
    "custom logo promotional toys",
  ],
  openGraph: {
    title,
    description,
    url: "/custom-stress-ball-manufacturer",
    type: "website",
    images: [{ url: photoRoot + "/rugby-shapes.webp", alt: sportsPhotos[0].alt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [photoRoot + "/rugby-shapes.webp"],
  },
};

export default function Page() {
  return (
    <SeoLandingPage
      path="/custom-stress-ball-manufacturer"
      eyebrow="CUSTOM STRESS BALL MANUFACTURER"
      title="Stress balls with company logo"
      introduction="Put your company logo on a sports-ball shape, develop an original PU mascot, or choose a tooth-shaped stress ball for a dental giveaway. Compare the product shape, decoration method and sample requirements before requesting a quote."
      buyerNote="The featured PU and sports-ball routes start at 500 pieces; confirm the quantity allocation for each design and color. Sports-ball samples take about 15 days after artwork approval and bulk production about 25 days after sample approval. Other designs are scheduled separately. Include your destination and event date for freight planning."
      quoteHref="#logo-quote"
      quoteLabel="Get a company logo quote"
      beforeProducts={
        <>
        <section className="bg-slate-50 py-12" aria-labelledby="promotional-shape-heading">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 id="promotional-shape-heading" className="text-3xl font-black tracking-tight">Choose a stress toy for your promotional brief</h2>
            <p className="mt-3 max-w-3xl leading-7">Start with the purpose of the gift. A simple logo panel, a sculpted character and retail packaging each need a different artwork and sample review.</p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white" tabIndex={0} role="region" aria-label="Promotional stress toy options">
              <table className="w-full min-w-[650px] text-left text-sm">
                <caption className="sr-only">Compare sports, mascot, dental and character stress toy projects</caption>
                <thead className="bg-slate-100 text-slate-950"><tr><th scope="col" className="p-4">Your project</th><th scope="col" className="p-4">Starting point</th><th scope="col" className="p-4">Confirm before sampling</th></tr></thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr><th scope="row" className="p-4 font-bold">Sports event or company giveaway</th><td className="p-4"><Link href="#sports-logo-options" className="font-bold text-blue-700 underline">Sports shapes with company logo</Link></td><td className="p-4">Logo panel, print or raised/recessed finish, artwork size and event date.</td></tr>
                  <tr><th scope="row" className="p-4 font-bold">Brand mascot merchandise</th><td className="p-4"><Link href="/products/custom-bull-mascot-stress-toy" className="font-bold text-blue-700 underline">Custom PU bull mascot</Link></td><td className="p-4">Original artwork, dimensions, logo position and packing. The LINHAO image is a branding mockup.</td></tr>
                  <tr><th scope="row" className="p-4 font-bold">Dental-practice giveaway</th><td className="p-4"><Link href="/products/custom-tooth-shaped-pu-stress-balls" className="font-bold text-blue-700 underline">Tooth-shaped PU stress ball</Link></td><td className="p-4">Molar or character shape, logo legibility, intended audience and quantity split.</td></tr>
                  <tr><th scope="row" className="p-4 font-bold">Original character collection</th><td className="p-4"><Link href="/products/premium-custom-pu-character-figure" className="font-bold text-blue-700 underline">PU character sample and squeeze video</Link></td><td className="p-4">Front and side artwork, painted details, squeeze feel and sample approval.</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-sm leading-7">Need help selecting the decoration method? <Link href="/resources/custom-squishy-toy-logo-printing-packaging-guide" className="font-bold text-blue-700 underline">Compare logo printing, molded relief and branded packaging.</Link></p>
          </div>
        </section>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 id="sports-logo-options" className="scroll-mt-24 text-3xl font-black tracking-tight">Logo stress relievers in sports shapes</h2>
            <p className="mt-3 max-w-3xl leading-7">The photos show where a mark can sit on an oval or round ball. For a raised or recessed finish, send the logo at its intended size so we can check the lettering, line thickness and position against the panel seams.</p>
            <div className="mt-6 grid grid-cols-2 items-center gap-4 sm:grid-cols-3">
              {sportsPhotos.map((photo, index) => (
                <Image key={photo.file} src={photoRoot + "/" + photo.file + ".webp"} alt={photo.alt}
                  width={photo.width} height={photo.height} sizes="(min-width: 640px) 32vw, 50vw"
                  className={`h-40 w-full object-contain sm:h-52 ${index === 0 ? "col-span-2 sm:col-span-1" : ""}`} />
              ))}
            </div>
            <div className="mt-12 grid items-center gap-6 rounded-2xl bg-slate-50 p-5 sm:grid-cols-[12rem_1fr] sm:p-7">
              <Image src="/images/cases/soft-foam-sampling/sample-poster.webp" alt="Physical PU foam sample being squeezed by hand" width={720} height={1280} className="mx-auto h-44 w-auto rounded-lg" />
              <div>
                <h2 className="text-2xl font-bold">A stress ball shaped like your product</h2>
                <p className="mt-2 leading-7">Send front and side views, the target dimensions and how soft the piece should feel. We use these to review the shape and quote tooling and sampling. See how one custom PU shape progressed from a 3D design to a physical squeeze sample.</p>
                <Link href="/custom-pu-squishy-case-studies/soft-foam-sampling" className="mt-3 inline-block font-bold text-blue-700 underline">View the design and watch the sample test</Link>
              </div>
            </div>
            <div id="logo-quote" className="mt-12 max-w-3xl scroll-mt-24">
              <h2 className="text-2xl font-bold">Request a quote for your company logo</h2>
              <p className="my-4 leading-7">Include your quantity, logo or mascot artwork, preferred product shape and arrival date. For a sports logo, specify print, raised or recessed lettering. For a custom character, include front and side views. Add your delivery country and postcode.</p>
              <ProductInquiryForm productName="Company logo stress balls" />
            </div>
          </div>
        </section>
        <SourcingEvidence route="logo" />
        </>
      }
      productSlugs={["custom-bull-mascot-stress-toy", "custom-tooth-shaped-pu-stress-balls", "custom-football-player-slow-rising-squishy", "premium-custom-pu-character-figure"]}
      preserveProductOrder
      productEyebrow="LOGO & MASCOT PRODUCT REFERENCES"
      cardDescriptions={{
        "custom-bull-mascot-stress-toy": "PU bull mascot for branded gifts. LINHAO logo mockup; MOQ 500 pieces. Review artwork, dimensions and decoration on a sample.",
        "custom-tooth-shaped-pu-stress-balls": "PU tooth shape for dental-practice and event giveaways. Compare the logo-placement reference and character concept, then request your own artwork.",
        "custom-football-player-slow-rising-squishy": "Develop a PU sports character from your approved artwork. Review facial detail, uniform colors, painted finish and packaging during sampling.",
        "premium-custom-pu-character-figure": "See an actual PU character sample and squeeze video. Use the example to discuss original character shapes, painted detail and the hand feel you need.",
      }}
      lastReviewed="2026-12-10"
      serviceType="Custom stress ball and squeeze toy OEM manufacturing"
      productHeading="Custom logo, mascot and dental stress toy examples."
      productDescription="Compare relevant PU product directions for company gifts, brand merchandise and event giveaways. Each product page identifies the image reference, customization scope and order terms."
      capabilities={[
        { title: "Shape Development", text: "Adapt a logo, mascot, product shape or simple geometric form for practical sampling and production." },
        { title: "Squeeze Target", text: "Review the intended resistance, recovery and hand coverage with physical samples rather than vague softness terms." },
        { title: "Branding & Artwork", text: "Plan printed logos, character details, color systems and approved artwork placement around the final shape." },
        { title: "Program Packaging", text: "Coordinate individual bags, backing cards, retail boxes, display trays or event-ready presentation." },
        { title: "Assortment Planning", text: "Compare one hero design with colorways, mascot variants or mixed promotional assortments." },
        { title: "Market Review", text: "Discuss intended user, destination, age grade and product-specific documentation before production." },
      ]}
      process={[
        { title: "Share the Campaign Brief", text: "Provide artwork, intended use, target quantity, destination and packaging direction." },
        { title: "Confirm Feasibility", text: "Review shape, material route, print area, squeeze target and quotation tiers on one specification." },
        { title: "Approve the Sample", text: "Check dimensions, color, decoration, hand feel and packed presentation before bulk production." },
        { title: "Produce & Pack", text: "Use the approved reference for production checks, packing details and export coordination." },
      ]}
      buyerChecklist={[
        "Logo, mascot artwork or a clear shape reference",
        "Target dimensions and intended squeeze resistance",
        "Promotional, retail, gifting or desk-use scenario",
        "Total quantity and quantity per color or design",
        "Print, color, barcode and packaging requirements",
        "Destination market, age grade and requested launch timing",
      ]}
      relatedPages={[
        { title: "Custom Squishy Manufacturing", text: "Explore broader OEM squishy development from artwork through packaging and production control.", href: "/custom-squishy-toy-manufacturer" },
        { title: "MOQ & Cost Planning", text: "Compare realistic quantity tiers using one confirmed product and packaging specification.", href: "/resources/custom-squishy-toy-moq-cost-guide" },
        { title: "Supplier Evaluation Guide", text: "Use a practical checklist to compare sampling, production control and documentation readiness.", href: "/resources/how-to-choose-squishy-toy-manufacturer" },
        { title: "Request a Quote", text: "Send your artwork, quantity and destination for a feasibility review.", href: "/contact" },
      ]}
      faqs={[
        { question: "What is the difference between an embossed and debossed logo on a stress ball?", answer: "An embossed logo is raised above the surface; a debossed logo is recessed below it. Both differ from a surface print. Send the artwork, intended logo size and position, then approve the lettering and relief on a physical sample. The sports photos show design and artwork placement references." },
        { question: "Can you make a stress ball from our logo or mascot?", answer: "A logo, mascot or reference image can be reviewed for a practical shape, artwork and sampling path. Final feasibility depends on detail level, dimensions, material and intended use." },
        { question: "Can the firmness of a custom squeeze toy be specified?", answer: "The intended resistance and recovery can be reviewed during sampling. Approve a physical sample because terms such as soft, firm or slow-rise are not complete production specifications." },
        { question: "How many sports stress balls can I order with my company logo?", answer: "The minimum order for branded sports stress balls is 500 pieces. Send the quantity you need, the colours and your artwork for a quote." },
        { question: "How long do sampling and bulk production take?", answer: "For this sports-ball programme, allow about 15 days for a sample after artwork approval and about 25 days for production after sample approval. Delivery time depends on the destination and shipping method." },
        { question: "Can custom stress balls be supplied in retail packaging?", answer: "Yes. Individual bags, backing cards, boxes, display formats, labels and barcodes can be included in the project brief and sampled with the product." },
      ]}
    />
  );
}

