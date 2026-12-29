"use client";

import { List, Phone, X } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { VentixLogo } from "@/components/ventix-logo";
import { PHONE, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

const NAV_LINKS = [
  ["Empresa", "/#empresa"],
  ["Servicios", "/#servicios"],
  ["Proyectos", "/galeria"],
  ["Para constructoras", "/para-constructoras"],
  ["FAQ", "/#faq"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-2 pb-2 pointer-events-none flex justify-center">
      <div className="w-[min(72vw,260px)] lg:w-full lg:max-w-[860px] mx-auto pointer-events-auto">
        <div className="relative bg-white rounded-full shadow-[0_2px_20px_rgba(0,0,0,0.08)] border border-border px-3 sm:px-4 h-[38px] lg:h-[42px] flex items-center justify-center gap-2 sm:gap-3 min-w-0">
          <Link href="/" className="flex items-center justify-center mx-auto lg:mx-0 lg:flex-none min-w-0" aria-label="VentiX, inicio">
            <VentixLogo
              className="w-[150px] max-w-[58vw] lg:w-[150px] xl:w-[165px] h-[19px] lg:h-[22px]"
              priority
              style={{ objectFit: "fill" }}
            />
          </Link>

          <nav aria-label="Menú principal" className="hidden lg:flex flex-1 items-center justify-center gap-5 xl:gap-6 min-w-0">
            {NAV_LINKS.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="text-sm text-muted hover:text-accent transition-colors whitespace-nowrap"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="absolute right-1.5 lg:static flex items-center gap-1.5 sm:gap-3 lg:ml-auto flex-shrink-0">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="lg:hidden p-1.5"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="menu-movil"
            >
              {open ? <X className="w-5 h-5" /> : <List className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="menu-movil" aria-label="Menú principal" className="mt-2 bg-white rounded-2xl shadow-lg border border-border p-4 lg:hidden">
            {NAV_LINKS.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="block py-2 text-muted hover:text-accent"
              >
                {label}
              </Link>
            ))}
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="block py-2 text-accent font-medium"
            >
              Pedir presupuesto por WhatsApp
            </a>
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 py-2 text-accent font-medium"
            >
              <Phone weight="fill" className="w-5 h-5" />
              {PHONE}
            </a>
          </nav>
        )}
      </div>
    </div>
  );
}
