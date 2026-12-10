import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, PARENT_COMPANY } from "@/lib/site";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Expert Medico collects and uses personal data from this website.", alternates: { canonical: "/privacy/" } };

// Source note: adapted from SOD Infotech's standard privacy policy (sodinfotech.com/privacy-policy). Needs review before launch.
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro={<p>This Privacy Policy describes how {PARENT_COMPANY} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), which makes Expert Medico, collects, uses and discloses your information when you use expertmedico.com, book a demo, send us a message or chat with us. It also tells you about your privacy rights. By using this website, you agree to the collection and use of information in line with this policy.</p>}
      sections={[
        { h: "Definitions", body: <ul>
          <li><b>Company</b> means {PARENT_COMPANY}, the maker of Expert Medico.</li>
          <li><b>Service</b> means the expertmedico.com website, its forms and its live chat.</li>
          <li><b>Personal Data</b> means any information that relates to an identified or identifiable individual.</li>
          <li><b>Service Provider</b> means any person or company that processes data on our behalf, for example to host this website or run our customer records.</li>
          <li><b>You</b> means the individual using the Service, or the clinic, hospital or other organisation on whose behalf that individual is acting.</li>
        </ul> },
        { h: "Data we collect", body: <>
          <p>When you book a demo, send a message or chat with us, we ask for details that we need to contact you, such as:</p>
          <ul><li>Your name</li><li>Email address</li><li>Phone number</li><li>Clinic or organisation name and city</li><li>The product you are interested in, and anything you write in a message or chat</li></ul>
          <p>Please do not send patient information or medical records through this website&apos;s forms or chat.</p>
        </> },
        { h: "How we use your data", body: <ul>
          <li>To reply to your enquiry and arrange your demo, including giving you a login to the demo system.</li>
          <li>To contact you by email, phone, SMS or WhatsApp about Expert Medico, including updates to products you have enquired about, unless you ask us to stop.</li>
          <li>To manage your requests and keep a record of our conversations with you.</li>
          <li>To improve our website, products and services.</li>
        </ul> },
        { h: "Where your data goes", body: <>
          <p>Form submissions and chats are stored in {PARENT_COMPANY}&apos;s customer records system, so our sales and support team can follow up. We use Service Providers for hosting and for these systems. We may share your information:</p>
          <ul>
            <li>With Service Providers who help us run the Service and contact you.</li>
            <li>With our affiliates and business partners who help deliver Expert Medico in your region, who must respect this policy.</li>
            <li>In connection with a merger, sale of assets, financing or acquisition of our business.</li>
            <li>With your consent, for any other purpose.</li>
          </ul>
          <p>We do not sell your personal data. This website does not use analytics or advertising trackers.</p>
        </> },
        { h: "Retention", body: <p>We keep your Personal Data only as long as needed for the purposes in this policy, and as needed to meet legal obligations, resolve disputes and enforce our agreements.</p> },
        { h: "Transfers", body: <p>Your information is processed at our offices and wherever the parties involved in processing are located, which may be outside your state or country. We take reasonable steps to make sure your data is treated securely and in line with this policy, and only transfer it where adequate controls are in place.</p> },
        { h: "Disclosure required by law", body: <p>We may disclose your Personal Data if required by law or by valid requests from public authorities, or in the good-faith belief that it is needed to comply with a legal obligation, protect our rights or property, prevent or investigate wrongdoing, or protect the safety of users or the public.</p> },
        { h: "Security", body: <p>We use commercially acceptable means to protect your Personal Data, but no method of transmission over the internet or of electronic storage is fully secure, and we cannot guarantee absolute security.</p> },
        { h: "Your rights", body: <p>You can ask us to access, correct or delete the personal data we hold about you, or to stop contacting you, by emailing <a className="text-teal underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We will respond as required by applicable law, including India&apos;s data protection law.</p> },
        { h: "Cookies", body: <p>See our <Link className="text-teal underline" href="/cookies/">Cookie Policy</Link>.</p> },
        { h: "Links to other websites", body: <p>This website may link to sites we do not operate, such as Instagram. We are not responsible for their content or privacy practices. Please read their privacy policies.</p> },
        { h: "Changes to this policy", body: <p>We may update this policy from time to time by posting the new version on this page. Changes take effect when they are posted.</p> },
        { h: "Contact us", body: <>
          <p>Questions about this policy: <a className="text-teal underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
          <p>{PARENT_COMPANY}</p>
        </> },
      ]}
    />
  );
}
