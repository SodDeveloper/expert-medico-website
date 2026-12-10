import Link from "next/link";
import { withBase } from "@/lib/site";
import { ButtonLink, Container } from "@/components/ui";

export const NAV = [
  { href: "/features/", label: "Features" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to content</a>
      <Container className="flex items-center justify-between gap-4 py-3">
        <Link href="/" aria-label="Expert Medico home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/brand/expert-medico-logo.png")} alt="Expert Medico" width={148} height={45} className="h-10 w-auto md:h-11" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-semibold text-navy/80 md:flex">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="hover:text-teal">{n.label}</Link>)}
          <ButtonLink href="/demo/">Book a free demo</ButtonLink>
        </nav>
        <details className="group relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center rounded-lg border border-navy/15 px-3 py-2 text-sm font-semibold text-navy [&::-webkit-details-marker]:hidden" aria-label="Menu">
            <span className="group-open:hidden">Menu</span><span className="hidden group-open:inline">Close</span>
          </summary>
          <nav aria-label="Mobile" className="absolute right-0 mt-2 w-56 rounded-2xl border border-navy/10 bg-white p-2 shadow-xl">
            {NAV.map((n) => <Link key={n.href} href={n.href} className="block rounded-lg px-3 py-2.5 font-semibold text-navy hover:bg-mist">{n.label}</Link>)}
            <Link href="/demo/" className="mt-1 block rounded-lg bg-teal px-3 py-2.5 text-center font-semibold text-white">Book a free demo</Link>
          </nav>
        </details>
      </Container>
    </header>
  );
}
