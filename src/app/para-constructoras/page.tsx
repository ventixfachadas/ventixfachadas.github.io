import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CookieBanner } from "@/components/cookie-banner";
import {
  EMAIL,
  EMAIL_HREF,
  INFO_EMAIL,
  INFO_EMAIL_HREF,
  EMPRESA_IMAGE,
  PHONE,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Mano de obra de fachada ventilada para constructoras",
  alternates: { canonical: "/para-constructoras" },
  description:
    "Cuadrilla propia para montar fachada ventilada de composite, cerámica, fenólico, chapa, fibrocemento y Dekton en Navarra y alrededores. Presupuesto de mano de obra por m² y metros lineales.",
};

const SISTEMAS = [
  {
    title: "Composite de aluminio",
    desc: "En bandeja, placa pegada o remachada, con despiece a medida y remates del mismo panel.",
  },
  {
    title: "Cerámica técnica",
    desc: "Sistemas tipo Buchtal, Favemanc o Faveker, con fijación mecánica u oculta según proyecto.",
  },
  {
    title: "Fenólico y chapa",
    desc: "Panel fenólico HPL y chapa grecada, lisa o perforada, incluidos los remates especiales.",
  },
  {
    title: "Fibrocemento",
    desc: "Placas de fibrocemento de gran formato, con despiece regular y remates de huecos y esquinas.",
  },
  {
    title: "Dekton",
    desc: "Placas ultracompactas de gran formato, con despiece regular y remates de huecos y esquinas.",
  },
  {
    title: "Subestructura y aislamiento",
    desc: "Ménsulas y perfilería de aluminio a plomo y a nivel, aislamiento exterior y cámara ventilada.",
  },
  {
    title: "Remates completos",
    desc: "Recercados de ventanas, vierteaguas, albardillas, esquinas y encuentros con cubierta y planta baja.",
  },
  {
    title: "Replanteo y despiece",
    desc: "Medición en obra, replanteo de ejes y despiece de placas incluidos en el montaje.",
  },
];

const PASOS = [
  {
    title: "Planos o medición",
    desc: "Nos envía los planos, la medición o las fotos de la fachada por correo o WhatsApp.",
  },
  {
    title: "Presupuesto claro",
    desc: "Presupuesto de mano de obra por m² y metros lineales, con inclusiones y exclusiones por escrito: qué montamos nosotros y qué aporta la constructora.",
  },
  {
    title: "Fechas y ritmo",
    desc: "Acordamos fecha de entrada, ritmo de ejecución por fases y coordinación con el resto de gremios de la obra.",
  },
  {
    title: "Montaje supervisado",
    desc: "Cuadrilla propia con supervisión en cada fase, obra documentada y entrega con garantía en la mano de obra.",
  },
];

export default function ParaConstructorasPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="relative">
          <div className="relative h-[480px] sm:h-[600px] lg:h-[680px] w-full">
            <Image
              src={EMPRESA_IMAGE}
              alt="Cuadrilla de VentiX montando el revestimiento de una fachada ventilada"
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
            <div className="absolute inset-0">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex flex-col justify-end pb-12">
                <p className="text-white/80 text-sm tracking-[0.22em] uppercase mb-4">
                  Para constructoras
                </p>
                <h1 className="font-headline text-white text-[clamp(2rem,5vw,3.75rem)] uppercase leading-[1.03] max-w-4xl">
                  Mano de obra de fachada ventilada para constructoras
                </h1>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <p className="text-lg text-muted leading-relaxed max-w-3xl">
              ¿Necesita una cuadrilla especializada para montar su fachada ventilada? En
              VentiX montamos fachadas ventiladas con cuadrilla propia. Trabajamos para
              constructoras y empresas de rehabilitación en Navarra y alrededores, con
              garantía en la mano de obra.
            </p>

            <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mt-12">
              <div>
                <h2 className="font-headline text-2xl uppercase mb-5">
                  Sistemas que montamos
                </h2>
                <ul className="space-y-4 leading-relaxed">
                  {SISTEMAS.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="text-accent font-semibold">—</span>
                      <span>
                        <strong className="block font-headline text-lg uppercase text-white">{item.title}</strong>
                        <span className="text-muted">{item.desc}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-headline text-2xl uppercase mb-5">Cómo trabajamos</h2>
                <ol className="space-y-5 leading-relaxed">
                  {PASOS.map((paso, i) => (
                    <li key={paso.title} className="flex gap-4">
                      <span className="font-headline text-2xl text-accent leading-none">
                        {i + 1}
                      </span>
                      <span>
                        <strong className="block font-headline text-lg uppercase text-white">{paso.title}</strong>
                        <span className="text-muted">{paso.desc}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mt-12">
              <div>
                <h2 className="font-headline text-2xl uppercase mb-4">
                  Documentación al día
                </h2>
                <p className="text-muted leading-relaxed">
                  VentiX S. Coop, cooperativa de trabajo asociado de Pamplona. Antes de entrar
                  en obra aportamos la documentación para la coordinación de actividades
                  empresariales:
                </p>
                <ul className="mt-4 space-y-2 text-muted leading-relaxed">
                  {[
                    "Seguro de responsabilidad civil en vigor",
                    "Prevención de riesgos laborales (PRL) y evaluación de la obra",
                    "Formación de trabajo en altura del personal de montaje",
                    "Documentación de empresa y de la cuadrilla para la CAE",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="text-accent font-semibold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-headline text-2xl uppercase mb-4">Zona de trabajo</h2>
                <p className="text-muted leading-relaxed">
                  Navarra y alrededores.
                  Para obras de mayor volumen, consúltenos disponibilidad fuera de esa zona.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-4 sm:mx-6 mb-8 lg:mb-6">
          <div className="max-w-[1200px] mx-auto rounded-[32px] bg-accent p-8 sm:p-10 lg:p-12 shadow-lg text-white">
            <h2 className="font-headline text-[clamp(1.75rem,3vw,2.5rem)] uppercase leading-tight mb-4">
              Envíenos los planos de la fachada
            </h2>
            <p className="text-white/85 leading-relaxed max-w-2xl mb-7">
              Por correo o WhatsApp, y le respondemos con el presupuesto de mano de obra por
              m² y metros lineales. Lunes a viernes, 8:00–18:00.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white"
              >
                WhatsApp {PHONE}
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center min-h-[48px] px-[22px] rounded-[10px] border border-white/40 font-medium transition-colors hover:bg-white/10"
              >
                Llamar {PHONE}
              </a>
              <a
                href={EMAIL_HREF}
                className="inline-flex items-center justify-center min-h-[48px] px-[22px] rounded-[10px] border border-white/40 font-medium transition-colors hover:bg-white/10 break-all"
              >
                {EMAIL}
              </a>
              <a
                href={INFO_EMAIL_HREF}
                className="inline-flex items-center justify-center min-h-[48px] px-[22px] rounded-[10px] border border-white/40 font-medium transition-colors hover:bg-white/10 break-all"
              >
                {INFO_EMAIL}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <CookieBanner />
    </>
  );
}
