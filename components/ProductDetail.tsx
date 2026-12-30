import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactFloat from "@/components/ContactFloat";
import ProductGallery from "@/components/ProductGallery";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import TrackedLink from "@/components/TrackedLink";
import WhatsAppButton from "@/components/WhatsAppButton";
import PriorityBuyerGuides from "@/components/PriorityBuyerGuides";
import PuCustomBuyingGuide from "@/components/PuCustomBuyingGuide";
import { souvenirPath } from "@/lib/souvenirs";
import type { Product } from "@/lib/products";
import { characterSlug, priorityDescriptions, prioritySlugs } from "@/lib/product-picks";
import { getRelatedProducts } from "@/lib/related-products";
import { absoluteUrl } from "@/lib/seo";
import {
  getCustomizationOptions,
  getProductCategoryLandingPath,
  getProductBuyerBrief,
  getProductFAQs,
  getProductGallery,
  getProductSpecifications,
  getProductUseCases,
} from "@/lib/product-utils";

const complianceDocs = [
  {
    href: "/certificates/en71-squeeze-toy-linhao.pdf",
    label: "EN71",
    detail: "Squeeze toy · EU safety standard",
  },
  {
    href: "/certificates/astm-f963-23-linhao.pdf",
    label: "ASTM F963-23",
    detail: "Glitter squishy · safety testing",
  },
  {
    href: "/certificates/cpc-linhao.pdf",
    label: "CPC",
    detail: "Children's Product Certificate",
  },
];

type ProductDetailProps = {
  product: Product;
};

