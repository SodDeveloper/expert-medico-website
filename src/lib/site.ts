export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://expertmedico.com").replace(/\/$/, "");
export const SITE_NAME = "Expert Medico";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const CONTACT_EMAIL = "contact@expertmedico.com";
export const INSTAGRAM_URL = "https://www.instagram.com/expertmedicosoftware/";
export const PARENT_COMPANY = "SOD Infotech";

/** Prefix a root-relative path (assets, links) with the GitHub Pages base path when previewing. */
export function withBase(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${p}`;
}

/** Absolute URL on the production domain (canonical, Open Graph, JSON-LD). */
export const abs = (path: string) => SITE_URL + (path.startsWith("/") ? path : `/${path}`);

/* ------------------------------------------------------------------ */
/* Leads: shared SOD lead endpoint (same as sodraqam.com / sodeduplus.com) */
/* ------------------------------------------------------------------ */

/**
 * Master switch. Forms only call the endpoint when NEXT_PUBLIC_LEADS_ENABLED is "true".
 * Anything else (the default) is preview mode: forms validate and show a success panel but send nothing.
 * Keep it off until the endpoint knows the "expertmedico" product (PLAN.md Section 10).
 */
export const LEADS_ENABLED = process.env.NEXT_PUBLIC_LEADS_ENABLED === "true";
export const LEAD_ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "https://erp.sodraqam.com/api/website-lead";

export const PRODUCT = "Expert Medico";
/** Product key the shared endpoint uses to pick the Expert Medico tag, source, team and demo login. */
export const PRODUCT_KEY = "expertmedico";
export const LEAD_TAG = "Expert Medico";
export const LEAD_SOURCE = "Website - expertmedico.com";

/* ------------------------------------------------------------------ */
/* LiteChat (the live chat widget on odoo.soderp.com)                  */
/* ------------------------------------------------------------------ */

/**
 * Live chat channel 2 = "Expert Medico" (teal) on odoo.soderp.com, live since 10 Dec 2026.
 * Changing this one number switches the widget loader and the full-page chat link.
 */
export const LITECHAT_CHANNEL_ID = 2;
export const LITECHAT_SERVER = "https://odoo.soderp.com";
export const LITECHAT_LOADER = `${LITECHAT_SERVER}/im_livechat/loader/${LITECHAT_CHANNEL_ID}`;
export const LITECHAT_EMBED = `${LITECHAT_SERVER}/im_livechat/assets_embed.js`;
/** Full-page version of the same chat, for "Chat with us" links. */
export const LITECHAT_PAGE = `${LITECHAT_SERVER}/im_livechat/support/${LITECHAT_CHANNEL_ID}`;

/* ------------------------------------------------------------------ */
/* Search Console (no analytics on this site)                          */
/* ------------------------------------------------------------------ */

/** TODO(seo): paste the Google Search Console HTML-tag token here or set NEXT_PUBLIC_GSC_VERIFICATION. Empty = no tag. */
export const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION || "";

/* ------------------------------------------------------------------ */
/* Countries shown on the site: India first, then Qatar and UAE.        */
/* Anas, 10 Dec 2026: product site, no street addresses anywhere.       */
/* ------------------------------------------------------------------ */

export const COUNTRIES = [
  { id: "india", name: "India", code: "IN" },
  { id: "qatar", name: "Qatar", code: "QA" },
  { id: "uae", name: "UAE", code: "AE" },
] as const;
export type CountryId = (typeof COUNTRIES)[number]["id"];
