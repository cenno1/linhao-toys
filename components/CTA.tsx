import { buildWhatsAppUrl } from "@/lib/product-utils";
import TrackedLink from "@/components/TrackedLink";

export default function CTA({ quoteHref = "/contact", productName, productUrl }: { quoteHref?: string; productName?: string; productUrl?: string }) {
  return (
    <section className="section">
      <div className="shell v5-cta">
        <div>
          <span>START YOUR NEXT COLLECTION</span>
          <h2>Need squishy toys, plush charms or emotional gifts?</h2>
          <p>
            Send your reference, target quantity, destination market and packaging
            idea. We will help organize the next development step.
          </p>
          <p className="mt-3 text-sm opacity-80">
            Include these four details for a more useful first quotation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <TrackedLink className="btn btn-white" href={quoteHref} method="quote" productName={productName} location="section_cta">
            Request a Quote
          </TrackedLink>
          <TrackedLink
            className="btn border border-white/40 text-white"
            href={productName ? buildWhatsAppUrl({ productName, productUrl, context: "product" }) : buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            method="whatsapp"
            productName={productName}
            location="section_cta"
          >
            Ask on WhatsApp
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
