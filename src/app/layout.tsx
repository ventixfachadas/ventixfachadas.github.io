import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "VentiX - Fachadas Ventiladas en Navarra",
  description:
    "Diseño, suministro, instalación y rehabilitación de sistemas de fachada ventilada para edificios residenciales, comerciales e industriales en Navarra.",
  keywords: [
    "fachada ventilada",
    "rehabilitación fachadas",
    "Navarra",
    "aislamiento térmico",
    "eficiencia energética",
  ],
  openGraph: {
    title: "VentiX - Fachadas Ventiladas en Navarra",
    description:
      "Diseño, suministro, instalación y rehabilitación de sistemas de fachada ventilada en Navarra.",
    images: [{ url: "/og-ventix.jpg", width: 1200, height: 630, alt: "VentiX - Fachadas ventiladas en Pamplona" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VentiX - Fachadas Ventiladas en Navarra",
    description:
      "Diseño, suministro, instalación y rehabilitación de sistemas de fachada ventilada en Navarra.",
    images: ["/og-ventix.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${barlowCondensed.variable} ${barlow.variable}`}>
      <body
        className="min-h-[100dvh] flex flex-col antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
