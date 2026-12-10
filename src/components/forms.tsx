"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { EMAIL_RE, PHONE_RE, isPreviewMode, postLead, readDemo, type DemoCreds } from "@/lib/lead";
import { CONTACT_EMAIL, LEAD_SOURCE, LEAD_TAG, PRODUCT, PRODUCT_KEY } from "@/lib/site";
import { products } from "@/content/en";
import { cn } from "@/lib/utils";

const FIELD = "mt-1.5 w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/25";
const LABEL = "block text-sm font-semibold text-navy";
const INTERESTS = [...products.map((p) => `${p.code}: ${p.name}`), "Not sure yet", "Other"];

type Status = "idle" | "sending" | "ok" | "preview" | "err";

function validate(d: Record<string, string>): string | null {
  if (!d.name?.trim() || d.name.trim().length < 2) return "Please enter your name.";
  if (!d.email?.trim() || !EMAIL_RE.test(d.email.trim())) return "Please enter a valid email address.";
  if (!d.phone?.trim() || !PHONE_RE.test(d.phone.trim())) return "Please enter a valid phone number with country code, for example +91 98765 43210.";
  return null;
}

function Consent() {
  return <p className="text-xs text-ink/55">By sending this form you agree that we may contact you about Expert Medico. See our <Link href="/privacy/" className="underline">privacy policy</Link>.</p>;
}

function Honeypot() {
  return <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>;
}

function ErrorBox({ msg }: { msg: string }) {
  return <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">{msg}</p>;
}

/* ------------------------------- Demo form ------------------------------- */

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-navy/10 bg-white px-4 py-3">
      <div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</p><p className="truncate font-mono text-sm text-navy">{value}</p></div>
      <button type="button" className="rounded-lg border border-navy/15 px-3 py-1.5 text-xs font-semibold text-navy hover:border-teal" onClick={async () => { try { await navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* clipboard blocked */ } }}>{copied ? "Copied" : "Copy"}</button>
    </div>
  );
}

