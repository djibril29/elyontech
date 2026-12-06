import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { Effects } from "@/components/Effects";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ELYONTECH — Sécurité électronique, réseaux, GPS et QHSE au Sénégal",
    template: "%s · ELYONTECH",
  },
  description: site.description,
  keywords: [
    "vidéosurveillance Sénégal",
    "contrôle d’accès Dakar",
    "câblage réseau Sénégal",
    "tracking GPS Sénégal",
    "QHSE startups Sénégal",
    "alarme intrusion Dakar",
    "téléphonie IP Sénégal",
  ],
  openGraph: {
    type: "website",
    locale: "fr_SN",
    siteName: "ELYONTECH",
  },
};

/** Fiche entreprise pour Google (référencement local). */
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: "+221776976863",
  email: site.contact.email,
  areaServed: { "@type": "Country", name: "Sénégal" },
  address: { "@type": "PostalAddress", addressLocality: "Dakar", addressCountry: "SN" },
  knowsAbout: [
    "Vidéosurveillance",
    "Contrôle d’accès",
    "Alarme intrusion",
    "Téléphonie IP",
    "Câblage réseau",
    "Tracking GPS",
    "QHSE",
  ],
};

export const viewport: Viewport = {
  themeColor: "#f8f7f3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} ${interTight.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Active les animations d’apparition uniquement si JS est disponible */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingActions />
        <Effects />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
