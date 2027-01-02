import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Playfair_Display } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://ventixfachadas.com",
  ),
  title: {
    default: "Fachadas ventiladas en Pamplona y Navarra | VentiX",
    template: "%s | VentiX",
  },
  description:
    "Montaje y rehabilitación de fachadas ventiladas de composite, cerámica, fenólico, chapa, fibrocemento y Dekton en Navarra y alrededores. Cuadrilla propia y garantía en la mano de obra.",
  keywords: [
    "fachada ventilada Pamplona",
    "montaje fachada ventilada Navarra",
    "rehabilitación de fachadas",
    "fachada composite",
    "fachada cerámica",
    "fachada fibrocemento",
    "fachada Dekton",
    "mano de obra fachada ventilada",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "VentiX",
    url: "/",
    title: "Fachadas ventiladas en Pamplona y Navarra | VentiX",
    description:
      "Composite, cerámica, fenólico, chapa, fibrocemento y Dekton. Cuadrilla propia, Navarra y alrededores.",
    images: [{ url: "/og-ventix.jpg", width: 1200, height: 630, alt: "VentiX, fachadas ventiladas en Pamplona" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fachadas ventiladas en Pamplona y Navarra | VentiX",
    description:
      "Composite, cerámica, fenólico, chapa, fibrocemento y Dekton. Cuadrilla propia, Navarra y alrededores.",
    images: ["/og-ventix.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${barlowCondensed.variable} ${barlow.variable} ${playfairDisplay.variable}`}>
      <body
        className="min-h-[100dvh] flex flex-col antialiased"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "VentiX S. Coop",
              url: "https://ventixfachadas.com",
              telephone: "+34697480730",
              email: ["ventixfachadas@gmail.com", "info@ventixfachadas.com"],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Calle Río Salado 4 bajo",
                postalCode: "31005",
                addressLocality: "Pamplona",
                addressRegion: "Navarra",
                addressCountry: "ES",
              },
              areaServed: "Navarra y alrededores",
              openingHours: "Mo-Fr 08:00-18:00",
              description:
                "Montaje y rehabilitación de fachadas ventiladas de composite, cerámica, fenólico, chapa, fibrocemento y Dekton.",
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
