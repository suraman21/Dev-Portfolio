import type { SiteSettings } from "@/types/cms";

/**
 * Normalizes a WhatsApp phone number or URL into a direct chat link (`https://wa.me/...`).
 */
export function buildWhatsAppUrl(raw?: string): string | null {
  const val = raw?.trim();
  if (!val) return null;
  if (/^https?:\/\//i.test(val)) return val;
  const digits = val.replace(/[^\d]/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}`;
}

/**
 * Normalizes a Telegram username (`@user`, `user`) or URL into a direct `https://t.me/...` link.
 */
export function buildTelegramUrl(raw?: string): string | null {
  const val = raw?.trim();
  if (!val) return null;
  if (/^https?:\/\//i.test(val)) return val;
  const cleanHandle = val.replace(/^@+/, "").replace(/^t\.me\//i, "").trim();
  if (!cleanHandle) return null;
  return `https://t.me/${cleanHandle}`;
}

/**
 * Normalizes an Upwork profile link. Accepts a full `https://www.upwork.com/...`
 * URL, or a bare profile path/handle which is prefixed with the Upwork domain.
 */
export function buildUpworkUrl(raw?: string): string | null {
  const val = raw?.trim();
  if (!val) return null;
  if (/^https?:\/\//i.test(val)) return val;
  const cleanPath = val
    .replace(/^\/+/, "")
    .replace(/^(www\.)?upwork\.com\//i, "")
    .trim();
  if (!cleanPath) return null;
  return `https://www.upwork.com/${cleanPath}`;
}

/**
 * Resolves enabled social & messaging channels strictly honoring Admin Panel On/Off toggles.
 */
export function resolveActiveSocials(site: SiteSettings) {
  const githubUrl = site.showGithub !== false && site.github?.trim() ? site.github.trim() : null;
  const linkedinUrl =
    site.showLinkedin !== false && site.linkedin?.trim() ? site.linkedin.trim() : null;
  const whatsappUrl =
    site.showWhatsapp !== false ? buildWhatsAppUrl(site.whatsapp) : null;
  const telegramUrl =
    site.showTelegram !== false ? buildTelegramUrl(site.telegram) : null;
  const upworkUrl = site.showUpwork !== false ? buildUpworkUrl(site.upwork) : null;

  return {
    githubUrl,
    linkedinUrl,
    whatsappUrl,
    telegramUrl,
    upworkUrl,
  };
}
