import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, PARENT_COMPANY } from "@/lib/site";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Cookie Policy", description: "Which cookies expertmedico.com uses.", alternates: { canonical: "/cookies/" } };

// Source note: written in the style of SOD Infotech's standard policy text. Needs review before launch.
export default function Cookies() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated="December 2026"
      intro={<p>This policy explains how expertmedico.com, operated by {PARENT_COMPANY}, uses cookies and similar browser storage.</p>}
      sections={[
        { h: "What cookies are", body: <p>Cookies are small text files that a website stores in your browser. Similar technologies, such as local storage, work in the same way. They help a website remember information between pages or visits.</p> },
        { h: "Cookies we use", body: <>
          <p>This website keeps cookies to a minimum:</p>
          <ul>
            <li><b>Live chat.</b> Our chat service stores a cookie or local-storage entry so your conversation continues as you move between pages, and so our team can see the page you started the chat from. It is set by the chat service when the chat button loads or when you open a chat.</li>
            <li><b>Essential.</b> The website itself does not need cookies to show pages or send forms.</li>
          </ul>
          <p>We do not use analytics, advertising or social media tracking cookies.</p>
        </> },
        { h: "Managing cookies", body: <p>You can block or delete cookies in your browser settings. If you block the chat cookies, the chat may not work or may restart on each page. You can still contact us using the forms or by email.</p> },
        { h: "Changes", body: <p>If we add other cookies, such as analytics, we will update this policy and, where required, ask for your consent first.</p> },
        { h: "Contact", body: <p>Questions: <a className="text-teal underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. See also our <Link className="text-teal underline" href="/privacy/">Privacy Policy</Link>.</p> },
      ]}
    />
  );
}
