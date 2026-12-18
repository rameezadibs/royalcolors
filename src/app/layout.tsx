import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import { COMPANY_INFO, ROYAL_SERVICES } from "@/data/services";
import { BrandIntro } from "@/components/intro/BrandIntro";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAF8",
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.websiteUrl),
  title: {
    default: "Printing, Branding & Signage Services in Dubai | Royal Colors",
    template: "%s | Royal Colors",
  },
  description:
    "Royal Colors provides creative design, digital and offset printing, corporate gifts, packaging, signage, exhibition stands, glass frosting and vehicle branding solutions in the UAE.",
  keywords: [
    "Printing services Dubai",
    "Digital printing Dubai",
    "Offset printing UAE",
    "Branding services Dubai",
    "Corporate gifts Dubai",
    "Custom packaging UAE",
    "Signage manufacturing Dubai",
    "Exhibition stand manufacturing Dubai",
    "Mall kiosk manufacturing UAE",
    "Glass frosting Dubai",
    "Vehicle branding Dubai",
    "Office branding services",
    "Royal Colors Design & Artwork Services L.L.C.",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: COMPANY_INFO.websiteUrl,
    siteName: COMPANY_INFO.legalName,
    title: "Printing, Branding & Signage Services in Dubai | Royal Colors",
    description:
      "Royal Colors brings ideas to life through creative design, printing, corporate gifting, packaging, signage, exhibition stands, glass frosting and branded environments in the UAE.",
    images: [
      {
        url: "/logo.png",
        width: 2871,
        height: 2260,
        alt: "Royal Colors Design & Artwork Services L.L.C. logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Printing, Branding & Signage Services in Dubai | Royal Colors",
    description:
      "Creative design, digital & offset printing, corporate gifts, packaging, signage, exhibition stands, glass frosting and vehicle branding in the UAE.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.legalName,
    alternateName: COMPANY_INFO.name,
    url: COMPANY_INFO.websiteUrl,
    logo: `${COMPANY_INFO.websiteUrl}/logo.png`,
    email: COMPANY_INFO.email,
    telephone: COMPANY_INFO.phoneDisplay,
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: COMPANY_INFO.phoneDisplay,
      email: COMPANY_INFO.email,
      contactType: "customer service",
      areaServed: "AE",
      availableLanguage: ["English", "Arabic"],
    },
  };

  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Royal Colors Creative, Printing & Manufacturing Services",
    itemListElement: ROYAL_SERVICES.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: {
          "@type": "Organization",
          name: COMPANY_INFO.legalName,
        },
        areaServed: "United Arab Emirates",
        url: `${COMPANY_INFO.websiteUrl}${service.href}`,
      },
    })),
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" as="image" href="/logo.png" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(sessionStorage.getItem('rc_intro_seen')==='1'){document.documentElement.dataset.rcIntro='skip';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-dvh bg-[#FAFAF8] text-[#121212] antialiased selection:bg-[#121212] selection:text-[#FAFAF8]">
        <BrandIntro />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(servicesJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
