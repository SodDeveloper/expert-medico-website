import type { Metadata } from "next";
import { clinicModules, coverage, featureGrid, otherFeatures, products } from "@/content/en";
import { BrowserFrame, CheckList, Container, Photo, PageHero, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/cta";
import { Faq, faqJsonLd } from "@/components/faq";

export const metadata: Metadata = {
  title: "Features",
  description: "Expert Medico features: appointments and tokens, consultation records, prescriptions, billing, dental chart, pharmacy, lab, HIMS, veterinary and telemedicine.",
  alternates: { canonical: "/features/" },
};

export default function Features() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero eyebrow="Features" title="Everything your healthcare facility needs, in one platform" intro="Expert Medico streamlines patient management, appointment scheduling, secure electronic health records and telemedicine. It brings together billing, prescriptions and an easy doctor's dashboard for efficient clinic operations.">
        <nav aria-label="Products" className="mt-8 flex flex-wrap gap-2">
          {products.map((p) => <a key={p.id} href={`#${p.id}`} className="rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy hover:border-teal hover:text-teal">{p.code}</a>)}
        </nav>
      </PageHero>

      <section className="py-20">
        <Container>
          <SectionHeading title="Better healthcare, better patient services, empowered professionals" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featureGrid.map((f) => <div key={f.title} className="rounded-2xl border border-navy/10 p-6"><h3 className="font-bold text-navy">{f.title}</h3><p className="mt-2 text-sm leading-relaxed text-ink/70">{f.body}</p></div>)}
          </div>
        </Container>
      </section>

      <section className="bg-mist/60 py-20">
        <Container>
          <SectionHeading eyebrow="Products" title="Six Expert Medico products" />
          <div className="mt-12 space-y-16">
            {products.map((p, i) => (
              <article key={p.id} id={p.id} className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-2">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  {p.image.includes("/product/") ? <BrowserFrame src={p.image} alt={p.imageAlt} /> : <div className="aspect-[4/3] overflow-hidden rounded-2xl"><Photo src={p.image} alt={p.imageAlt} position="50% 30%" /></div>}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-teal">{p.code}</p>
                  <h3 className="mt-1 text-2xl font-extrabold text-navy">{p.name}</h3>
                  <p className="mt-4 leading-relaxed text-ink/75">{p.body}</p>
                  <CheckList className="mt-5" items={p.points} />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="What the software covers" title="What does Expert Medico cover?" />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {coverage.map((c) => (
              <div key={c.id} id={c.id} className="scroll-mt-24 rounded-3xl border border-navy/10 p-6 md:p-8">
                <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-mist">
                  <Photo src={c.image} alt={c.imageAlt} className="rounded-none" position={c.image.includes("/product/") ? "0% 0%" : "50% 35%"} />
                </div>
                <h3 className="mt-6 text-xl font-bold text-navy">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/75">{c.intro}</p>
                <CheckList className="mt-4" items={c.points} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist/60 py-20">
        <Container>
          <SectionHeading eyebrow="Clinic modules" title="A closer look at the clinic system" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {clinicModules.map((m) => <div key={m.title}><BrowserFrame src={m.image} alt={`Expert Medico: ${m.title}`} /><h3 className="mt-3 font-bold text-navy">{m.title}</h3><p className="mt-1 text-sm text-ink/70">{m.body}</p></div>)}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading title="Other features" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {otherFeatures.map((f) => <div key={f.title} className="rounded-2xl bg-navy p-6 text-white"><h3 className="font-bold">{f.title}</h3><p className="mt-2 text-sm leading-relaxed text-white/75">{f.body}</p></div>)}
          </div>
        </Container>
      </section>

      <section className="pb-4">
        <Container className="max-w-3xl"><SectionHeading title="Frequently asked questions" center /><div className="mt-10"><Faq /></div></Container>
      </section>
      <CtaBand />
    </>
  );
}