export default function ProductDetail({ product }: ProductDetailProps) {
  const productUrl = absoluteUrl(`/products/${product.slug}`);
  const minimum = product.minimumOrderQuantity.toLocaleString("en-US");
  const featured = prioritySlugs.includes(product.slug) || product.madeToOrderConcept === true;
  const brief = industryBriefs[product.slug];
  const isTube = product.slug === "custom-tpr-tube-squishy";
  const isReadyStock = product.availability === "ready-stock";
  const detailsOnRequest = product.detailsOnRequest === true;
  const gallery = getProductGallery(product);
  const customization = getCustomizationOptions(product);
  const specifications = getProductSpecifications(product);
  const useCases = getProductUseCases(product);
  const buyerBrief = getProductBuyerBrief(product);
  const relatedProducts = getRelatedProducts(product);
  // The food case study already links to this sample in its buying guide.
  const showPaintSample = product.customMaterial === "PU" && !isReadyStock
    && product.slug !== characterSlug
    && product.slug !== "ultra-slow-rising-realistic-pu-food-squishy"
    && !relatedProducts.some(item => item.slug === characterSlug);
  const faqs = getProductFAQs(product);
  const categoryPath = getProductCategoryLandingPath(product.filterGroup, product.slug);

  return (
    <main>
      <Header quoteHref="#quote-form" productName={product.name} />
      <section className="bg-[#f4f7fb] py-4">
        <div className="shell">
          <nav className="text-sm font-bold text-slate-500">
            <Link href="/products" className="text-blue-600 hover:underline">
              Products
            </Link>
            <span className="mx-2">/</span>
            <span className="inline-block max-w-[70%] truncate align-bottom text-slate-700">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="bg-[#f4f7fb] pb-16 sm:pb-20">
        <div className="shell grid gap-y-5 lg:grid-cols-[1.05fr_.95fr] lg:items-start lg:gap-x-12">
          {featured ? (
            <FactoryOffer product={product} minimum={minimum} />
          ) : (
            <div className="min-w-0 lg:col-start-2 lg:row-start-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-black uppercase">
                <span className="tracking-[0.14em] text-blue-600">{product.category}</span>
                {product.tag && (
                  <span className="rounded-full bg-blue-50 px-3 py-1 tracking-[0.08em] text-blue-700">
                    {product.tag}
                  </span>
                )}
              </div>
              <h1 className="mt-2 text-2xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">
                {product.name}
              </h1>
              {isTube && (
                <p className="mt-2 text-sm leading-6 text-slate-700">Existing toothpaste tube mold · Custom colors, logo and packaging</p>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                <TrackedLink
                  href="#quote-form"
                  className="btn btn-primary min-h-12 text-center hover:brightness-95"
                  method="quote"
                  location="product_hero"
                  productName={product.name}
                >
                  {isReadyStock ? "Check Stock & Price" : "Get a Quote"}
                </TrackedLink>
                <p className="text-sm font-bold text-slate-700">
                  MOQ {minimum} pieces
                  {product.customMaterial && <span className="block font-normal">per shape and color</span>}
                </p>
              </div>
            </div>
          )}
          <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:row-span-2">
            <ProductGallery productName={product.name} items={gallery} videoSrc={product.video} />
          </div>

          <div className="min-w-0 lg:col-start-2">
            <p className="text-base leading-7 text-slate-600">{product.note}</p>
            {product.customMaterial && (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-blue-600">
                <Link
                  href={product.customMaterial === "PU" ? "/custom-pu-squishy-manufacturer" : "/tpr-squishy-toy-manufacturer"}
                  className="hover:underline"
                >
                  {product.customMaterial === "PU" ? "Custom PU squishy manufacturing" : "Custom TPR squeeze toy development"} →
                </Link>
                {product.customMaterial === "PU" && (
                  <Link href="/custom-pu-squishy-case-studies" className="hover:underline">
                    View real custom PU cases →
                  </Link>
                )}
              </div>
            )}

            {product.madeToOrderConcept ? (
              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <h2 className="text-lg font-black text-slate-950">From concept to sample</h2>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  This AI preview shows a possible design for a custom order. Send your artwork for a tooling review.
                  Approve the shape, squeeze feel and logo on a physical sample before bulk production.
                  We quote the mold, sample and freight separately.
                </p>
                <Link href={brief?.path ?? categoryPath + "#compare-options"} className="mt-3 inline-block text-sm font-bold text-blue-700! underline! underline-offset-4">
                  {brief?.label ?? (categoryPath === souvenirPath ? "Explore all ten souvenir and character concepts →" : "Compare logo printing and custom molding →")}
                </Link>
              </div>
            ) : product.customMaterial && (
              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <h2 className="text-lg font-black text-slate-950">Confirmed customization & order terms</h2>
                <p className="mt-3 text-sm leading-7 text-slate-700">{product.customMaterial === "PU" ? "Custom PU shapes include characters, food, animals and other designs. Hardness or softness, scent, colors, logos and packaging can be customized." : "TPR customization is limited to existing molds, including square and other available shapes. We support logo printing, colors, hand feel and custom packaging; new TPR shapes are not currently offered."}</p>
                <p className="mt-3 text-sm font-bold leading-7 text-slate-700">MOQ is {minimum} pieces per shape and color.</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">The workflow is customer artwork, 3D rendering, sampling and sample shipment for approval. Sampling takes 12–15 days; bulk production takes 25–30 days. Confirm the schedule for your order; sample delivery and freight transit are separate.</p>
              </div>
            )}
            {!featured && <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                  Minimum order (MOQ)
                </p>
                <p className="mt-2 text-3xl font-black text-slate-950">
                  {minimum} pieces
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {isReadyStock
                    ? "Live quantity, available colors and carton packing are confirmed with your inquiry."
                    : detailsOnRequest
                      ? "Include your preferred colors and packing details in your quote request."
                    : "Tell us the quantity you need for each design and color."}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                  {isReadyStock ? "Stock dispatch" : detailsOnRequest ? "Timing" : "Sampling"}
                </p>
                <p className="mt-2 text-3xl font-black text-slate-950">
                  {isReadyStock ? "Confirm first" : "Confirm"}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {isReadyStock
                    ? "Dispatch timing is confirmed after the live-stock check and destination freight review."
                    : detailsOnRequest
                      ? "Availability, sampling or dispatch timing is confirmed after the product and destination review."
                    : "Sample timing is confirmed for the material, design and sample scope. Bulk production and shipping are planned separately."}
                </p>
              </div>
            </div>}

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-black text-slate-950">
                {isReadyStock ? "Wholesale stock details" : detailsOnRequest ? "Product & packing details" : "Customization options"}
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {customization.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1 text-blue-600">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-black text-slate-950">Compliance & testing</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {detailsOnRequest
                  ? "Testing scope and available documentation must be confirmed for this exact item, age grade and destination market before any compliance claim is made."
                  : "Documentation available for documented squishy programs. Additional testing can be arranged by product, material and destination market."}
              </p>
              {!detailsOnRequest && (
                <>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {complianceDocs.map((doc) => (
                      <a
                        key={doc.href}
                        href={doc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-blue-50 px-3 py-2 text-xs font-black text-blue-700 transition hover:bg-blue-100"
                      >
                        {doc.label}
                      </a>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-3">
                    {complianceDocs.map((doc) => (
                      <li key={doc.label}>
                        <a
                          href={doc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-bold text-blue-600 hover:underline"
                        >
                          {doc.label}
                        </a>
                        <span className="mt-1 block text-xs text-slate-500">{doc.detail}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <WhatsAppButton context="product" productName={product.name} productUrl={productUrl} />
            {brief && !featured && (
              <a href="#industry-question" className="mt-4 block text-sm font-bold text-blue-700! underline! underline-offset-4">
                {brief.question}
              </a>
            )}
          </div>
        </div>
      </section>

      <IndustryBrief slug={product.slug} />
      <PuCustomBuyingGuide slug={product.slug} />

      <section className="bg-white py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
              Buyer specifications
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
              Product and sourcing details
            </h2>
            <dl className="mt-8 overflow-hidden rounded-3xl border border-slate-200">
              {specifications.map(({ label, value }) => (
                <div key={label} className="grid gap-2 border-b border-slate-200 px-6 py-4 last:border-b-0 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm font-black text-slate-950">{label}</dt>
                  <dd className="text-sm leading-6 text-slate-600">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 rounded-3xl border border-blue-100 bg-blue-50/60 p-6">
              <h3 className="text-lg font-black text-slate-950">
                {isReadyStock ? "Prepare these details for a stock quotation" : "Prepare these details for quotation"}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {isReadyStock
                  ? "A complete request helps us check live availability, carton packing and shipment options quickly."
                  : "A complete buyer brief helps us confirm feasibility, sampling scope and a more useful quotation."}
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {buyerBrief.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-700">
                    <span className="mt-0.5 font-black text-blue-600">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-[2rem] bg-slate-950 p-7 text-white sm:p-9">
            <span className="text-xs font-black uppercase tracking-[0.18em] text-blue-400">
              Suitable programs
            </span>
            <h2 className="mt-4 text-3xl font-black">Where this product can fit.</h2>
            <ul className="mt-7 space-y-4">
              {useCases.map((item) => (
                <li key={item} className="flex gap-3 text-slate-300">
                  <span className="text-blue-400">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {showPaintSample && (
              <p className="mt-5 text-sm leading-6 text-slate-300">
                Choosing a paint finish? See how fine details look when the foam is squeezed in our{" "}
                <Link href={`/products/${characterSlug}`} className="font-bold text-blue-300 underline underline-offset-4">
                  PU character sample video
                </Link>.
              </p>
            )}
            <Link href={categoryPath} className="mt-8 inline-flex text-sm font-black text-blue-400 hover:underline">
              Explore the related collection →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f7fb] py-16 sm:py-20">
        <div className="shell">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
            Related products
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
            {isReadyStock ? "Compare more ready-stock wholesale items." : "Compare more wholesale and OEM directions."}
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {relatedProducts.map((item) => (
              <article key={item.slug} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-[0.14em] text-blue-600">
                  {item.category}
                </span>
                <h3 className="mt-3 text-xl font-black text-slate-950">
                  <Link href={`/products/${item.slug}`} className="hover:text-blue-600">
                    {item.name}
                  </Link>
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{priorityDescriptions[item.slug] ?? item.note}</p>
                <Link href={`/products/${item.slug}`} className="mt-5 inline-flex text-sm font-black text-blue-600">
                  View product →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PriorityBuyerGuides />

      <section className="section section-soft">
        <div className="shell faq-grid">
          <div>
            {product.slug === "custom-food-grade-silicone-squishy" && <aside className="mb-8 rounded-2xl border border-slate-200 bg-slate-50 p-6"><h2 className="text-2xl font-bold">Prepare your silicone sample approval</h2><p className="mt-3">Compare surface tack, oil or color transfer, softness, delicate details and the final packaging. Review material documentation for the exact product and intended market.</p><Link href="/resources/silicone-squishy-sticky-oily-softness-quality-guide" className="mt-4 inline-block font-bold text-blue-700 underline">Read the silicone quality and packaging guide</Link><p className="mt-3"><Link href="/ai-sourcing-profile" className="font-bold text-blue-700 underline">Compare PU, silicone and TPR sourcing terms</Link></p></aside>}
<span className="eyebrow">Product FAQ</span>
            <h2>Answers for buyers sourcing this product.</h2>
          </div>
          <div>
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<span>+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="inquiry" className="bg-white py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
              Inquiry
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              {isReadyStock ? `Check stock and pricing for ${product.name}` : `Get a quote for ${product.name}`}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
              {isReadyStock
                ? "Share your quantity, destination and required receiving date. Our sales team will reply with live stock, packing and shipment details."
                : "Share your quantity, target market and packaging requirements. Our sales team will reply with pricing, sampling steps and production timeline."}
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-[#f8fafc] p-6 shadow-sm sm:p-8">
            <ProductInquiryForm
              productName={product.name}
              productUrl={productUrl}
              stockItem={isReadyStock}
              showArtwork={featured || !!brief}
              quoteOptions={brief?.options ?? (isTube ? [
                "Quote a single color with my logo.",
                "Show available glitter and insert options.",
                "Include the sample cost and shipping time.",
              ] : product.madeToOrderConcept ? [
                "Show my logo at the proposed print size.",
                "List tooling, sampling and freight separately.",
                "Compare an individual bag with a printed box.",
              ] : undefined)}
            />
          </div>
        </div>
      </section>

      <Footer />
      <ContactFloat quoteHref="#quote-form" productName={product.name} productUrl={productUrl} />
    </main>
  );
}

function FactoryOffer({ product, minimum }: ProductDetailProps & { minimum: string }) {
  const brief = industryBriefs[product.slug];
  const benefits = ["Custom Shape & Logo", "OEM / ODM Manufacturing", "Custom Retail Packaging", "Sample Development Available"];
  return (
    <div className="min-w-0 lg:col-start-2 lg:row-start-1">
      <p className="text-xs font-black uppercase tracking-wider text-blue-700">
        {product.madeToOrderConcept ? "AI concept · Made-to-order PU foam" : "Custom Squishy Toys — Factory Direct"}
      </p>
      <h1 className="mt-2 text-2xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">
        {product.name}
      </h1>
      <div className="mt-4 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <strong className="text-lg font-black text-blue-700">MOQ from {minimum} pieces</strong>
          <span className="text-sm text-slate-600">per shape and color</span>
        </p>
        <ul className="mt-3 grid gap-x-3 gap-y-1.5 text-sm font-semibold text-slate-700 sm:grid-cols-2">
          {benefits.map(benefit => (
            <li key={benefit} className="flex gap-2">
              <span aria-hidden="true" className="font-black text-blue-600">✓</span>{benefit}
            </li>
          ))}
        </ul>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <TrackedLink href="#quote-form" method="quote" location="featured_quote" productName={product.name}
            className="btn btn-primary min-h-12 text-center hover:brightness-95">Get a Free Quote</TrackedLink>
          <TrackedLink href="#design-link" method="quote" location="featured_design" productName={product.name}
            className="btn btn-outline min-h-12 text-center hover:bg-blue-50">Send Your Design</TrackedLink>
        </div>
        {brief && (
          <a href="#industry-question" className="mt-4 block text-sm font-bold text-blue-700! underline! underline-offset-4">
            {brief.question} ↓
          </a>
        )}
      </div>
    </div>
  );
}

type IndustryBriefData = {
  industry: string;
  question: string;
  design: string;
  sample: string;
  example: string;
  path: string;
  label: string;
  guide: string;
  guideLabel: string;
  options: string[];
} & ({ photo?: never } | {
  photo: string;
  anchor: string;
  alt: string;
  proof: string;
});

const industryBriefs: Partial<Record<string, IndustryBriefData>> = {
  "custom-animal-mascot-squishy": {
    industry: "Club shops and sponsor gifts",
    question: "Where should the crest go on an animal mascot?",
    design: "Compare the red panda’s shirt with the seated bull’s wider belly. A small shield can fit between the paws. A wordmark needs a wider print area. Share both logo versions if you have them.",
    sample: "Look at the packed mascot from the front and from above. Check whether the paws hide the logo or the box edge covers the ears.",
    example: "Please quote 1,000 red panda stress balls in one shirt color. Compare a printed crest with a simpler emblem and a sponsor card. Include a decorated sample.",
    path: "/products/custom-bull-mascot-stress-toy",
    label: "Compare the bull logo mockup",
    guide: "/resources/custom-mascot-stress-relievers-guide",
    guideLabel: "Prepare your mascot artwork",
    options: [
      "Check our full crest and a simplified emblem at actual size.",
      "Quote a sponsor card separately from the toy.",
      "Include a decorated sample and the mold cost.",
    ],
  },
  "custom-shaped-foam-squishy-stress-balls": {
    industry: "Custom shapes and product replicas",
    question: "Which part of your design needs a mold?",
    design: "Trace the product outline in a side view. The crescent under the unicorn changes the whole outline. The cactus face can be painted on the surface. Mark those two kinds of detail separately on your drawing.",
    sample: "Squeeze across the narrowest area and inspect the horn or side branches as the foam recovers. Compare the resting outline and any folds with the finish you approved.",
    example: "Please quote 1,000 PU replicas of our product in one color, 10 cm long. Compare a printed logo and a raised logo on the same side. List mold, sample and unit costs separately.",
    path: "/custom-stress-ball-manufacturer#compare-options",
    label: "Compare logo printing and custom molds",
    guide: "/resources/custom-squishy-toy-moq-cost-guide",
    guideLabel: "Estimate the first order cost",
    options: [
      "Check the outline against my product photos.",
      "Compare printing with a raised logo.",
      "Separate mold, sample, unit price and freight.",
    ],
  },
  "custom-pu-ice-skate-squishy": {
    industry: "Rink shops and skating competitions",
    question: "How will the skate sit in a gift box?",
    design: "Measure from the toe to the heel and from the base to the top of the cuff. Mark the side that faces the box window. Keep the club emblem clear of the laces and stitched border.",
    sample: "Check the base on a flat counter. Squeeze the boot, let it recover and inspect the join above the base. Put it back in the box to see whether the window hides the emblem.",
    example: "We need 1,000 individual PU ice skate squishies for a rink shop. Please quote one boot color, a club emblem on the outer side and a window box. Include the packed dimensions and sample schedule.",
    path: "/custom-souvenirs-character-merchandise",
    label: "Browse more souvenir designs",
    guide: "/resources/wholesale-squishy-toy-packaging-guide",
    guideLabel: "Compare retail packaging",
    options: [
      "Check my rink logo on the outer side of the boot.",
      "Quote individual gift boxes and confirm packed size.",
      "Check the arrival date for our skating event.",
    ],
  },
  "custom-crunchy-butter-squishy": {
    industry: "Wholesale sensory toys",
    question: "How do we compare the sound of two samples?",
    design: "Ask for two butter bars with the same outer shape and artwork. Change just one feature, such as the block design, so you can tell what affects the sound and resistance.",
    sample: "Listen to both bars in the same room and squeeze at the same speed. Check the label after handling and try the bar inside its retail packaging. Keep the approved sample as the production reference.",
    example: "Please quote 1,000 crunchy butter bars in one pastel color with our printed label. Send a squeeze video with sound and compare prices for bags and printed boxes.",
    path: "/tpr-squishy-toy-manufacturer",
    label: "Compare existing TPR molds",
    guide: "/resources/crunchy-butter-squishy-wholesale-sound-sample-guide",
    guideLabel: "Check a sound sample before ordering",
    options: [
      "Send a squeeze video with the original sound.",
      "Check our label on the existing butter bar mold.",
      "Compare individual bags with printed boxes.",
    ],
  },
  "custom-color-changing-pu-squishy": {
    industry: "Custom color effects",
    question: "Which finish will buyers see in your shop?",
    design: "For an indoor counter display, consider a hand-warming effect. For a souvenir that changes as visitors step outdoors, request a UV-sensitive coating. If the reveal happens in darkness, ask for a glow sample and plan how staff will show it.",
    sample: "Compare the two colors under the same viewing light. Check the logo at both stages, then squeeze the sample several times and inspect the folds for rubbing or cracks. Record the room temperature and the time it takes to change back.",
    example: "Please quote 1,000 mango squishies, 9 cm tall, with a green-to-yellow hand-warming effect. Keep the leaf and logo green. Include a printed card, sample cost and delivery to our warehouse.",
    path: "/custom-squishy-toy-manufacturer",
    label: "Explore custom PU shapes and sampling →",
    guide: "/resources/pu-vs-tpr-vs-silicone-squishy-material-guide",
    guideLabel: "Compare PU, TPR and silicone",
    options: [
      "Quote a heat-sensitive finish for hand warmth.",
      "Quote a UV color change in sunlight.",
      "Quote a glow-in-the-dark finish separately.",
      "Include a decorated sample and shipping cost.",
    ],
  },
  "house-squishy": {
    industry: "Real estate promotional gifts",
    question: "Which roof fits your real estate logo?",
    design: "Try the full agency name on the wide charcoal roof. On the compact teal house, the chimney leaves a smaller area for a short mark. If the cottage artwork is the main attraction, try the agent’s contact details on a separate card.",
    sample: "Ask for an actual-size print layout with the usable width marked. Stand a decorated sample behind a stack of listing sheets, then place it in the key handover box. Check that both ends of the name are visible and the lid clears the chimney.",
    example: "We need 1,000 identical houses with one brokerage logo. Please compare the wide and compact roofs as alternatives. We will pack 120 in closing kits and use the balance at open houses.",
    label: "Calculate gifts for viewings and closings",
    guideLabel: "Check both roof layouts and the gift box",
    options: [
      "Compare the wide roof and compact roof at the same quantity.",
      "Mark the printable roof area in millimeters.",
      "Show the logo on a printed sample from above and from the front."
    ],
    path: "/industries#property",
    guide: "/resources/custom-house-stress-balls-real-estate"
  },
  "custom-tooth-shaped-pu-stress-balls": {
    industry: "Dental practice promotions",
    question: "Can the same tooth stress ball work at every branch?",
    design: "A shared practice logo on a white molar lets offices transfer unused stock. Try the clinic address on a separate card. If each branch needs its own printed name, send the longest version first and ask for the minimum per print.",
    sample: "Place a wrapped sample in a reception tray. Check whether the wrapper seam covers the mark. Lift it by the base and see which letters disappear under your thumb. Request another position if the name is hard to read.",
    example: "Please quote 1,000 white molars with one practice logo. Show the mark on the broad side and the crown, and list any extra charges for packing by branch.",
    label: "Estimate how long your stock will last",
    guideLabel: "Review the clinic print and restocking checklist",
    options: [
      "Show my clinic name at actual print size.",
      "Compare a side print with a short mark on the crown.",
      "Price separate carton labels for each branch."
    ],
    path: "/industries#dental",
    guide: "/resources/custom-tooth-stress-balls-dental-clinics"
  },
  "custom-football-player-slow-rising-squishy": {
    industry: "Sports club merchandise",
    question: "How much space does the jersey number need?",
    design: "The football sits beside the first digit on this No. 17 concept. A wider number may need more space. Mark the jersey number and team crest on front and side views of your authorized design.",
    sample: "Hold the packed figure at the distance a shopper would see it. Check both digits against the jersey color, then squeeze the unboxed sample across the ball and forearm. Watch the join as the foam recovers.",
    example: "Our club needs 1,250 home giveaways and 750 away giveaways. Please compare two jersey colors at their respective minimums with one uniform and two printed sleeves.",
    label: "Estimate home and away quantities",
    guideLabel: "Check uniform colors, numbers and the grip",
    options: [
      "Quote home and away jersey colors separately.",
      "Compare one uniform with two printed sleeve designs.",
      "Show the jersey number and ball from the front and side."
    ],
    path: "/industries#sports",
    guide: "/resources/custom-football-player-squishies-sports-clubs"
  },
  "custom-bull-mascot-stress-toy": {
    industry: "Financial promotional gifts",
    question: "Where should a logo go on a custom bull stress ball?",
    design: "Set the mascot on a desk and look at it from the visitor’s side. On the seated blue bull, the belly gives a white wordmark room to stand out. This is an AI concept. Ask for a photo of your printed sample beside a ruler before approving the letter size.",
    sample: "For a QR code, compare two layouts. Try the code on a broad area of the toy away from seams, then on the flat side of the box. Scan the actual print before and after squeezing the toy. If the curve makes the code hard to read, keep the logo on the bull and move the code to the box.",
    example: "Please quote 1,000 branded stress relievers for a finance conference. Compare logo-only and QR options for delivery to [city] by [date].",
    path: "/custom-stress-ball-manufacturer",
    label: "Compare logo and custom shape options",
    guide: "/resources/custom-mascot-stress-relievers-guide",
    guideLabel: "Will my mascot need a new mold?",
    photo: "robot-mascot",
    anchor: "robot-mascot",
    alt: "White and green PU robot with a black face panel and short antenna",
    proof: "This physical robot sample shows how a projection joins a rounded body. Ask for the same side detail where your bull’s horns meet the head.",
    options: [
      "Compare a printed logo with a molded logo.",
      "Quote a QR code on the box separately.",
      "Show the proposed print area in millimeters."
    ]
  },
  "custom-jumbo-cookie-squishy-pillow": {
    industry: "Bakery promotional gifts",
    question: "How can a bakery turn its signature cookie into a pillow?",
    design: "Send top and side photos of the biscuit. Circle the edge, chips or icing your customers recognize first. For a giant cookie squishy, compare raised toppings with a flatter surface where someone might lean against it.",
    sample: "Choose two diameters that fit the display shelf and hold thickness and artwork constant. Ask for packed carton dimensions, gross weight and pieces per carton for each option. Divide the freight quote by the number of pieces to compare delivery cost per pillow.",
    example: "We need 1,000 pieces of custom snack brand merchandise. Please compare [size A] and [size B] and include carton dimensions and freight to [city].",
    path: "/slow-rising-squishy-wholesale",
    label: "Explore slow-rising retail designs",
    guide: "/resources/wholesale-squishy-toy-packaging-guide",
    guideLabel: "What packing details should I request?",
    photo: "strawberry",
    anchor: "strawberry",
    alt: "Red PU strawberry sample with recessed seed details and a green top",
    proof: "Look at the recessed seeds on this separate strawberry sample. For a cookie, mark which toppings need depth and which can use color alone. Confirm the pillow material and size separately.",
    options: [
      "Compare two cookie diameters at the same thickness.",
      "Include carton size, gross weight and pieces per carton.",
      "Quote freight separately for each size."
    ]
  },
  "premium-custom-pu-character-figure": {
    industry: "Creator merchandise and original IP",
    question: "How do you turn artwork into squishy toys?",
    design: "Send front and side views of an original character you own or have permission to use. Mark the details fans recognize in silhouette. A cap brim may need a thicker edge in foam, while small lettering can be painted.",
    sample: "For custom influencer merchandise, compare eye spacing and hair shape with the drawing at the same scale. Check paint boundaries after squeezing. For private label collectible toys, check that the box window frames the face when the figure sits inside.",
    example: "Please quote 1,000 PU figures of one original character, [height] tall. Include tooling, sampling and packaging costs for a [date] launch in [country].",
    path: "/custom-pu-squishy-case-studies",
    label: "Review PU sample details",
    guide: "/resources/custom-mascot-stress-relievers-guide",
    guideLabel: "Which character details should be molded?",
    photo: "character-with-box",
    anchor: "animal-character",
    alt: "A physical bear character in an orange shirt beside a box showing the same character",
    proof: "This separate bear sample shows the toy beside its printed box. Compare the face, clothing colors and proportions in both views when you approve your collectible.",
    options: [
      "Quote the mold and first sample separately.",
      "Include a painted sample and squeeze video.",
      "Compare an individual bag with a printed retail box."
    ]
  }
};

function IndustryBrief({ slug }: { slug: string }) {
  const brief = industryBriefs[slug];
  if (!brief) return null;
  return (
    <section aria-labelledby="industry-question" className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-12 lg:grid-cols-[3fr_2fr]">
      <div className="space-y-4 leading-7 text-slate-700">
        <p className="text-sm font-bold uppercase tracking-wide text-blue-700">{brief.industry}</p>
        <h2 id="industry-question" className="scroll-mt-28 text-2xl font-black text-slate-950">{brief.question}</h2>
        <p>{brief.design}</p>
        <h3 className="font-bold text-slate-950">What to check before approval</h3>
        <p>{brief.sample}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-blue-700">
          <Link href={brief.guide} className="underline! underline-offset-4">{brief.guideLabel}</Link>
          <Link href={brief.path} className="underline! underline-offset-4">{brief.label}</Link>
        </div>
      </div>
      <div className="space-y-5">
        {brief.photo && (
          <figure className="flex items-start gap-4">
            <Image src={"/images/cases/custom-pu/" + brief.photo + ".jpg"} alt={brief.alt} width={1200} height={1600}
              sizes="(min-width: 640px) 136px, 96px" className="w-24 shrink-0 rounded-xl sm:w-[136px]" />
            <figcaption className="min-w-0 text-sm leading-6 text-slate-700">
              <strong className="mb-1 block text-slate-950">Related physical sample</strong>
              {brief.proof}
              <Link href={"/custom-pu-squishy-case-studies#" + brief.anchor} className="mt-2 block font-bold text-blue-700! underline! underline-offset-4">See the case photo →</Link>
            </figcaption>
          </figure>
        )}
        <aside className="rounded-3xl bg-blue-50 p-6 text-slate-900">
          <h3 className="text-lg font-bold">Example request for a quote</h3>
          <p className="my-4 leading-7">{brief.example}</p>
          <TrackedLink href="#quote-form" method="quote" location="industry_brief" productName={slug}
            className="inline-block rounded-xl bg-blue-700 px-5 py-3 font-bold text-white!">Request a quote for this design</TrackedLink>
        </aside>
      </div>
    </section>
  );
}
