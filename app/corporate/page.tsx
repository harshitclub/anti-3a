import type { Metadata } from "next";
import {
  CorporateHero,
  CorporateTrainingPillars,
  CorporateDeliveryArchitecture,
  CorporateMethodology,
  CorporateCta,
} from "@/components/corporate";

export const metadata: Metadata = {
  title: "Corporate Training & Workforce Enablement | 3A Learning Solutions",
  description:
    "Customized, instructor-led corporate training for enterprise workforces, engineering teams, and leadership. Onsite bootcamps, live virtual cohorts, and hands-on cloud labs across technical, leadership, and process domains.",
  keywords: [
    "Corporate Training Solutions",
    "Enterprise Workforce Enablement",
    "Corporate Training India",
    "Technical Corporate Training",
    "Leadership Corporate Training",
    "Campus to Corporate Bootcamps",
    "Lean Six Sigma Training",
    "3A Learning Solutions",
  ],
};

export default function CorporateTrainingPage() {
  return (
    <>
      {/* 1. Executive Corporate Hero */}
      <CorporateHero />

      {/* 2. Core Corporate Training Domains (Product, People, Process, Foundation) */}
      <CorporateTrainingPillars />

      {/* 3. Flexible Enterprise Delivery Formats (Onsite, vILT, Sandboxes, Blended) */}
      <CorporateDeliveryArchitecture />

      {/* 4. Structured 4-Step Engagement Process */}
      <CorporateMethodology />

      {/* 5. Direct Consultation Call to Action */}
      <CorporateCta />
    </>
  );
}
