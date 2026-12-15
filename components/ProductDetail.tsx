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
import type { Product } from "@/lib/products";
import { characterSlug, priorityDescriptions } from "@/lib/product-picks";
import { getRelatedProducts } from "@/lib/related-products";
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
      <Header />
      <section className="bg-[#f4f7fb] py-10 sm:py-14">
        <div className="shell">
          <nav className="text-sm font-bold text-slate-500">
            <Link href="/products" className="text-blue-600 hover:underline">
              Products
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-700">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="bg-[#f4f7fb] pb-16 sm:pb-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-start">
          <ProductGallery
            productName={product.name}
            items={gallery}
            videoSrc={product.video}
          />

          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.14em] text-blue-600">
              {product.category}
            </span>
            {product.tag && (
              <span className="ml-3 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.08em] text-blue-700">
                {product.tag}
              </span>
            )}
            <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] text-slate-950 sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-600">{product.note}</p>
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

            {product.customMaterial && (
              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <h2 className="text-lg font-black text-slate-950">Confirmed customization & order terms</h2>
                <p className="mt-3 text-sm leading-7 text-slate-700">{product.customMaterial === "PU" ? "Custom PU shapes include characters, food, animals and other designs. Hardness or softness, scent, colors, logos and packaging can be customized." : "TPR customization is limited to existing molds, including square and other available shapes. We support logo printing, colors, hand feel and custom packaging; new TPR shapes are not currently offered."}</p>
                <p className="mt-3 text-sm font-bold leading-7 text-slate-700">MOQ is 500 pieces per shape and 500 pieces per color.</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">The workflow is customer artwork, 3D rendering, sampling and sample shipment for approval. Sampling takes 12–15 days; bulk production takes 25–30 days. Confirm the schedule for your order; sample delivery and freight transit are separate.</p>
              </div>
            )}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                  {isReadyStock ? "Stock status" : detailsOnRequest ? "Order quantity" : "MOQ"}
                </p>
                <p className="mt-2 text-3xl font-black text-slate-950">
                  {isReadyStock ? "Check stock" : product.minimumOrderQuantity ? `${product.minimumOrderQuantity} pieces` : "Confirm"}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {isReadyStock
                    ? "Live quantity, available colors and carton packing are confirmed with your inquiry."
                    : detailsOnRequest
                      ? "Current order quantity and packing configuration are confirmed with the quotation."
                    : "MOQ is confirmed for this product's design, material, decoration and packaging. Include your target quantity in the inquiry."}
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
            </div>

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

            <TrackedLink
              href="#inquiry"
              className="mt-8 inline-flex rounded-full bg-blue-600 px-8 py-4 text-sm font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              method="quote"
              location="product_hero"
              productName={product.name}
            >
              Request price & samples →
            </TrackedLink>
            <WhatsAppButton context="product" productName={product.name} />
          </div>
        </div>
      </section>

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
            <ProductInquiryForm productName={product.name} stockItem={isReadyStock} />
          </div>
        </div>
      </section>

      <Footer />
      <ContactFloat />
    </main>
  );
}
