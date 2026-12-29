"use client";

import Link from "next/link";
import { ProjectGalleryGrid } from "@/components/project-gallery-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PROJECT_PHOTOS } from "@/data/project-photos";
import { WHATSAPP_HREF } from "@/lib/site";

export function GalleryView() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1 pb-16 lg:pb-20 pt-20">
        <section className="py-10 lg:py-16 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h1 className="section-title mb-3">
              <span className="text-accent">Obras</span>
              <span className="block">realizadas</span>
            </h1>
            <p className="text-muted mb-2 max-w-2xl">
              Obras reales ejecutadas por nuestra cuadrilla en Pamplona, Navarra y
              alrededores: bloques y torres de viviendas, naves, edificios singulares y
              detalles de montaje, terminados y en curso. Cada fotografía lleva al pie el
              tipo de edificio y el trabajo realizado. Pulse una fotografía para verla
              ampliada con su descripción.
            </p>
            <p className="text-base text-muted mb-8">
              {PROJECT_PHOTOS.length} fotografías de obras reales
            </p>

            <ProjectGalleryGrid />
          </div>
        </section>

        <section className="mx-4 sm:mx-6 mb-8">
          <div className="max-w-[1200px] mx-auto bg-accent rounded-[32px] p-8 sm:p-10 text-white text-center">
            <h2 className="font-headline text-[clamp(1.5rem,3vw,2.25rem)] uppercase leading-tight mb-4">
              ¿Quiere un resultado similar en su edificio?
            </h2>
            <p className="text-white/85 mb-6 max-w-xl mx-auto">
              Envíenos la dirección y unas fotos de su fachada por WhatsApp y le orientamos
              sobre la mejor solución de fachada ventilada para su edificio, sin compromiso.
            </p>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white"
            >
              Pedir presupuesto por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
