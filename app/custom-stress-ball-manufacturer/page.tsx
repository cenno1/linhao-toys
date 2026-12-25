import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import SeoLandingPage from "@/components/SeoLandingPage";
import TrackedLink from "@/components/TrackedLink";
import { standardPuBudget } from "@/lib/guides";

const title = "Custom Stress Relievers & Stress Balls with Company Logo";
const description = "Order custom stress balls with your logo or mascot from 1,000 pieces. Compare shapes, see a physical PU sample and check budget estimates before requesting a quote.";
const mascot = "/images/cases/custom-pu/robot-mascot.jpg";
const mascotAlt = "White PU robot mascot with a smiling black face panel, green accents and black boots";
const mascotGuide = "/resources/custom-mascot-stress-relievers-guide";
const textLink = "inline-block font-bold text-blue-700! underline! decoration-blue-300 underline-offset-4 hover:decoration-blue-700";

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
    "custom stress relievers",
    "personalized stress balls",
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
    images: [{ url: mascot, alt: mascotAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [mascot],
  },
};

function ProjectDetails() {
  return (
    <>
      <section className="bg-white py-14 sm:py-20" aria-labelledby="sports-logo-options">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-blue-700">Printed stress balls</p>
            <h2 id="sports-logo-options" className="mt-3 scroll-mt-28 text-3xl font-black tracking-tight sm:text-4xl">Where will your logo fit?</h2>
            <p className="mt-4 leading-7 text-slate-700">On an oval ball, a wide wordmark can run along the side. A compact crest can sit inside one panel on a round ball. Send the width of your logo so we can check the smallest letters against the curve and seams.</p>
            <p className="mt-3 leading-7 text-slate-700">For these sports shapes, allow about 15 days for sampling after artwork approval and about 25 days for production after sample approval. Plan freight separately.</p>
            <Link href="/resources/custom-squishy-toy-logo-printing-packaging-guide" className={textLink + " mt-5"}>Compare printed, raised and recessed logos</Link>
          </div>
          <div className="grid grid-cols-2 items-center gap-4">
            {sportsPhotos.map((photo, index) => (
              <Image key={photo.file} src={photoRoot + "/" + photo.file + ".webp"} alt={photo.alt}
                width={photo.width} height={photo.height} sizes={index === 0 ? "(min-width: 1024px) 42vw, 90vw" : "(min-width: 1024px) 21vw, 45vw"}
                className={index === 0 ? "col-span-2 h-48 w-full object-contain sm:h-56" : "h-32 w-full object-contain sm:h-40"} />
            ))}
          </div>
        </div>
      </section>

      <section id="budget" className="scroll-mt-24 bg-blue-950 py-14 text-white sm:py-16" aria-labelledby="budget-title">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-blue-200">Budget example · USD</p>
            <h2 id="budget-title" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">How much should I budget for 1,000 pieces?</h2>
            <p className="mt-4 leading-7 text-blue-100">Allow about $1,600 for the goods in this example. It covers one 10 cm standard slow-rising PU shape in one color, each in an OPP bag. Mold, sample and freight costs are extra.</p>
            <p className="mt-3 text-sm leading-6 text-blue-100">Estimates only. We quote sports balls, printed logos, custom mascots and oversized designs separately. Your final quote depends on the approved specifications.</p>
            <Link href="/resources/custom-squishy-toy-moq-cost-guide" className="mt-5 inline-block font-bold underline! underline-offset-4">See how tooling and samples affect the total</Link>
          </div>
          <table className="w-full overflow-hidden rounded-2xl bg-white text-right text-sm tabular-nums text-slate-900 sm:text-base">
            <caption className="sr-only">Estimated goods cost in US dollars for 10 cm standard PU toys in OPP bags</caption>
            <thead className="bg-blue-100">
              <tr>
                {["Pieces", "Per toy", "Goods total"].map((label) => <th key={label} scope="col" className="px-3 py-4 first:text-left sm:px-6">{label}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {standardPuBudget.map(([pieces, price, total]) => (
                <tr key={pieces}>
                  <th scope="row" className="px-3 py-5 text-left sm:px-6">{pieces}</th>
                  <td className="px-3 py-5 sm:px-6">{price}</td>
                  <td className="px-3 py-5 font-bold text-blue-700 sm:px-6">{total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="sample-check" className="scroll-mt-24 bg-slate-50 py-14 sm:py-20" aria-labelledby="sample-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-6 md:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-8">
          <figure>
            <video controls playsInline preload="none" width={720} height={1280} aria-label="Hand pressing and releasing an anonymized PU sample"
              poster="/images/cases/soft-foam-sampling/sample-poster.webp" className="mx-auto max-h-[26rem] w-auto rounded-2xl bg-slate-900">
              <source src="/videos/soft-foam-sampling-anonymized.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-3 text-center text-sm text-slate-600">Physical PU sample · 17 seconds · Silent, original speed</figcaption>
          </figure>
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-blue-700">From artwork to a physical sample</p>
            <h2 id="sample-heading" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">What should you check before production?</h2>
            <p className="mt-4 leading-7 text-slate-700">Watch where the thumb leaves a dent and how the curve returns after release. This anonymized project shows a sample review. For your own mascot, check the narrow details and the logo again after squeezing.</p>
            <Link href="/custom-pu-squishy-case-studies/soft-foam-sampling" className={textLink + " mt-4"}>Compare this sample with its 3D design</Link>
            <div className="mt-7 border-t border-slate-200 pt-6">
              <h3 className="text-xl font-bold">Starting with a character drawing?</h3>
              <p className="mt-2 leading-7 text-slate-700">Decide which features must change the outline and which can be painted. A horn, a smile and a sponsor name each need a different check.</p>
              <Link href={mascotGuide} className={textLink + " mt-3"}>How to turn a mascot into a custom stress reliever</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="logo-quote" className="scroll-mt-24 bg-white py-14 sm:py-20" aria-labelledby="quote-heading">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-8">
          <div id="buyer-brief" className="scroll-mt-28">
            <p className="text-xs font-black uppercase tracking-widest text-blue-700">Factory direct · MOQ 1,000 pieces</p>
            <h2 id="quote-heading" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Get a quote for your shape and logo</h2>
            <p className="mt-4 leading-7 text-slate-700">Tell us the quantity and destination. A sketch or reference link helps us check the shape and price the sample and mold separately.</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>For printed stress balls, include the logo width and preferred location.</li>
              <li>For mascots, send front and side views, height and preferred squeeze feel.</li>
              <li>For events, include quantities by color, packaging, postcode and required arrival date.</li>
            </ul>
          </div>
          <ProductInquiryForm productName="Custom stress balls with company logo or mascot" showArtwork />
        </div>
      </section>
    </>
  );
}

export default function Page() {
  return (
    <SeoLandingPage
      path="/custom-stress-ball-manufacturer"
      eyebrow="Custom stress ball manufacturer"
      title="Custom stress relievers with your logo or mascot"
      introduction="Put your company logo on a sports ball or turn original artwork into a custom-shaped PU stress ball. Compare shapes, check a sample and plan your first order."
      buyerNote="From 1,000 pieces · Custom shapes, logos and retail packaging"
      quoteHref="#logo-quote"
      quoteLabel="Get a free quote"
      browseLabel="Compare shapes"
      heroMedia={
        <figure className="mx-auto w-full max-w-md">
          <Link href="/custom-pu-squishy-case-studies#robot-mascot" className="group block overflow-hidden rounded-3xl bg-white">
            <Image src={mascot} alt={mascotAlt} width={1200} height={1600} preload sizes="(max-width: 480px) 92vw, 448px"
              className="aspect-square w-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
          </Link>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-blue-100">
            <span>Physical sample · PU robot mascot</span>
            <Link href="/custom-pu-squishy-case-studies#robot-mascot" className="font-bold underline! underline-offset-4">View case →</Link>
          </figcaption>
        </figure>
      }
      beforeProducts={
        <nav id="promotional-shape-heading" aria-label="Stress ball buying options" className="scroll-mt-24 border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-7 gap-y-4 px-5 py-5 text-sm font-bold text-blue-700 sm:px-6 lg:px-8">
            <a href="#sports-logo-options" className="hover:underline!">Sports logos</a>
            <a href="#budget" className="hover:underline!">Budget by quantity</a>
            <a href="#sample-check" className="hover:underline!">Watch a sample test</a>
            <Link href={mascotGuide} className="hover:underline!">Mascot design guide</Link>
            <TrackedLink href="#design-link" method="quote" location="stress_ball_send_artwork" className="hover:underline!">Send your design →</TrackedLink>
          </div>
        </nav>
      }
      productSlugs={["custom-bull-mascot-stress-toy", "premium-custom-pu-character-figure", "custom-tooth-shaped-pu-stress-balls", "custom-football-player-slow-rising-squishy"]}
      preserveProductOrder
      imageFit="contain"
      productEyebrow="Company gifts & promotional merchandise"
      productHeading="Which shape fits your campaign?"
      productDescription="Choose a mascot for brand recognition, a tooth for a dental giveaway or a player for a team event. Open a design to check what you can customize."
      cardTags={{
        "custom-bull-mascot-stress-toy": "AI concept",
        "premium-custom-pu-character-figure": "Physical sample",
        "custom-tooth-shaped-pu-stress-balls": "Dental gifts",
        "custom-football-player-slow-rising-squishy": "Team merchandise",
      }}
      cardDescriptions={{
        "custom-bull-mascot-stress-toy": "Check your logo against the curve of the belly. The blue bull is an AI branding concept.",
        "premium-custom-pu-character-figure": "Watch the squeeze video and compare the cap, expression and painted details with your own character brief.",
        "custom-tooth-shaped-pu-stress-balls": "Compare a simple molar with a smiling tooth. Check the practice name at its actual print size.",
        "custom-football-player-slow-rising-squishy": "Plan a player in your team colors. Mark the uniform number and the features that must stay visible.",
      }}
      lastReviewed="2026-12-25"
      serviceType="Custom stress ball and squeeze toy OEM manufacturing"
      serviceOutputs={["Printed sports stress balls", "Custom PU mascot stress relievers", "Physical samples", "Branded retail packaging"]}
      projectDetails={<ProjectDetails />}
      relatedPages={[
        { title: "Food-shaped merchandise", text: "Planning a bakery giveaway? Compare the scale and packaging of a jumbo cookie pillow with a hand-held toy.", href: "/products/custom-jumbo-cookie-squishy-pillow" },
        { title: "Sample approval checklist", text: "Record the shape, colors, squeeze feel and packed presentation you approve for production.", href: "/resources/custom-squishy-toy-sample-approval-checklist" },
        { title: "Custom squishy manufacturing", text: "Explore the process from artwork review to bulk production and packaging.", href: "/custom-squishy-toy-manufacturer" },
      ]}
      faqs={[
        { question: "Can you make a stress ball in the shape of our mascot?", answer: "Yes. Send a drawing you have permission to use, the target height and the quantity. We review the outline, projections and print area before quoting a sample and any new mold." },
        { question: "What is the difference between embossed and debossed logos?", answer: "An embossed logo stands above the surface. A debossed logo sits below it. Both change the molded shape. For a flat mark in your brand colors, ask about printing and check the smallest letters on a sample." },
        { question: "How many personalized stress balls can I order?", answer: "The minimum is 1,000 pieces. List the quantity for each design and color so we can confirm the split and quote the order." },
        { question: "How long do custom stress balls take?", answer: "Sports balls take about 15 days for a sample after artwork approval and about 25 days for production after sample approval. Freight is additional. Original mascot shapes need a separate tooling and sampling schedule." },
        { question: "Can I specify how firm a squeeze ball feels?", answer: "Yes. Share a reference or squeeze video, then compare the resistance in hand and the recovery after release on a physical sample." },
        { question: "Can you supply retail packaging?", answer: "Yes. Ask for individual bags, backing cards, boxes or display packaging. Include any barcode and labeling requirements so you can check the packed sample." },
      ]}
    />
  );
}
