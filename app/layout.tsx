import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import GoogleConsent from "./google-consent";
import { SITE_URL } from "./site-url";
import { BUSINESS } from "./business-info";

const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ?? "AW-18413899550";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Consultoria Ambiental em Joinville | Licenças | Envora",
  description:
    "Licenciamento ambiental, PGRSS, DANC, CCA e autos de infração em Joinville, conduzidos por engenheiro ambiental. Peça seu orçamento no WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Consultoria Ambiental em Joinville | Licenças | Envora",
    description:
      "Regularização com clareza técnica, escopo transparente e acompanhamento ambiental em Joinville.",
    type: "website",
    locale: "pt_BR",
    siteName: "Envora",
    url: "/",
    images: [{ url: "/og.png", width: 8192, height: 4302, alt: "Envora Ambiental" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Consultoria Ambiental em Joinville | Licenças | Envora",
    description: "Consultoria ambiental em Joinville para licenciamento, regularização e gestão de resíduos.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
  verification: {
    google: "Tvlr0L-QgNCp2Lrw4Kzbi7LNdHwDUknwOrEfhwCZmHg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16210a",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS.name,
  description: "Consultoria ambiental independente em Joinville para licenciamento, regularização, resíduos, autos de infração e gestão de condicionantes.",
  url: SITE_URL,
  logo: `${SITE_URL}/envora-mark.svg`,
  image: `${SITE_URL}/og.png`,
  telephone: BUSINESS.phoneSchema,
  email: BUSINESS.email,
  ...(BUSINESS.cnpj ? { taxID: BUSINESS.cnpj } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Joinville",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  sameAs: ["https://www.instagram.com/envoraambiental/"],
  founder: {
    "@type": "Person",
    name: BUSINESS.responsible,
    jobTitle: BUSINESS.responsibleTitle,
    ...(BUSINESS.crea
      ? { hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "Registro profissional", name: BUSINESS.crea } }
      : {}),
  },
  areaServed: BUSINESS.citiesServed.map((city) => ({
    "@type": "City",
    name: city,
    containedInPlace: { "@type": "State", name: "Santa Catarina" },
  })),
  knowsAbout: [
    "Licenciamento ambiental",
    "Licença Ambiental Prévia (LAP)",
    "Licença Ambiental de Instalação (LAI)",
    "Licença Ambiental de Operação (LAO)",
    "Autorização Ambiental (AuA)",
    "Autorização para Corte de Vegetação (AuC)",
    "Autorização para Corte de Árvores Isoladas (CAI)",
    "Projeto de Recuperação de Área Degradada (PRAD)",
    "Autos de infração e exigências ambientais",
    "DANC",
    "CCA",
    "PGRS",
    "PGRSS",
    "PGRCC",
    "Laudo acústico",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <Script id="envora-google-consent-default" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
gtag('consent', 'default', {
  ad_storage: 'denied',
  analytics_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});`}
        </Script>
        <Script
          id="envora-google-tag"
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GOOGLE_TAG_ID)}`}
          strategy="afterInteractive"
        />
        <Script id="envora-google-tag-config" strategy="afterInteractive">
          {`gtag('js', new Date());
gtag('config', '${GOOGLE_TAG_ID}');`}
        </Script>
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }}
        />
        {children}
        <GoogleConsent />
        <Script id="envora-vercel-insights" src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
