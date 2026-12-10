import type { Metadata } from "next";
import { CONTACT_EMAIL, INSTAGRAM_URL, LITECHAT_PAGE } from "@/lib/site";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { ContactForm } from "@/components/forms";
import { CountryList } from "@/components/countries";

export const metadata: Metadata = { title: "Contact", description: "Contact Expert Medico: chat with us, send a message or email contact@expertmedico.com. Offices in India, Qatar and the UAE.", alternates: { canonical: "/contact/" } };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Contact us" intro="Need to know more? Chat with us, or send a message and our team will get back to you within one working day." />
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-xl shadow-navy/5 md:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-navy">Send us a message</h2>
            <ContactForm className="mt-6" />
          </div>
          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl bg-navy p-6 text-white">
              <h2 className="text-lg font-bold">Chat with us</h2>
              <p className="mt-1 text-sm text-white/75">The fastest way to reach our team. Use the chat button on any page, or open it here.</p>
              <ButtonLink href={LITECHAT_PAGE} external variant="light" className="mt-4">Open chat</ButtonLink>
            </div>
            <div className="rounded-2xl border border-navy/10 p-6">
              <h2 className="text-lg font-bold text-navy">Email</h2>
              <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block font-semibold text-teal">{CONTACT_EMAIL}</a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="mt-3 block text-sm text-ink/70 underline">Follow us on Instagram</a>
            </div>
            <div className="rounded-2xl border border-navy/10 p-6">
              <h2 className="text-lg font-bold text-navy">Offices</h2>
              <CountryList className="mt-4" />
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
