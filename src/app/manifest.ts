import type { MetadataRoute } from "next";
import { withBase } from "@/lib/site";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Expert Medico",
    short_name: "Expert Medico",
    description: "Clinic management software",
    start_url: withBase("/"),
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#0f172a",
    icons: [{ src: withBase("/brand/expert-medico-mark-512.png"), sizes: "512x512", type: "image/png" }],
  };
}
