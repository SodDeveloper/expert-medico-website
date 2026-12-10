import type { Metadata } from "next";
import { PARENT_COMPANY } from "@/lib/site";
import { CountryList } from "@/components/countries";
import { aboutPoints, products, whyChoose } from "@/content/en";
import { Check, Container, PageHero, Photo, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/cta";

export const metadata: Metadata = { title: "About", description: "Expert Medico is healthcare management software from SOD Infotech, with offices in India, Qatar and the UAE.", alternates: { canonical: "/about/" } };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title="About Expert Medico" intro={`Expert Medico is a comprehensive digital health platform, a product of ${PARENT_COMPANY}. It helps healthcare providers deliver better care and run their facilities efficiently.`} />
      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="Technology that supports doctors and their patients" intro="Expert Medico brings advanced technology into one health management system, for streamlined operations, better patient care and efficient administration. AI integration adds predictive analytics, personalised treatments and improved diagnostics for better outcomes and clinical decisions." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">{aboutPoints.map((a) => <div key={a.title} className="rounded-2xl border border-navy/10 p-5"><h3 className="font-bold text-navy">{a.title}</h3><p className="mt-1.5 text-sm text-ink/70">{a.body}</p></div>)}</div>
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-3xl"><Photo src="/images/photos/lab-tablet.webp" alt="A healthcare professional using Expert Medico" position="50% 30%" /></div>
        </Container>
      </section>
      <section className="bg-mist/60 py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="Why choose Expert Medico?" />
            <ul className="mt-6 space-y-4">{whyChoose.map((w) => <li key={w} className="flex gap-3 text-ink/80"><Check className="mt-0.5" /><span>{w}</span></li>)}</ul>
          </div>
          <div>
            <SectionHeading title="Our products" />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">{products.map((p) => <li key={p.id} className="rounded-xl bg-white p-4 shadow-sm"><p className="text-xs font-bold uppercase tracking-widest text-teal">{p.code}</p><p className="font-semibold text-navy">{p.name}</p></li>)}</ul>
          </div>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <SectionHeading title="Where we are" intro={`Expert Medico is built and supported by ${PARENT_COMPANY}.`} />
          <CountryList layout="grid" className="mt-10" />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
