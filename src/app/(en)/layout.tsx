import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LiteChat } from "@/components/livechat";
import { BASE_PATH, CONTACT_EMAIL, GSC_VERIFICATION, INSTAGRAM_URL, PARENT_COMPANY, SITE_URL, abs, withBase } from "@/lib/site";
import { products } from "@/content/en";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const isPreview = Boolean(BASE_PATH);
const DESCRIPTION = "Expert Medico is web-based clinic management software: appointments and tokens, patient records, prescriptions, billing and pharmacy, plus HIMS, LIMS, veterinary and telemedicine. Book a free demo.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: { default: "Clinic Management Software | Expert Medico", template: "%s | Expert Medico" },
  description: DESCRIPTION,
  applicationName: "Expert Medico",
  robots: isPreview ? { index: false } : { index: true, follow: true },
  openGraph: { type: "website", siteName: "Expert Medico", locale: "en_IN", images: [{ url: abs("/og.png"), width: 1200, height: 630, alt: "Expert Medico" }] },
  twitter: { card: "summary_large_image" },
  // Send the full page URL as Referer cross-origin, so the Live Chat server can match URL rules
  // that include a path (e.g. the GitHub Pages preview at /expert-medico-website). The browser default
  // (strict-origin-when-cross-origin) sends only https://soddeveloper.github.io/.
  referrer: "no-referrer-when-downgrade",
  // Explicit icons from public/ so the GitHub Pages base path is applied (Next's file-based icon links dropped it).
  icons: { icon: [{ url: withBase("/favicon.png"), type: "image/png", sizes: "64x64" }], apple: [{ url: withBase("/apple-touch-icon.png"), sizes: "180x180" }] },
  // Search Console: set GSC_VERIFICATION (lib/site.ts) to add the google-site-verification tag. No analytics on this site.
  ...(GSC_VERIFICATION ? { verification: { google: GSC_VERIFICATION } } : {}),
};

export const viewport: Viewport = { themeColor: "#0f172a", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Expert Medico",
      url: SITE_URL,
      logo: abs("/brand/expert-medico-mark-512.png"),
      email: CONTACT_EMAIL,
      sameAs: [INSTAGRAM_URL],
      parentOrganization: { "@type": "Organization", name: PARENT_COMPANY },
    },
    {
      "@type": "SoftwareApplication",
      name: "Expert Medico",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Clinic management software",
      operatingSystem: "Web",
      description: DESCRIPTION,
      url: SITE_URL,
      featureList: products.map((p) => `${p.code}: ${p.name}`),
      publisher: { "@type": "Organization", name: PARENT_COMPANY },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={jakarta.variable}>
      <body className="min-h-screen font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <LiteChat />
      </body>
    </html>
  );
}
