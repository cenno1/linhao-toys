import { buildProductInquiryMailto, buildWhatsAppUrl, INQUIRY_EMAIL } from "@/lib/product-utils";
import TrackedLink from "@/components/TrackedLink";

type ContactFloatProps = {
  quoteHref?: string;
  productName?: string;
  productUrl?: string;
  mobileOnly?: boolean;
  location?: string;
};

export default function ContactFloat({
  quoteHref = "/contact",
  productName,
  productUrl,
  mobileOnly = false,
  location = "floating_contact",
}: ContactFloatProps) {
  const emailHref = productName ? buildProductInquiryMailto(productName, productUrl) : `mailto:${INQUIRY_EMAIL}`;
  const whatsAppHref = productName
    ? buildWhatsAppUrl({ context: "product", productName, productUrl })
    : buildWhatsAppUrl();
  const className = [
    "contact-float",
    productName && "contact-float--contextual",
    mobileOnly && "contact-float--mobile-only",
  ].filter(Boolean).join(" ");

  return (
    <div className={className}>
      <TrackedLink href={emailHref} className="email" ariaLabel="Email LINHAO" method="email" location={location} productName={productName}>
        Email
      </TrackedLink>

      <TrackedLink href={quoteHref} className="quote" method="quote" location={location} productName={productName}>
        Get Quote
      </TrackedLink>

      <TrackedLink
        href={whatsAppHref}
        className="whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        ariaLabel="WhatsApp LINHAO"
        method="whatsapp"
        location={location}
        productName={productName}
      >
        WhatsApp
      </TrackedLink>
    </div>
  );
}
