import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CookieBanner } from "@/components/cookie-banner";
import {
  EMAIL,
  EMAIL_HREF,
  EMPRESA_IMAGE,
  PHONE,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Mano de obra de fachada ventilada para constructoras",
  alternates: { canonical: "/para-constructoras" },
  description:
    "Cuadrilla propia de 22 profesionales para montar fachada ventilada de composite, cerámica, fenólico y chapa en Navarra, Gipuzkoa y 150 km desde Pamplona. Presupuesto de mano de obra por m² y metros lineales.",
};

const SISTEMAS = [
  "Composite de aluminio, en bandejas y placa",
  "Cerámica técnica tipo Buchtal",
  "Panel fenólico y remates en chapa",
  "Subestructura de aluminio: ménsulas y perfilería",
  "Aislamiento exterior y cámara ventilada",
  "Recercados de ventanas, vierteaguas y albardillas",
  "Replanteo y despiece de placas incluidos en el montaje",
];

const PASOS = [
  "Nos envía los planos o la medición de la obra.",
  "Le devolvemos el presupuesto de mano de obra por m² y metros lineales, con lo que incluye y lo que no, bien claro.",
  "Acordamos fecha de entrada y ritmo de ejecución por fases.",
  "Montamos con cuadrilla propia y supervisión en cada fase hasta la entrega.",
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
              VentiX ejecutamos entre 20.000 y 23.000 m² de fachada al año con una cuadrilla
              propia de 22 profesionales. Trabajamos para constructoras y empresas de
              rehabilitación en Navarra, Gipuzkoa y un radio de 150 km desde Pamplona, con
              2 años de garantía en la mano de obra.
            </p>

            <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mt-12">
              <div>
                <h2 className="font-headline text-2xl uppercase mb-5">
                  Sistemas que montamos
                </h2>
                <ul className="space-y-3 text-muted leading-relaxed">
                  {SISTEMAS.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="text-accent font-semibold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-headline text-2xl uppercase mb-5">Cómo trabajamos</h2>
                <ol className="space-y-4 text-muted leading-relaxed">
                  {PASOS.map((paso, i) => (
                    <li key={paso} className="flex gap-4">
                      <span className="font-headline text-2xl text-accent leading-none">
                        {i + 1}
                      </span>
                      <span>{paso}</span>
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
                  VentiX S. Coop, con seguros de responsabilidad civil, prevención de riesgos
                  laborales (PRL) y formación de trabajo en altura del personal. Documentación
                  disponible para la coordinación de actividades empresariales antes de entrar
                  en obra.
                </p>
              </div>
              <div>
                <h2 className="font-headline text-2xl uppercase mb-4">Zona de trabajo</h2>
                <p className="text-muted leading-relaxed">
                  Pamplona y toda Navarra, Gipuzkoa y localidades en un radio de 150 km.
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
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <CookieBanner />
    </>
  );
}