function DemoSuccess({ status, creds }: { status: Status; creds: DemoCreds | null }) {
  return (
    <div role="status" className="rounded-2xl border border-teal/20 bg-mist p-6">
      <p className="text-lg font-bold text-navy">Thank you, your demo request has been received.</p>
      {creds ? (
        <>
          <p className="mt-1 text-sm text-ink/70">Here is your login to the Expert Medico demo. Our team will also call you to walk you through it.</p>
          <div className="mt-4 grid gap-3">
            <CopyRow label="Username" value={creds.username} />
            <CopyRow label="Password" value={creds.password} />
          </div>
          {creds.url ? <a href={creds.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-xl bg-teal px-5 py-3 font-semibold text-white hover:bg-teal-dark">Open the demo</a> : null}
        </>
      ) : (
        <p className="mt-1 text-sm text-ink/70">Our team will share your demo access and get back to you within one working day.</p>
      )}
      {status === "preview" ? <p className="mt-4 text-xs font-semibold text-ink/50">Preview mode: this copy of the site is not connected yet, so nothing was sent. On the live site the demo login appears here.</p> : null}
    </div>
  );
}

/** Book a demo: posts type "demo", product "expertmedico". Shows the demo login the endpoint returns, like sodraqam.com. */
export function DemoForm({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [msg, setMsg] = useState("");
  const [creds, setCreds] = useState<DemoCreds | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const err = validate(d);
    if (err) { setStatus("err"); setMsg(err); return; }
    if (isPreviewMode()) { setStatus("preview"); return; }
    setStatus("sending"); setMsg("");
    try {
      const data = await postLead({
        type: "demo", name: d.name.trim(), email: d.email.trim(), phone: d.phone.trim(), company: d.company || "", country: d.city || "",
        interest: `${PRODUCT}: ${d.interest || "Demo request"}`, message: `[${LEAD_TAG} · ${LEAD_SOURCE} · demo form]`,
        website: d.website || "", locale: "en", product: PRODUCT_KEY, tag: LEAD_TAG, source: LEAD_SOURCE,
      });
      setCreds(readDemo(data));
      setStatus("ok");
    } catch {
      setStatus("err"); setMsg(`Sorry, we could not send your request. Please try again, use the chat, or email ${CONTACT_EMAIL}.`);
    }
  }

  if (status === "ok" || status === "preview") return <div className={className}><DemoSuccess status={status} creds={creds} /></div>;

  return (
    <form onSubmit={onSubmit} noValidate className={cn("grid gap-4 sm:grid-cols-2", className)}>
      <Honeypot />
      <label className={LABEL}>Name *<input name="name" autoComplete="name" required className={FIELD} /></label>
      <label className={LABEL}>Clinic or hospital<input name="company" autoComplete="organization" className={FIELD} /></label>
      <label className={LABEL}>Email *<input name="email" type="email" autoComplete="email" required className={FIELD} /></label>
      <label className={LABEL}>Phone *<input name="phone" type="tel" autoComplete="tel" required placeholder="+91 98765 43210" className={FIELD} /></label>
      <label className={LABEL}>City<input name="city" autoComplete="address-level2" className={FIELD} /></label>
      <label className={LABEL}>Interested in
        <select name="interest" defaultValue="" className={FIELD}><option value="">Choose one</option>{INTERESTS.map((i) => <option key={i}>{i}</option>)}</select>
      </label>
      {status === "err" ? <ErrorBox msg={msg} /> : null}
      <div className="sm:col-span-2"><Consent /></div>
      <button type="submit" disabled={status === "sending"} className="rounded-xl bg-teal px-6 py-3.5 font-semibold text-white hover:bg-teal-dark disabled:opacity-60 sm:col-span-2">
        {status === "sending" ? "Sending…" : "Book a free demo"}
      </button>
    </form>
  );
}

/* ------------------------------ Contact form ------------------------------ */

export function ContactForm({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const err = validate(d);
    if (err) { setStatus("err"); setMsg(err); return; }
    if (isPreviewMode()) { setStatus("preview"); form.reset(); return; }
    setStatus("sending"); setMsg("");
    try {
      const message = `[${LEAD_TAG} · ${LEAD_SOURCE} · contact form]\n${d.city ? "City: " + d.city + "\n" : ""}${d.message || ""}`.trim();
      await postLead({
        name: d.name.trim(), company: d.company || "", email: d.email.trim(), phone: d.phone.trim(), country: d.city || "",
        interest: `${PRODUCT}: ${d.interest || "General enquiry"}`, message, website: d.website || "", locale: "en",
        product: PRODUCT_KEY, tag: LEAD_TAG, source: LEAD_SOURCE,
      });
      setStatus("ok"); form.reset();
    } catch {
      setStatus("err"); setMsg(`Sorry, we could not send your message. Please try again, use the chat, or email ${CONTACT_EMAIL}.`);
    }
  }

  if (status === "ok" || status === "preview") {
    return (
      <div role="status" className={cn("rounded-2xl border border-teal/20 bg-mist p-6 text-center", className)}>
        <p className="text-lg font-bold text-navy">Thank you, your message has been received.</p>
        <p className="mt-1 text-sm text-ink/70">Our team will get back to you within one working day.</p>
        {status === "preview" ? <p className="mt-3 text-xs font-semibold text-ink/50">Preview mode: this copy of the site is not connected yet, so nothing was sent.</p> : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("grid gap-4 sm:grid-cols-2", className)}>
      <Honeypot />
      <label className={LABEL}>Name *<input name="name" autoComplete="name" required className={FIELD} /></label>
      <label className={LABEL}>Clinic or organisation<input name="company" autoComplete="organization" className={FIELD} /></label>
      <label className={LABEL}>Email *<input name="email" type="email" autoComplete="email" required className={FIELD} /></label>
      <label className={LABEL}>Phone *<input name="phone" type="tel" autoComplete="tel" required placeholder="+91 98765 43210" className={FIELD} /></label>
      <label className={LABEL}>City<input name="city" autoComplete="address-level2" className={FIELD} /></label>
      <label className={LABEL}>Interested in
        <select name="interest" defaultValue="" className={FIELD}><option value="">Choose one</option>{INTERESTS.map((i) => <option key={i}>{i}</option>)}</select>
      </label>
      <label className={cn(LABEL, "sm:col-span-2")}>Message<textarea name="message" rows={4} maxLength={2000} className={FIELD} placeholder="How can we help?" /></label>
      {status === "err" ? <ErrorBox msg={msg} /> : null}
      <div className="sm:col-span-2"><Consent /></div>
      <button type="submit" disabled={status === "sending"} className="rounded-xl bg-teal px-6 py-3.5 font-semibold text-white hover:bg-teal-dark disabled:opacity-60 sm:col-span-2">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
