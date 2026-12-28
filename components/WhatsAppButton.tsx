import { buildWhatsAppUrl } from "@/lib/product-utils";
import TrackedLink from "@/components/TrackedLink";

type WhatsAppButtonProps = {
  productName?: string;
  productUrl?: string;
  context?: "hero" | "product" | "general";
  className?: string;
};

const labels = {
  hero: "→ WhatsApp for factory pricing",
  product: "→ Quote this product on WhatsApp",
  general: "WhatsApp",
} as const;

export default function WhatsAppButton({
  productName,
  productUrl,
  context = "general",
  className = "",
}: WhatsAppButtonProps) {
  return (
    <TrackedLink
      href={buildWhatsAppUrl({ productName, productUrl, context })}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-whatsapp ${context === "hero" ? "btn-whatsapp-hero btn-lg" : ""} ${context === "product" ? "btn-whatsapp-product" : ""} ${className}`.trim()}
      method="whatsapp"
      location={`whatsapp_${context}`}
      productName={productName}
    >
      {labels[context]}
    </TrackedLink>
  );
}
