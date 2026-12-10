import type { Metadata } from "next";
import { Container, PageHero, ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Blog", description: "Articles on running a clinic with Expert Medico.", alternates: { canonical: "/blog/" } };

// Posts will be added as static pages in this folder (EduPlus pattern), following the SOD blog rules:
// contents box without manual numbers, headings under about 60 characters, 5 to 8 sections, "Sources" as plain bold text.
export default function Blog() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Expert Medico blog" intro="Practical articles for doctors, clinic owners and front-desk teams." />
      <section className="py-20">
        <Container className="max-w-2xl text-center">
          <div className="rounded-3xl border border-dashed border-navy/20 p-10">
            <h2 className="text-xl font-bold text-navy">Articles are coming soon</h2>
            <p className="mt-2 text-ink/70">In the meantime, see the features or book a free demo.</p>
            <div className="mt-6 flex justify-center gap-3"><ButtonLink href="/features/" variant="secondary">Features</ButtonLink><ButtonLink href="/demo/">Book a free demo</ButtonLink></div>
          </div>
        </Container>
      </section>
    </>
  );
}
