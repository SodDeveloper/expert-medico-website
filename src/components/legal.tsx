import type { ReactNode } from "react";
import { Container } from "@/components/ui";

export type LegalSection = { h: string; body: ReactNode };

export function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: ReactNode; sections: LegalSection[] }) {
  return (
    <section className="py-14">
      <Container className="max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight text-navy">{title}</h1>
        <p className="mt-2 text-sm text-ink/55">Last updated: {updated}</p>
        <div className="mt-6 text-lg leading-relaxed text-ink/80">{intro}</div>
        <nav aria-label="Contents" className="mt-8 w-full rounded-2xl border border-navy/10 bg-mist/60 p-5">
          <p className="text-sm font-bold text-navy">Contents</p>
          <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">{sections.map((s, i) => <li key={s.h}><a href={`#s${i + 1}`} className="text-teal hover:underline">{s.h}</a></li>)}</ul>
        </nav>
        <div className="legal mt-10 space-y-10">
          {sections.map((s, i) => (
            <div key={s.h} id={`s${i + 1}`} className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-navy">{s.h}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-ink/80 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">{s.body}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
