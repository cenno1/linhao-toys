import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import SeoLandingPage from "@/components/SeoLandingPage";
import TrackedLink from "@/components/TrackedLink";
import { standardPuBudget } from "@/lib/guides";
import { industryGuides } from "@/lib/industry-guides";
import { products } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";

const title = "Custom Stress Balls & Stress Toys with Your Logo";
const description = "Turn your mascot or product into a custom PU stress toy. Compare printed logos and new molds, review samples and request a quote from 1,000 per shape and color.";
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
    "bulk custom stress balls",
    "custom molded stress balls",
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

const pageHeading = "Custom stress balls in your shape";
const intro = "We make custom stress toys from your mascot artwork or product photos. Choose a shape for your logo or send us a sketch for a new PU foam mold.";
const concepts = [
  { slug: "custom-hard-hat-stress-ball", label: "Hard hat" },
  { slug: "custom-delivery-truck-stress-ball", label: "Delivery truck" },
  { slug: "custom-piggy-bank-stress-ball", label: "Piggy bank" },
];

const giftGroups = [
  {
    heading: "Vehicles and heavy equipment",
    items: [
      { slug: "custom-forklift-stress-ball", label: "Forklift", event: "Warehouse demos", detail: "Place the dealer name below the cab, clear of both wheel arches." },
      { slug: "custom-concrete-mixer-truck-stress-ball", label: "Concrete mixer", event: "Ready-mix suppliers", detail: "Compare a level logo with lettering that follows the angle of the drum." },
      { slug: "custom-excavator-stress-ball", label: "Excavator", event: "Dealer open houses", detail: "Fold the bucket in close to keep the dealer logo visible above the tracks." },
      { slug: "custom-fire-truck-stress-ball", label: "Fire truck", event: "Station anniversaries", detail: "Use the white stripe for the department name and the cab for the unit number." },
      { slug: "custom-tire-stress-ball", label: "Tire", event: "Auto service counters", detail: "Put the tire brand on one face and the local shop logo on the other." },
    ],
  },
  {
    heading: "Freight, travel and retail",
    items: [
      { slug: "custom-container-ship-stress-ball", label: "Container ship", event: "First sailings", detail: "Print the shipping line name on the hull and list the ports on a route card." },
      { slug: "custom-shipping-container-stress-ball", label: "Cargo container", event: "Freight expos", detail: "Leave a smooth strip between the ribs for a long shipping line name." },
      { slug: "custom-passenger-jet-stress-ball", label: "Passenger jet", event: "Route launches", detail: "Put your airline name below the windows and the route on a souvenir card." },
      { slug: "custom-coffee-cup-stress-ball", label: "Coffee cup", event: "Café openings", detail: "Check that the full café name fits on the front of the sleeve." },
      { slug: "custom-pill-bottle-stress-ball", label: "Pill bottle", event: "Pharmacy events", detail: "Use the white band for a store logo. The foam cap stays fixed." },
    ],
  },
];

