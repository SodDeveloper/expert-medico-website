import Link from "next/link";
import { CONTACT_EMAIL, INSTAGRAM_URL, LITECHAT_PAGE, PARENT_COMPANY, withBase } from "@/lib/site";
import { footerBlurb, products } from "@/content/en";
import { CountryList } from "@/components/countries";
import { Container } from "@/components/ui";

export function Footer() {
  return (
    <footer className="bg-navy text-white/75">
      <Container className="grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <span className="inline-block rounded-xl bg-white px-3 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase("/brand/expert-medico-logo.png")} alt="Expert Medico" width={140} height={42} className="h-9 w-auto" loading="lazy" />
          </span>
          <p className="mt-4 text-sm leading-relaxed">{footerBlurb}</p>
          <p className="mt-4 text-sm font-semibold text-mint">A product of {PARENT_COMPANY}</p>
        </div>
        <div className="md:col-span-2">
          <p className="text-sm font-bold text-white">Products</p>
          <ul className="mt-3 space-y-2 text-sm">{products.map((p) => <li key={p.id}><Link href={`/features/#${p.id}`} className="hover:text-white">{p.code}</Link></li>)}</ul>
        </div>
        <div className="md:col-span-2">
          <p className="text-sm font-bold text-white">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/features/" className="hover:text-white">Features</Link></li>
            <li><Link href="/demo/" className="hover:text-white">Book a demo</Link></li>
            <li><Link href="/about/" className="hover:text-white">About</Link></li>
            <li><Link href="/blog/" className="hover:text-white">Blog</Link></li>
            <li><Link href="/contact/" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-sm font-bold text-white">Offices</p>
          <CountryList dark className="mt-3 text-sm" />
          <p className="mt-4 text-sm">
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">{CONTACT_EMAIL}</a>
            <span aria-hidden> · </span><a href={LITECHAT_PAGE} target="_blank" rel="noopener noreferrer" className="hover:text-white">Chat with us</a>
            <span aria-hidden> · </span><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
          </p>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-5 text-xs md:flex-row md:items-center md:justify-between">
          <p>© 2026 Expert Medico. A product of {PARENT_COMPANY}.</p>
          <p className="flex gap-5"><Link href="/privacy/" className="hover:text-white">Privacy policy</Link><Link href="/terms/" className="hover:text-white">Terms and conditions</Link><Link href="/cookies/" className="hover:text-white">Cookie policy</Link></p>
        </Container>
      </div>
    </footer>
  );
}
