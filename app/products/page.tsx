import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import ProductShowcase from "@/components/ProductShowcase";
import { priorityDescriptions, prioritySlugs, priorityTags } from "@/lib/product-picks";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import PriorityBuyerGuides from "@/components/PriorityBuyerGuides";

export const metadata: Metadata = {
  title: "New Squishy Toys, Plush Charms & Custom Gifts",
  description:
    "Explore new squishy toys, slow-rising PU foam designs, stretchy TPR animals and plush charms. Compare order quantities and request a wholesale or custom quote.",
  alternates: { canonical: "/products" },
};

export default function Products() {
  return (
    <main>
      <Header />
      <div className="shell pt-10 sm:pt-14">
        <span className="eyebrow">PRODUCT CATALOG</span>
        <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">Squishy toys, plush charms and custom gifts</h1>
        <nav aria-label="Catalog shortcuts" className="mt-5 flex flex-wrap gap-x-6 gap-y-3 pb-8 text-sm font-bold text-blue-700">
          <a className="hover:underline" href="#more-products">Browse by category ↓</a>
          <Link className="hover:underline" href="/custom-souvenirs-character-merchandise">Souvenirs &amp; character merchandise →</Link>
          <Link className="hover:underline" href="/custom-stress-ball-manufacturer#corporate-gifts">Corporate stress balls →</Link>
          <Link className="hover:underline" href="/resources/pu-vs-tpr-vs-silicone-squishy-material-guide">Compare materials →</Link>
          <Link className="hover:underline" href="/products/custom-food-squishy-fidget-toys">Fast food sets →</Link>
        </nav>
      </div>
      <ProductShowcase
        newSquishyCount={10}
        prioritySlugs={prioritySlugs}
        cardTags={priorityTags}
        cardDescriptions={priorityDescriptions}
        eyebrow="Wholesale & custom orders"
        heading="More designs by category"
        description="Orders start at 1,000 pieces. Open each design to check color options and how the minimum applies. Ask for a sample to confirm the finish and feel."
      />
      <PriorityBuyerGuides />
      <CTA />
      <Footer />
    </main>
  );
}