function CorporateGifts() {
  return (
    <section id="corporate-gifts" aria-labelledby="gift-heading" className="scroll-mt-24 border-b border-slate-200 bg-white py-10 sm:py-14">
      <div className="shell">
        <p className="eyebrow">Corporate gifts · AI design concepts</p>
        <h2 id="gift-heading" className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Custom stress balls by industry</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-700">Choose a shape to see where your logo fits, what to send for a quote and what to check on your first PU foam sample.</p>
        {giftGroups.map(({ heading, items }) => (
          <div className="mt-8" key={heading}>
            <h3 className="text-xl font-extrabold text-slate-950">{heading}</h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {items.map(({ slug, label, event, detail }) => {
                const product = products.find(item => item.slug === slug);
                if (!product) return null;
                return (
                  <li key={slug}>
                    <Link href={`/products/${slug}`} className="group flex h-full items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 transition-colors hover:border-blue-400 focus-visible:outline-2 focus-visible:outline-blue-700 sm:flex-col sm:items-start sm:p-4">
                      <Image src={product.images.hero} alt={product.alt} width={480} height={480}
                        sizes="(min-width: 1024px) 195px, 28vw"
                        className="aspect-square w-[28vw] max-w-32 shrink-0 object-contain sm:mx-auto sm:w-full sm:max-w-48" />
                      <div>
                        <p className="text-xs font-bold text-slate-600">{event}</p>
                        <h4 className="mt-1 text-lg leading-tight font-extrabold text-blue-800 group-hover:underline">{label}&nbsp;<span aria-hidden="true">↗</span></h4>
                        <p className="mt-2 text-sm leading-5 text-slate-700">{detail}</p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-blue-50 px-5 py-4">
          <p className="max-w-2xl text-sm leading-6 text-slate-800">Have another shape in mind? Send a photo, logo, target size and quantity. Orders start at 1,000 pieces per shape and color.</p>
          <TrackedLink href="#design-link" method="quote" location="corporate_gifts_design" className="btn btn-outline">Send your design</TrackedLink>
        </div>
      </div>
    </section>
  );
}

function StressBallHero() {
  return (
    <section className="border-b border-blue-100 bg-linear-to-b from-white from-40% to-blue-50 text-center">
      <div className="mx-auto max-w-6xl px-4 pt-5 pb-9 sm:pb-12">
        <p className="text-xs font-bold tracking-wide text-slate-600">Made to order · AI design concepts</p>
        <div className="mx-auto mt-2 grid max-w-4xl grid-cols-3 items-end gap-2 sm:gap-8">
          {concepts.map(({ slug, label }) => {
            const item = products.find(product => product.slug === slug);
            if (!item) return null;
            return (
              <Link key={slug} href={`/products/${slug}`} className="group block rounded-xl pb-1 text-blue-900! hover:text-blue-700!">
                <Image src={item.images.hero} alt={item.alt} width={600} height={600}
                  sizes="(min-width: 768px) 220px, 30vw" preload
                  className="mx-auto aspect-square w-full max-w-56 object-contain mix-blend-multiply motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" />
                <span className="text-xs font-bold group-hover:underline sm:text-sm">{label} <span aria-hidden="true">↗</span></span>
              </Link>
            );
          })}
        </div>
        <h1 className="mt-6 text-4xl leading-[1.04] font-black tracking-[-0.045em] text-balance text-slate-950 sm:text-5xl lg:text-6xl">
          Custom stress balls <span className="text-blue-700">in your shape</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-pretty text-slate-700 sm:text-lg">{intro}</p>
        <p className="mt-4 text-sm font-bold text-blue-950 sm:text-base">Factory direct · From 1,000 pieces per shape and color</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <TrackedLink href="#quote-form" method="quote" location="/custom-stress-ball-manufacturer_hero" className="btn btn-primary">Get a free quote</TrackedLink>
          <TrackedLink href="#design-link" method="quote" location="stress_ball_send_artwork" className="btn btn-outline">Send your design</TrackedLink>
        </div>
      </div>
    </section>
  );
}

const choices = [
  ["Artwork", "Send your logo, its width and a photo of the shape you like.", "Send front and side views, target size and the details that define your design."],
  ["Tooling", "We check whether an existing mold fits your size and print area.", "A new outline or a raised detail may need new tooling. We quote it separately."],
  ["Sample", "Check the smallest letters and whether a seam cuts through the logo.", "Check the silhouette, squeeze feel and recovery of thin parts such as ears or wheels."],
  ["Schedule", "For the sports balls below, allow about 15 days after artwork approval for a sample and 25 days after sample approval for production.", "We confirm tooling, sample revisions and production timing once we review your design."],
];

function CompareOptions() {
  return (
    <section id="compare-options" aria-labelledby="options-heading" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <div className="shell">
        <p className="eyebrow">Custom stress ball manufacturer</p>
        <h2 id="options-heading" className="mt-3 max-w-4xl text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Print a logo or mold a new shape?</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-700">If a team crest is enough, start with a football. If fans should recognize the player by the pose alone, start with a custom mold.</p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full table-fixed text-left text-sm leading-relaxed text-slate-700 sm:text-base">
            <caption className="sr-only">Printing an existing stress ball versus commissioning a new PU mold</caption>
            <thead className="bg-blue-950 text-white">
              <tr>
                <th scope="col" className="w-1/5 px-2 py-4 text-xs sm:px-6 sm:text-base">Check</th>
                <th scope="col" className="p-3 sm:px-6 sm:py-4">Logo on an existing shape</th>
                <th scope="col" className="p-3 sm:px-6 sm:py-4">Custom-molded replica</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {choices.map(([label, printed, molded]) => (
                <tr key={label} className="align-top">
                  <th scope="row" className="px-2 py-4 text-xs font-bold wrap-anywhere text-slate-900 sm:px-6 sm:text-base">{label}</th>
                  <td className="p-3 sm:px-6 sm:py-4">{printed}</td>
                  <td className="bg-blue-50/60 p-3 sm:px-6 sm:py-4">{molded}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-3xl text-sm leading-6 text-slate-700">Plan 1,000 pieces per shape and color. Allow separate time for approvals and freight. Include your delivery postcode and event date when you request a quote.</p>
          <TrackedLink href="#logo-quote" method="quote" location="stress_ball_compare" className={textLink}>Request an itemized quote →</TrackedLink>
        </div>
      </div>
    </section>
  );
}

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
            <div className="mt-6 flex items-center gap-4">
              <Link href="/custom-pu-squishy-case-studies#robot-mascot" className="shrink-0">
                <Image src={mascot} alt={mascotAlt} width={1200} height={1600} sizes="112px" className="h-36 w-28 rounded-xl object-cover" />
              </Link>
              <div>
                <p className="text-sm font-bold text-slate-900">Physical PU sample</p>
                <Link href="/custom-pu-squishy-case-studies#robot-mascot" className={textLink + " mt-1"}>Inspect the robot mascot’s painted details</Link>
              </div>
            </div>
            <div className="mt-7 border-t border-slate-200 pt-6">
              <h3 className="text-xl font-bold">Starting with a character drawing?</h3>
              <p className="mt-2 leading-7 text-slate-700">Decide which features must change the outline and which can be painted. A horn, a smile and a sponsor name each need a different check.</p>
              <Link href={mascotGuide} className={textLink + " mt-3"}>How to turn a mascot into a custom stress reliever</Link>
              <Link href="/products/premium-custom-pu-character-figure" className={textLink + " mt-3 block!"}>Watch a PU character squeeze test</Link>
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
          <ProductInquiryForm
            productName="Custom stress balls with company logo or mascot"
            formName="stress_ball_factory"
            productUrl={absoluteUrl("/custom-stress-ball-manufacturer")}
            showArtwork
            quoteOptions={[
              "Quote my logo on an existing shape.",
              "Quote a new mold for my mascot or product replica.",
              "List tooling, sample, packing and freight costs separately.",
            ]}
          />
        </div>
      </section>
    </>
  );
}

export default function Page() {
  return (
    <SeoLandingPage
      path="/custom-stress-ball-manufacturer"
      title={pageHeading}
      introduction={intro}
      quoteHref="#quote-form"
      buyingInfo={{ topic: "Custom stress balls and branded PU stress toys", minimum: "From 1,000 pieces per shape and color" }}
      hero={<StressBallHero />}
      heroProductSlugs={[...concepts, ...giftGroups.flatMap(group => group.items)].map(({ slug }) => slug)}
      beforeProducts={
        <>
          <nav id="promotional-shape-heading" aria-label="Stress ball buying options" className="scroll-mt-24 border-b border-slate-200 bg-white">
            <div className="shell flex flex-wrap justify-center gap-x-6 gap-y-3 py-4 text-sm font-bold text-blue-800">
              <a href="#stress-designs" className="hover:underline!">Mascots and shapes</a>
              <a href="#corporate-gifts" className="hover:underline!">Corporate gifts</a>
              <a href="#compare-options" className="hover:underline!">Print vs. mold</a>
              <a href="#products" className="hover:underline!">Industry examples</a>
              <a href="#sports-logo-options" className="hover:underline!">Logo placement</a>
              <a href="#budget" className="hover:underline!">Pricing</a>
              <a href="#sample-check" className="hover:underline!">Physical samples</a>
              <a href="#buyer-faq" className="hover:underline!">FAQ</a>
            </div>
          </nav>
          <section className="bg-slate-50 py-8 sm:py-10" aria-labelledby="stress-designs">
            <div className="shell">
              <h2 id="stress-designs" className="scroll-mt-28 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Which shape will people recognize?</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {[
                  { slug: "custom-animal-mascot-squishy", title: "Custom animal stress balls", caption: "Red panda · AI concept", text: "The ears and tail define the mascot. Check the crest size between the paws before you approve the shirt." },
                  { slug: "custom-shaped-foam-squishy-stress-balls", title: "Custom shaped stress balls", caption: "Unicorn · Shape reference", text: "Send a side view of your product or character. Mark which details should stand out from the foam and which can be printed." },
                  { slug: "house-squishy", title: "House stress balls", caption: "Roof logo · Mockup", text: "Compare roof widths for your agency name. Ask for a top view and a front view before ordering closing gifts." },
                ].map(({ slug, title, caption, text }) => {
                  const item = products.find(product => product.slug === slug);
                  if (!item) return null;
                  return (
                    <Link key={slug} href={`/products/${slug}`} className="group rounded-2xl border border-slate-200 bg-white p-4 hover:border-blue-400 sm:p-5">
                      <div className="flex items-center gap-3">
                        <Image src={item.images.hero} alt={item.alt} width={168} height={168} className="size-20 shrink-0 rounded-xl object-contain" />
                        <div>
                          <h3 className="text-lg font-black leading-tight text-blue-800 group-hover:underline">{title} →</h3>
                          <p className="mt-2 text-xs text-slate-600">{caption}</p>
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-700">{text}</p>
                    </Link>
                  );
                })}
              </div>
              <p className="mt-5 text-sm leading-6">Prefer a seated animal with a wider print area? <Link className={textLink} href="/products/custom-bull-mascot-stress-toy">Compare the bull mascot logo mockup →</Link></p>
            </div>
          </section>
          <CorporateGifts />
          <CompareOptions />
        </>
      }
      productSlugs={["custom-bull-mascot-stress-toy", "house-squishy", "custom-tooth-shaped-pu-stress-balls", "custom-football-player-slow-rising-squishy"]}
      preserveProductOrder
      imageFit="contain"
      productEyebrow="Promotional stress balls by industry"
      productHeading="Which shape fits your campaign?"
      productDescription="Open a product for a custom quote or use its buying guide to plan the artwork, order split and delivery."
      cardTags={{
        "custom-bull-mascot-stress-toy": "Finance · AI concept",
        "house-squishy": "Real estate · Mockup",
        "custom-tooth-shaped-pu-stress-balls": "Dental clinics",
        "custom-football-player-slow-rising-squishy": "Sports · AI concept",
      }}
      cardDescriptions={{
        "custom-bull-mascot-stress-toy": "Keep the same bull for both events and change the sponsor card. Check the print minimum for each card.",
        "house-squishy": "Try the brokerage name on a wide roof. Check which side faces up when the buyer opens the box.",
        "custom-tooth-shaped-pu-stress-balls": "Check the clinic name on a curved molar. Plan one shared print for several branches.",
        "custom-football-player-slow-rising-squishy": "Check the jersey number beside the ball and plan quantities for home and away colors.",
      }}
      cardGuides={{
        "custom-bull-mascot-stress-toy": { href: `/resources/${industryGuides.finance.slug}`, label: "Plan two financial events" },
        "house-squishy": { href: `/resources/${industryGuides.property.slug}`, label: "Plan a real estate closing gift" },
        "custom-tooth-shaped-pu-stress-balls": { href: `/resources/${industryGuides.dental.slug}`, label: "Split a dental giveaway across clinics" },
        "custom-football-player-slow-rising-squishy": { href: `/resources/${industryGuides.sports.slug}`, label: "Plan a club’s jersey colors" },
      }}
      lastReviewed="2026-12-30"
      serviceType="Custom stress ball and squeeze toy OEM manufacturing"
      serviceOutputs={["Printed sports stress balls", "Custom PU mascot stress relievers", "Physical samples", "Branded retail packaging"]}
      projectDetails={<ProjectDetails />}
      relatedPages={[
        { title: "Food-shaped merchandise", text: "Planning a bakery giveaway? Compare the scale and packaging of a jumbo cookie pillow with a hand-held toy.", href: "/products/custom-jumbo-cookie-squishy-pillow" },
        { title: "Sample approval checklist", text: "Record the shape, colors, squeeze feel and packed presentation you approve for production.", href: "/resources/custom-squishy-toy-sample-approval-checklist" },
        { title: "Custom squishy manufacturing", text: "Explore the process from artwork review to bulk production and packaging.", href: "/custom-squishy-toy-manufacturer" },
      ]}
      faqs={[
        { question: "What do I need for a bulk quote on custom stress toys?", answer: "Send a photo or drawing, the finished size, your logo and the order quantity per shape and color. Give us a delivery postcode and event date. Ask for the unit price, mold, decorated sample, packing and freight on separate lines." },
        { question: "Can two sponsors use the same animal mascot?", answer: "Yes. For one animal in one color, ask us to compare a shared chest print with different sponsor cards. For different prints on the foam, send the quantity per logo so we can check setup costs and minimums for each version." },
        { question: "Can you make a stress ball in the shape of our mascot or product?", answer: "LINHAO Toys makes custom-molded PU foam stress balls from your authorized drawings or product photos. Send front and side views, the target size and your logo. We review the shape and quote any new mold and sample separately." },
        { question: "What is the difference between embossed and debossed logos?", answer: "An embossed logo stands above the surface. A debossed logo sits below it. Both change the molded shape. For a flat mark in your brand colors, ask about printing and check the smallest letters on a sample." },
        { question: "How many personalized stress balls can I order?", answer: "LINHAO Toys starts at 1,000 pieces per shape and color. For example, 500 hats and 500 trucks are two different shapes. Each needs its own 1,000-piece run." },
        { question: "How long do custom stress balls take?", answer: "Sports balls take about 15 days for a sample after artwork approval and about 25 days for production after sample approval. Freight is additional. Original mascot shapes need a separate tooling and sampling schedule." },
        { question: "Can I specify how firm a squeeze ball feels?", answer: "Yes. Share a reference or squeeze video, then compare the resistance in hand and the recovery after release on a physical sample." },
        { question: "How can I compare bulk custom stress ball quotes?", answer: "Use the same size, shape, color count, print locations, quantity and packing for both quotes. Ask for the unit cost, tooling, sample and delivery to the same postcode as separate amounts." },
        { question: "Can I see a sample before bulk production?", answer: "Ask for a physical sample and agree on the sampling cost before work begins. Check the logo at actual size, squeeze the printed area and compare the recovery with your approved reference before signing off on production." },
        { question: "Can you supply retail packaging?", answer: "Yes. Ask for individual bags, backing cards, boxes or display packaging. Include any barcode and labeling requirements so you can check the packed sample." },
      ]}
    />
  );
}
