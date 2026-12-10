import type { NextConfig } from "next";

// PAGES_BASE_PATH is set only for a GitHub Pages preview (served from /expert-medico-website).
// The production build for expertmedico.com leaves it empty so the export works at the domain root.
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Pages live in the (en) route group with its own root layout, so other languages can be added
  // later as sibling route groups; the site-wide 404 is therefore a global not-found page.
  experimental: { globalNotFound: true },
};

export default nextConfig;
