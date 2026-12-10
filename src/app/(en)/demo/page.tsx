import type { Metadata } from "next";
import { LITECHAT_PAGE } from "@/lib/site";
import { BrowserFrame, ButtonLink, CheckList, Container, PageHero } from "@/components/ui";
import { DemoForm } from "@/components/forms";

export const metadata: Metadata = { title: "Book a Free Demo", description: "Book a free Expert Medico demo and get a login to the demo system straight away.", alternates: { canonical: "/demo/" } };

export default function Demo() {
  return (
    <>
      <PageHero eyebrow="Free demo" title="Book a free demo" intro="Tell us about your clinic. You get a login to the Expert Medico demo straight away, and our team will call you for a personalised walkthrough." />
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-xl shadow-navy/5 md:p-8 lg:col-span-7"><DemoForm /></div>
          <aside className="lg:col-span-5">
            <h2 className="text-xl font-bold text-navy">What you will see</h2>
            <CheckList className="mt-4" items={["Appointments, tokens and the front desk", "Consultation, prescriptions and documents", "Billing and dashboards", "Pharmacy, lab and the module you are interested in"]} />
            <BrowserFrame className="mt-8" src="/images/product/login-screen.webp" alt="Expert Medico sign-in screen" />
            <p className="mt-6 text-sm text-ink/70">Questions first? <a href={LITECHAT_PAGE} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal underline">Chat with us</a>.</p>
            <ButtonLink href="/features/" variant="secondary" className="mt-4">See all features</ButtonLink>
          </aside>
        </Container>
      </section>
    </>
  );
}
