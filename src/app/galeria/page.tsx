import type { Metadata } from "next";
import { GalleryView } from "./gallery-view";

export const metadata: Metadata = {
  title: "Obras realizadas: galería de fachadas ventiladas",
  alternates: { canonical: "/galeria" },
  description:
    "Fotografías de obras reales de fachada ventilada ejecutadas por VentiX en Pamplona, Navarra y alrededores: composite, cerámica, fenólico, chapa, fibrocemento y Dekton."
};

export default function GaleriaPage() {
  return <GalleryView />;
}
