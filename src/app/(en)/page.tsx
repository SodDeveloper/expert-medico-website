import Link from "next/link";
import { LITECHAT_PAGE } from "@/lib/site";
import { aboutPoints, builtFor, capabilityTiles, clinicModules, problems, products, visitFlow, whyChoose } from "@/content/en";
import { BrowserFrame, ButtonLink, Check, CheckList, Container, Eyebrow, Photo, SectionHeading } from "@/components/ui";
import { DemoForm } from "@/components/forms";
import { Faq, faqJsonLd } from "@/components/faq";

export const metadata = { alternates: { canonical: "/" } };

export default function Landing() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist via-white to-white">
        <div className="hero-glow" aria-hidden />
        <Container className="relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-12">
          <div className="rise lg:col-span-6">
            <Eyebrow>Clinic management software</Eyebrow>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight text-navy md:text-6xl">A comprehensive <span className="text-gradient">digital health</span> platform</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70">Expert Medico runs your clinic in one system: appointments and tokens, consultations, prescriptions, billing and pharmacy. It enhances care delivery, improves outcomes for patients and makes work easier for medical professionals.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#demo" size="lg">Book a free demo</ButtonLink>
              <ButtonLink href={LITECHAT_PAGE} external size="lg" variant="secondary">Chat with us</ButtonLink>
            </div>
            <ul className="mt-8 grid gap-2 text-sm text-ink/70 sm:grid-cols-2">
              {["Web-based, nothing to install", "Instant demo login", "Module-wise pricing", "Automated backup"].map((t) => <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4" />{t}</li>)}
            </ul>
          </div>
          <div className="rise-2 relative lg:col-span-6">
            <BrowserFrame src="/images/product/clinic-dashboard.webp" alt="Expert Medico clinic dashboard" priority />
            <div className="absolute -bottom-8 -left-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:block md:w-48">
              <Photo src="/images/photos/doctor-tablet.webp" alt="A doctor using Expert Medico on a tablet" className="aspect-[4/5] rounded-none" position="50% 30%" priority />
            </div>
          </div>
        </Container>
        <Container className="relative pb-14">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {capabilityTiles.map((t) => <li key={t} className="rounded-xl border border-navy/10 bg-white px-4 py-3 text-center text-sm font-semibold text-navy shadow-sm">{t}</li>)}
          </ul>
        </Container>
      </section>

      {/* 2. Problems */}
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Why clinics switch" title="Fix the daily problems at your clinic" intro="Every problem below has a matching feature in Expert Medico." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {problems.map((p, i) => (
              <div key={p.title} className="rounded-2xl border border-navy/10 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-navy/5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-logo-gradient text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-navy">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/70">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Visit flow */}
      <section className="bg-navy py-20 text-white">
        <Container>
          <Eyebrow className="text-mint">How a visit flows</Eyebrow>
          <h2 className="mt-2 max-w-3xl text-3xl font-extrabold md:text-4xl">From the front desk to the pharmacy, in one system</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-5">
            {visitFlow.map((v, i) => (
              <li key={v.step} className="relative rounded-2xl border border-white/10 bg-white/5 p-5">
                <span className="text-xs font-bold uppercase tracking-widest text-mint">Step {i + 1}</span>
                <h3 className="mt-2 font-bold">{v.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{v.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 4. Products */}
      <section className="py-20" id="products">
        <Container>
          <SectionHeading eyebrow="Expert Medico products" title="Software for every kind of healthcare facility" intro="Comprehensive solutions for polyclinics, medical centres, hospitals, veterinary clinics, medical laboratories, pharmacies and other facilities." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <Link key={p.id} href={`/features/#${p.id}`} className="group overflow-hidden rounded-2xl border border-navy/10 bg-white transition-shadow hover:shadow-xl hover:shadow-navy/10">
                <div className="aspect-[16/10] overflow-hidden bg-mist">
                  <Photo src={p.image} alt={p.imageAlt} className="rounded-none transition-transform duration-500 group-hover:scale-105" position={p.image.includes("/product/") ? "0% 0%" : "50% 30%"} />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-teal">{p.code}</p>
                  <h3 className="mt-1 text-lg font-bold text-navy">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.short}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-teal group-hover:underline">See features</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Real screens */}
      <section className="bg-mist/60 py-20">
        <Container>
          <SectionHeading eyebrow="Inside the product" title="Real screens from Expert Medico" center />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {clinicModules.slice(1, 5).map((m) => (
              <div key={m.title}>
                <BrowserFrame src={m.image} alt={`Expert Medico: ${m.title}`} />
                <h3 className="mt-4 font-bold text-navy">{m.title}</h3>
                <p className="mt-1 text-sm text-ink/70">{m.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center"><ButtonLink href="/features/" variant="secondary">View all features</ButtonLink></div>
        </Container>
      </section>

      {/* 6. About + why choose */}
      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Know about us" title="About Expert Medico" intro="Expert Medico brings advanced technology into one health management system, for streamlined operations, better patient care and efficient administration. AI integration adds predictive analytics, personalised treatments and improved diagnostics for better outcomes and clinical decisions." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {aboutPoints.map((a) => <div key={a.title} className="rounded-2xl border border-navy/10 p-5"><h3 className="font-bold text-navy">{a.title}</h3><p className="mt-1.5 text-sm text-ink/70">{a.body}</p></div>)}
            </div>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-navy to-[#12324a] p-8 text-white md:p-10">
            <h2 className="text-2xl font-extrabold md:text-3xl">Why choose Expert Medico?</h2>
            <ul className="mt-6 space-y-4">{whyChoose.map((w) => <li key={w} className="flex gap-3 text-white/85"><Check className="mt-0.5 text-mint" /><span>{w}</span></li>)}</ul>
            <div className="mt-8 aspect-[16/9] overflow-hidden rounded-2xl"><Photo src="/images/photos/reception.webp" alt="A clinic reception" className="rounded-none" position="50% 40%" /></div>
          </div>
        </Container>
      </section>

      {/* 7. Built for */}
      <section className="bg-mist/60 py-20">
        <Container>
          <SectionHeading eyebrow="Built for" title="Clinics, hospitals, labs, pharmacies and vets" center />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {builtFor.map((b) => <div key={b.title} className="rounded-2xl bg-white p-6 shadow-sm"><h3 className="font-bold text-navy">{b.title}</h3><p className="mt-1.5 text-sm text-ink/70">{b.body}</p></div>)}
          </div>
        </Container>
      </section>

      {/* 8. FAQ */}
      <section className="py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions clinics ask us" center />
          <div className="mt-10"><Faq /></div>
        </Container>
      </section>

      {/* 9. Demo form + chat */}
      <section id="demo" className="scroll-mt-20 bg-gradient-to-b from-white to-mist pb-24 pt-4">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Free demo" title="Book your demo now" intro="Fill in the form and you get a login to the Expert Medico demo straight away. Our team will also call you for a personalised walkthrough." />
            <CheckList className="mt-6" items={["See your own clinic's workflow", "Ask about any module: Clinic, HIMS, Lab, Pharma, Veterinary or Telemedicine", "No obligation"]} />
            <div className="mt-8 rounded-2xl border border-navy/10 bg-white p-5">
              <p className="font-semibold text-navy">Prefer to chat?</p>
              <p className="mt-1 text-sm text-ink/70">Use the chat button at the bottom of the page, or open the chat in a new tab.</p>
              <ButtonLink href={LITECHAT_PAGE} external variant="secondary" className="mt-4">Chat with us</ButtonLink>
            </div>
          </div>
          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-xl shadow-navy/5 md:p-8 lg:col-span-7">
            <DemoForm />
          </div>
        </Container>
      </section>
    </>
  );
}
