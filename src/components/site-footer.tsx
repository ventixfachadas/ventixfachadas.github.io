"use client";

import Link from "next/link";
import {
  Phone,
  EnvelopeSimple,
  MapPin,
  Clock,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { VentixLogo } from "@/components/ventix-logo";
import { EMAIL, EMAIL_HREF, INFO_EMAIL, INFO_EMAIL_HREF, PHONE, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

const FOOTER_LINKS = [
  ["Empresa", "/#empresa"],
  ["Servicios", "/#servicios"],
  ["Proyectos", "/galeria"],
  ["Para constructoras", "/para-constructoras"],
  ["FAQ", "/#faq"],
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-footer text-white pb-6 lg:pb-0">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="pt-14 lg:pt-20 pb-10 lg:pb-14 border-b border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-md">
              <p className="font-headline text-base uppercase tracking-wide text-accent mb-3">
                ¿Hablamos de su proyecto?
              </p>
              <p className="text-white/55 text-lg leading-relaxed">
                Llámenos o escríbanos por WhatsApp y le orientamos sobre la mejor solución para su
                edificio u obra.
              </p>
            </div>
            <a
              href={PHONE_HREF}
              className="group inline-flex items-center gap-4 shrink-0"
            >
              <span className="w-14 h-14 rounded-full bg-accent flex items-center justify-center shrink-0 group-hover:bg-accent-hover transition-colors">
                <Phone weight="fill" className="w-6 h-6 text-white" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-white/45">Atención al cliente</span>
                <span className="block font-headline text-3xl sm:text-4xl lg:text-5xl leading-none tracking-wide group-hover:text-accent transition-colors break-words">
                  {PHONE}
                </span>
              </span>
            </a>
          </div>
        </div>

        <div className="pt-12 pb-10 lg:pb-12 grid gap-10 lg:gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div className="min-w-0">
            <Link href="/" className="inline-block">
              <VentixLogo className="h-12 sm:h-14 w-auto" />
            </Link>
            <p className="mt-4 text-white/55 text-base leading-relaxed max-w-xs">
              Montaje y rehabilitación de fachadas ventiladas de composite, cerámica, fenólico, chapa,
              fibrocemento y Dekton. Navarra y alrededores.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center hover:opacity-90 transition-opacity"
                aria-label="Contactar con VentiX por WhatsApp"
              >
                <WhatsappLogo className="w-5 h-5 text-white" weight="fill" />
              </a>
            </div>
          </div>

          <nav className="min-w-0">
            <p className="font-headline text-lg uppercase text-white/45 mb-4">Navegación</p>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-base text-white/70 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="w-full min-w-0">
            <p className="font-headline text-lg uppercase text-white/45 mb-4">Contacto</p>
            <div className="space-y-3 text-base">
              <a
                href={EMAIL_HREF}
                className="flex items-center gap-3 text-white hover:text-accent transition-colors"
              >
                <EnvelopeSimple className="w-5 h-5 text-accent shrink-0" weight="fill" />
                <span className="break-all font-medium">{EMAIL}</span>
              </a>
              <a
                href={INFO_EMAIL_HREF}
                className="flex items-center gap-3 text-white hover:text-accent transition-colors"
              >
                <EnvelopeSimple className="w-5 h-5 text-accent shrink-0" weight="fill" />
                <span className="break-all font-medium">{INFO_EMAIL}</span>
              </a>
              <p className="flex items-center gap-3 text-white/50">
                <MapPin className="w-5 h-5 text-accent shrink-0" weight="fill" />
                Calle Río Salado 4 bajo, 31005 Pamplona (Navarra)
              </p>
              <p className="flex items-center gap-3 text-white/50">
                <Clock className="w-5 h-5 text-accent shrink-0" />
                Lun–Vie: 8:00–18:00
              </p>
            </div>
          </div>
        </div>

        <div className="py-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-white/35">
          <p>© {new Date().getFullYear()} VentiX S. Coop · CIF F71447023 · Calle Río Salado 4 bajo, 31005 Pamplona</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/aviso-legal" className="hover:text-white/60 transition-colors">
              Aviso legal
            </Link>
            <Link href="/privacidad" className="hover:text-white/60 transition-colors">
              Política de privacidad
            </Link>
            <Link href="/cookies" className="hover:text-white/60 transition-colors">
              Política de cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
