import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, PARENT_COMPANY } from "@/lib/site";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Terms and Conditions", description: "Terms for using the expertmedico.com website.", alternates: { canonical: "/terms/" } };

// Source note: written in the style of SOD Infotech's standard policy text. SOD has no published terms page to copy. Needs review before launch.
export default function Terms() {
  return (
    <LegalPage
      title="Terms and Conditions"
      updated="December 2026"
      intro={<p>These terms apply to your use of expertmedico.com (the &quot;website&quot;), operated by {PARENT_COMPANY}, the maker of Expert Medico. By using the website you accept these terms. If you do not agree, please do not use the website.</p>}
      sections={[
        { h: "About this website", body: <p>The website gives information about Expert Medico products and lets you book a demo, send an enquiry or chat with our team. It does not form a contract to supply software. The use of Expert Medico software is covered by a separate agreement or quotation between you and {PARENT_COMPANY}.</p> },
        { h: "Information on the website", body: <p>We try to keep the information on the website accurate and up to date, but it is provided for general information only. Product features, modules and availability may differ by region and edition and can change without notice. Please confirm details with our team before making a decision.</p> },
        { h: "Demo access", body: <ul>
          <li>Demo logins are for evaluating Expert Medico only.</li>
          <li>Do not enter real patient data or other confidential information into the demo system.</li>
          <li>Demo data may be reset or removed at any time, and demo access may be withdrawn.</li>
          <li>Do not attempt to break, overload or gain unauthorised access to the demo or any other system.</li>
        </ul> },
        { h: "Your use of the website", body: <p>You agree to use the website lawfully, to give accurate details in forms and chat, and not to send unlawful, harmful or misleading content, spam or malicious code.</p> },
        { h: "Intellectual property", body: <p>The Expert Medico name, logo, product screens, text and images on the website belong to {PARENT_COMPANY} or its licensors. You may view and share pages for your own evaluation, but you may not copy, modify or reuse them commercially without our written permission.</p> },
        { h: "Not medical advice", body: <p>Expert Medico is software for running healthcare facilities. Nothing on the website is medical advice, and the software does not replace the professional judgement of doctors and other clinicians.</p> },
        { h: "Links to other websites", body: <p>Links to other websites are provided for convenience. We do not control and are not responsible for their content or practices.</p> },
        { h: "Limitation of liability", body: <p>To the extent permitted by law, the website is provided &quot;as is&quot;, and {PARENT_COMPANY} is not liable for any loss arising from use of, or inability to use, the website or the information on it.</p> },
        { h: "Privacy", body: <p>How we handle your personal data is described in our <Link className="text-teal underline" href="/privacy/">Privacy Policy</Link>.</p> },
        { h: "Governing law", body: <p>These terms are governed by the laws of India, and the courts at Ernakulam, Kerala have jurisdiction, unless the law of your country requires otherwise.</p> },
        { h: "Changes and contact", body: <p>We may change these terms by posting a new version on this page. Questions: <a className="text-teal underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p> },
      ]}
    />
  );
}
