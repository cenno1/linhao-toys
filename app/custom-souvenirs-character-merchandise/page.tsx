import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import TrackedLink from "@/components/TrackedLink";
import { souvenirPath, souvenirProducts } from "@/lib/souvenirs";
import { absoluteUrl } from "@/lib/seo";
import { MINIMUM_ORDER_QUANTITY } from "@/lib/order-minimum";

const collection = "Custom Souvenirs & Character Merchandise";
const title = "Custom Souvenir Squishies & Character Merchandise";
const description = "Turn your artwork into PU foam souvenirs for museum shops, tourist attractions and character brands. Explore ten AI design concepts and request a custom quote.";
const artwork = "/images/products/custom-original-character-squishy/artwork.webp";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: souvenirPath },
  openGraph: {
    title, description, url: souvenirPath, type: "website",
    images: [{ url: artwork, alt: "AI illustration of a sprout courier drawing and the matching foam figure concept" }],
  },
};

const designs: Record<string, [string, string]> = {
  "custom-original-character-squishy": ["Original characters", "From a drawing to a figure"],
  "custom-animal-mascot-squishy": ["Animal mascots", "Team colors and crests"],
  "custom-museum-vase-stress-toy": ["Ceramic-inspired vases", "Patterns on curved foam"],
  "custom-museum-statue-squishy": ["Sculpture souvenirs", "Relief and surface finish"],
  "custom-landmark-stress-ball": ["City landmarks", "Proportions and shelf space"],
  "custom-tourist-bus-stress-ball": ["Sightseeing buses", "Route graphics and map inserts"],
  "custom-bakery-souvenir-squishy": ["Local bakery gifts", "Signature shapes and gift boxes"],
  "custom-aquarium-souvenir-squishy": ["Aquarium animals", "Species markings and displays"],
  "custom-dinosaur-fossil-stress-toy": ["Dinosaur fossils", "Sculpted bones and exhibit cards"],
  "custom-character-squishy-blind-box": ["Character blind boxes", "Series mix and opaque boxes"],
};

const collectionData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: absoluteUrl(souvenirPath), name: collection, description,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: souvenirProducts.map((product, i) => ({
      "@type": "ListItem", position: i + 1, name: product.name,
      url: absoluteUrl(`/products/${product.slug}`),
      image: absoluteUrl(product.images.hero),
    })),
  },
};

export default function Souvenirs() {
  return (
    <main>
      <Header quoteHref="#quote-form" productName={collection} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionData) }} />
      <section className="bg-[#f0f5fc]">
        <div className="shell grid items-center gap-8 py-10 md:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-16">
          <div>
            <p className="text-xs font-black uppercase tracking-[.14em] text-blue-700">{collection}</p>
            <h1 className="mt-4 text-4xl font-black leading-[1.04] tracking-tight text-slate-950 lg:text-6xl">
              Turn Your Artwork into <span className="text-blue-700">Custom Squishy Toys</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-700 sm:text-lg">
              Give visitors a landmark they can hold or fans a soft version of a favorite character.
              Start with a drawing or photo. Choose the shape, colors, squeeze feel and packaging for your shop.
            </p>
            <p className="mt-4 font-bold text-slate-900">PU foam · MOQ {MINIMUM_ORDER_QUANTITY.toLocaleString("en-US")} pieces per shape and color</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <TrackedLink href="#quote-form" method="quote" location="souvenir_hero" productName={collection} className="btn btn-primary">
                Send Your Design for a Quote
              </TrackedLink>
              <a href="#compare-options" className="text-sm font-bold text-blue-700! underline! underline-offset-4">Explore 10 concepts ↓</a>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-md">
            <Image src={artwork} alt="AI concept showing a courier with a sprout hood as a drawing and a matching foam figure" width={506} height={506} priority unoptimized className="w-full rounded-3xl" />
            <figcaption className="mt-3 text-sm leading-5 text-slate-600">AI concept · The sprout and yellow bag carry over from the drawing to the foam design.</figcaption>
          </figure>
        </div>
      </section>
      <section id="compare-options" className="shell scroll-mt-20 py-12 lg:py-16">
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl">What would your customers take home?</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Open a design to see the illustration, simulated squeeze, collection, packaging and shop display.
          All images here are AI concepts. Confirm the finished shape and recovery on a physical sample.
        </p>
        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {souvenirProducts.map(({ slug, images, alt }) => (
            <Link key={slug} href={`/products/${slug}`} className="group min-w-0">
              <Image src={images.hero} alt={alt} width={506} height={506} unoptimized className="aspect-square w-full rounded-2xl border border-slate-200 p-2 transition group-hover:border-blue-600" />
              <h3 className="mt-3 text-base font-extrabold leading-tight text-slate-950 group-hover:text-blue-700">{designs[slug][0]} <span className="text-blue-700">→</span></h3>
              <p className="mt-1 text-sm leading-5 text-slate-600">{designs[slug][1]}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-slate-50 py-12">
        <div className="shell grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="grid grid-cols-2 gap-3">
            <Image src="/images/products/custom-museum-vase-stress-toy/packaging.webp" alt="AI mockup of a floral vase squishy and matching printed box" width={506} height={506} unoptimized className="w-full rounded-2xl" />
            <Image src="/images/products/custom-museum-vase-stress-toy/shop.webp" alt="AI illustration of three blue and white vase designs in a museum shop" width={506} height={506} unoptimized className="w-full rounded-2xl" />
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">One souvenir or a whole collection?</h2>
            <p className="mt-4 leading-7 text-slate-700">The three vase shapes shown here would start at 3,000 pieces in total, with one color scheme per shape. For a 1,000-piece launch, choose one vase and ask about different exhibit cards for each location.</p>
            <p className="mt-3 leading-7 text-slate-700">We’ll confirm packaging minimums and quote tooling, sampling and freight separately. Use the sample to check the pattern around the sides and the fit inside the box.</p>
            <Link className="mt-4 inline-block font-bold text-blue-700! underline! underline-offset-4" href="/custom-pu-squishy-case-studies">See physical PU sample projects →</Link>
          </div>
        </div>
      </section>
      <section className="shell grid items-start gap-8 py-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Get a quote for your design</h2>
          <p className="mt-4 leading-7 text-slate-700">Share artwork you have permission to use. Include the target size, quantity for each version, destination and launch date. For an unreleased collection, start with a description and leave the artwork link blank.</p>
        </div>
        <ProductInquiryForm productName={collection} productUrl={absoluteUrl(souvenirPath)} showArtwork />
      </section>
      <Footer />
    </main>
  );
}