import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { BRAND, CURRENCY_RATES } from "./constants";
import { Product, CurrencyCode, BridalConsultationForm } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(
  priceINR: number,
  currencyCode: CurrencyCode = "INR"
): string {
  const currency = CURRENCY_RATES[currencyCode] || CURRENCY_RATES.INR;
  const converted = Math.round(priceINR * currency.rate);

  if (currencyCode === "INR") {
    return `₹${priceINR.toLocaleString("en-IN")}`;
  }

  return `${currency.symbol}${converted.toLocaleString("en-US")}`;
}

/**
 * Builds a direct WhatsApp click-to-chat URL with a pre-filled luxury concierge message
 */
export function getWhatsAppProductUrl(
  product: Product,
  customNote?: string
): string {
  const text = encodeURIComponent(
    `Hello Signature by Bharathi Atelier! ✨\n\nI am captivated by the *${product.name}* (SKU: ${product.sku}, Fabric: ${product.fabric}).\n\n` +
      `Price: ₹${product.priceINR.toLocaleString("en-IN")}\n` +
      `Product Link: https://signaturebybharathi.com/product/${product.id}\n` +
      (customNote ? `\nMy Customization Requirement:\n"${customNote}"\n` : "") +
      `\nPlease share details regarding custom sizing, artisan dispatch timeline, and global delivery. Thank you!`
  );

  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
}

export function getWhatsAppConsultationUrl(form: BridalConsultationForm): string {
  const text = encodeURIComponent(
    `🌟 *Bespoke Bridal Couture Appointment Request*\n\n` +
      `• *Bride Name:* ${form.fullName}\n` +
      `• *Phone:* ${form.phone}\n` +
      `• *Email:* ${form.email}\n` +
      `• *Wedding / Occasion Date:* ${form.weddingDate || "To be finalized"}\n` +
      `• *City / Country:* ${form.cityCountry}\n` +
      `• *Occasion:* ${form.occasion}\n` +
      `• *Preferred Fabric:* ${form.preferredFabric}\n` +
      `• *Color Palette:* ${form.preferredColor}\n` +
      `• *Budget Range:* ${form.budgetRange}\n` +
      `• *Session Type:* ${form.consultationType}\n\n` +
      `*Custom Vision / Notes:*\n${form.customNotes || "Looking for personalized styling recommendations"}\n\n` +
      `Kindly confirm our appointment schedule with Founders & Designers Sangeetha & Divya Bharathi. Thank you!`
  );

  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
}

export function getWhatsAppGeneralUrl(message?: string): string {
  const defaultMsg =
    "Hello Signature by Bharathi Atelier! ✨ I would love to connect with your designer team regarding your luxury saree collection and custom styling.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
}

export function getWhatsAppWishlistUrl(
  items: Product[],
  currencyCode: CurrencyCode = "INR"
): string {
  const itemsText = items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* (${item.fabric}) - ${formatPrice(item.priceINR, currencyCode)} [SKU: ${item.sku}]`
    )
    .join("\n");

  const text = encodeURIComponent(
    `Hello Signature by Bharathi Concierge! 🤍\n\nI have curated my bespoke wishlist from your website:\n\n${itemsText}\n\nCould you please guide me with fabric availability, custom blouse options, and order placement?`
  );

  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
}
