import type { Metadata } from "next";
import { GalleryView } from "./gallery-view";

export const metadata: Metadata = {
  title: "Galería de trabajos | VentiX",
  description:
    "Proyectos de fachadas ventiladas realizados en Navarra. Fotografías de obras que reflejan nuestra forma de trabajar.",
};

export default function GaleriaPage() {
  return <GalleryView />;
}
