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
              <span className="text-accent">Ejecución del trabajo</span>
              <span className="block">de manera transparente</span>
            </h1>
            <p className="text-muted mb-2 max-w-2xl">
              Una selección de proyectos realizados en Navarra que reflejan nuestra forma de
              trabajar.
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
              Solicite presupuesto sin compromiso y le asesoramos sobre la mejor solución de
              fachada ventilada.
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
