import { LITECHAT_PAGE } from "@/lib/site";
import { ButtonLink, Container } from "@/components/ui";

export function CtaBand() {
  return (
    <section className="py-16">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-center md:px-12">
          <div className="cta-glow" aria-hidden />
          <h2 className="relative text-3xl font-extrabold text-white md:text-4xl">Book your demo now</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-white/75">See how Expert Medico can transform your healthcare operations, with a personalised walkthrough.</p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/demo/" size="lg" variant="light">Book a free demo</ButtonLink>
            <ButtonLink href={LITECHAT_PAGE} external size="lg" variant="ghostLight">Chat with us</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
