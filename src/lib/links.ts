import { site } from "@/config/site";

export const telHref = `tel:${site.phone.replace(/\s+/g, "")}`;

export function waHref(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
