"use client";

import { List, Phone, WhatsappLogo, X } from "@phosphor-icons/react";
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
    <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-2 pb-2 pointer-events-none">
      <div className="max-w-[1200px] mx-auto pointer-events-auto">
        <div className="bg-white rounded-2xl lg:rounded-full shadow-[0_2px_20px_rgba(0,0,0,0.08)] border border-border px-3 sm:px-5 h-[56px] flex items-center gap-2 sm:gap-4 min-w-0">
          <Link href="/" className="flex items-center flex-shrink-0 min-w-0">
            <VentixLogo
              className="h-9 w-[138px] sm:h-10 sm:w-[153px] object-contain shrink-0"
              priority
            />
          </Link>

          <nav className="hidden lg:flex flex-1 items-center justify-center gap-5 xl:gap-6 min-w-0">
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

          <div className="flex items-center gap-1.5 sm:gap-3 ml-auto flex-shrink-0">
            <a
              href={PHONE_HREF}
              className="hidden xl:flex items-center gap-2 text-accent font-medium text-sm whitespace-nowrap"
            >
              <Phone weight="fill" className="w-4 h-4" />
              {PHONE}
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-sm btn-header-cta"
            >
              <WhatsappLogo className="w-5 h-5" weight="fill" />
              <span className="lg:hidden">Contactar</span>
              <span className="hidden lg:inline">Pedir presupuesto</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 -mr-1"
              aria-label="Menu"
            >
              {open ? <X className="w-6 h-6" /> : <List className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="mt-2 bg-white rounded-2xl shadow-lg border border-border p-4 lg:hidden">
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
