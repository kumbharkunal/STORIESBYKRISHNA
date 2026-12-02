import { contact } from "@/content/site";

export type Inquiry = {
  name: string;
  phone: string;
  type: string;
  date?: string; // yyyy-mm-dd from <input type="date">
  venue?: string;
  message?: string;
};

export function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

/** "Hi Stories By Krishna! I'm <name>. Event: <type> on <date> at <venue>. <message>" */
export function buildInquiryText(i: Inquiry) {
  const when = i.date ? ` on ${formatDate(i.date)}` : "";
  const where = i.venue?.trim() ? ` at ${i.venue.trim()}` : "";
  const msg = i.message?.trim() ? ` ${i.message.trim()}` : "";
  return `Hi Stories By Krishna! I'm ${i.name.trim()}. Event: ${i.type}${when}${where}.${msg}`;
}

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Lenient Indian mobile check: optional +91/91/0, then 10 digits starting 6-9. */
export function isIndianMobile(raw: string) {
  const digits = raw.replace(/[\s\-().]/g, "");
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(digits);
}
