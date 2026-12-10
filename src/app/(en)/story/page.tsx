import type { Metadata } from "next";
import { StoryExperience } from "@/components/story";

// Scrollytelling version of the site (experiment for review). Always noindex, and not in the sitemap.
export const metadata: Metadata = {
  title: "The Expert Medico story",
  description: "Follow a clinic's day from chaos to care with Expert Medico: appointments, records, prescriptions, billing, pharmacy, HIMS, LIMS, veterinary and telemedicine.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/story/" },
};

export default function StoryPage() {
  return <StoryExperience />;
}
