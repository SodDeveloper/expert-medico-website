import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { withBase } from "@/lib/site";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5", className)}>{children}</div>;
}

const BTN = {
  primary: "bg-teal text-white shadow-sm shadow-teal/30 hover:bg-teal-dark",
  secondary: "border border-navy/15 bg-white text-navy hover:border-teal hover:text-teal",
  light: "bg-white text-navy hover:bg-mint",
  ghostLight: "border border-white/30 text-white hover:bg-white/10",
};
type Variant = keyof typeof BTN;
const btn = (v: Variant, size: "md" | "lg") =>
  cn("inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2", size === "lg" ? "px-6 py-3.5 text-base" : "px-4 py-2.5 text-sm", BTN[v]);

export function ButtonLink({ href, variant = "primary", size = "md", className, children, external }: { href: string; variant?: Variant; size?: "md" | "lg"; className?: string; children: ReactNode; external?: boolean }) {
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cn(btn(variant, size), className)}>{children}</a>;
  return <Link href={href} className={cn(btn(variant, size), className)}>{children}</Link>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-sm font-semibold uppercase tracking-[0.14em] text-teal", className)}>{children}</p>;
}

export function SectionHeading({ eyebrow, title, intro, center, className }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; center?: boolean; className?: string }) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-lg leading-relaxed text-ink/70">{intro}</p> : null}
    </div>
  );
}

/** A real product screenshot in a simple browser frame. */
export function BrowserFrame({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-xl shadow-navy/10", className)}>
      <div className="flex items-center gap-1.5 border-b border-navy/10 bg-slate-50 px-3 py-2" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-red-300" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBase(src)} alt={alt} className="block h-auto w-full" loading={priority ? "eager" : "lazy"} decoding="async" />
    </figure>
  );
}

/** A photo with rounded corners, cropped by object-fit. */
export function Photo({ src, alt, className, position = "center", priority }: { src: string; alt: string; className?: string; position?: string; priority?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={withBase(src)} alt={alt} style={{ objectPosition: position }} className={cn("h-full w-full rounded-2xl object-cover", className)} loading={priority ? "eager" : "lazy"} decoding="async" />
  );
}

export function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("h-5 w-5 flex-none text-teal", className)} fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clipRule="evenodd" /></svg>
  );
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return <ul className={cn("space-y-2.5", className)}>{items.map((i) => <li key={i} className="flex gap-2.5 text-ink/80"><Check className="mt-0.5" /><span>{i}</span></li>)}</ul>;
}


export function PageHero({ eyebrow, title, intro, children }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-navy/5 bg-gradient-to-b from-mist to-white">
      <div className="hero-glow" aria-hidden />
      <Container className="relative py-16 md:py-20">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="mt-2 max-w-3xl text-4xl font-extrabold tracking-tight text-navy md:text-5xl">{title}</h1>
        {intro ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">{intro}</p> : null}
        {children}
      </Container>
    </section>
  );
}
