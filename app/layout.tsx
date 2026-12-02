import type { Metadata, Viewport } from "next";
import "./globals.css";
import TopNotificationBar from "@/components/layout/TopNotificationBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1128",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.3alearningsolutions.com"),
  robots: {
    index: false,
    follow: true,
  },
  title: {
    template: "%s | 3A Learning Solutions",
    default: "3A Learning Solutions | Enterprise Digital Learning & Custom Content Studio",
  },
  description:
    "ISO 9001:2015 certified partner for custom eLearning development, SCORM/xAPI content packages, software simulations, microlearning, and enterprise workforce training.",
  keywords: [
    "3A Learning Solutions",
    "Custom eLearning Development",
    "SCORM Content Development",
    "xAPI Content",
    "LMS Course Creation",
    "Microlearning Solutions",
    "Corporate Training India",
    "Software Simulations",
    "Instructional Design Services",
    "Bloom Level 3 Branching Scenarios",
  ],
  authors: [{ name: "3A Learning Solutions India Pvt. Ltd" }],
  openGraph: {
    title: "3A Learning Solutions | Enterprise Digital Learning & Custom Content Studio",
    description:
      "ISO 9001:2015 certified and DPIIT recognized digital learning studio. Engineering SCORM/xAPI courseware, 3D simulations, and corporate training programs with 100% source file handover.",
    url: "https://www.3alearningsolutions.com",
    siteName: "3A Learning Solutions",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "3A Learning Solutions | Enterprise Digital Learning Studio",
    description:
      "Custom eLearning content development and corporate workforce training across 15+ regulated industries.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "3A Learning Solutions India Pvt. Ltd",
    "alternateName": "3A Learning Solutions",
    "url": "https://www.3alearningsolutions.com",
    "logo": "https://www.3alearningsolutions.com/favicon.ico",
    "foundingDate": "2014-08",
    "description": "Premier digital learning and custom content development studio, providing SCORM/xAPI courseware and enterprise corporate training across the 3 P's: Product, People, Process.",
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+1-724-648-0542",
        "contactType": "customer service",
        "areaServed": "Global",
        "availableLanguage": ["English"]
      },
      {
        "@type": "ContactPoint",
        "telephone": "+91-7505394360",
        "contactType": "sales",
        "areaServed": "IN",
        "availableLanguage": ["English", "Hindi"]
      }
    ],
    "sameAs": [
      "https://www.linkedin.com/company/3a-learning-solutions"
    ]
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <TopNotificationBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
