import { LEAD_ENDPOINT, LEADS_ENABLED } from "@/lib/site";

export const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/;
export const PHONE_RE = /^\+?[0-9][0-9 ()\-]{6,19}$/;
export const isPreviewMode = () => !LEADS_ENABLED;

export type DemoCreds = { url: string; username: string; password: string };

export async function postLead(body: Record<string, unknown>): Promise<unknown> {
  const res = await fetch(LEAD_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(String(res.status));
  try {
    return await res.json();
  } catch {
    return null;
  }
}

function toCreds(v: unknown): DemoCreds | null {
  if (!v || typeof v !== "object") return null;
  const r = v as Record<string, unknown>;
  if (typeof r.username !== "string" || typeof r.password !== "string") return null;
  return { url: typeof r.url === "string" ? r.url : "", username: r.username, password: r.password };
}

/** The endpoint returns the demo login from its server config only (never from this bundle).
 * Accepts the Raqam shape { demo: {...} } and the EduPlus shape { demos: { full: {...} } }. */
export function readDemo(data: unknown): DemoCreds | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  const direct = toCreds(d.demo);
  if (direct) return direct;
  if (d.demos && typeof d.demos === "object") {
    for (const v of Object.values(d.demos as Record<string, unknown>)) {
      const c = toCreds(v);
      if (c) return c;
    }
  }
  return null;
}
