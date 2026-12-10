import { faqs } from "@/content/en";

export function Faq() {
  return (
    <div className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group p-5 open:bg-mist/50">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
            {f.q}<span className="mt-0.5 text-teal transition-transform group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-ink/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
