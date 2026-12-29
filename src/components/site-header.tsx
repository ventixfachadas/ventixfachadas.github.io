"use client";

import { CaretDown, List, Phone, X } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { VentixLogo } from "@/components/ventix-logo";
import { PHONE, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

const APARTADOS = [
  {
    label: "Quiénes somos",
    href: "/#empresa",
    desc: "VentiX S. Coop, cooperativa de Pamplona especializada solo en fachadas ventiladas, con cuadrilla propia para constructoras, comunidades y promotores.",
  },
  {
    label: "Qué hacemos",
    href: "/#servicios",
    desc: "Estudio y diagnóstico, elección de materiales, replanteo, subestructura y aislamiento, revestimiento, remates, supervisión y entrega, con un único interlocutor.",
  },
  {
    label: "Materiales",
    href: "/#acabados",
    desc: "Cerámica, composite, fenólico, chapa, fibrocemento y Dekton. Toque cada material para ver cómo queda en una obra real nuestra.",
  },
  {
    label: "Beneficios",
    href: "/#beneficios",
    desc: "Ahorro energético, confort en invierno y verano, protección frente a la lluvia, menos humedades, aislamiento acústico y obra sin desalojar las viviendas.",
  },
  {
    label: "Cómo se monta",
    href: "/#capas",
    desc: "Las cuatro capas de la fachada ventilada: muro, subestructura, aislamiento con cámara de aire y revestimiento exterior.",
  },
  {
    label: "Vídeos",
    href: "/#video",
    desc: "Vídeos explicativos de montaje por sistema: composite en bandeja, pegado y remachado, cerámica, fenólico y chapa.",
  },
  {
    label: "Antes y después",
    href: "/#antes-despues",
    desc: "El mismo edificio antes y después de nuestra fachada: nave industrial, viviendas con locales y bloque de viviendas.",
  },
  {
    label: "Obras realizadas",
    href: "/#proyectos",
    desc: "Galería de obras reales ejecutadas por nuestra cuadrilla, con el tipo de edificio y el trabajo realizado en cada una.",
  },
  {
    label: "Para constructoras",
    href: "/para-constructoras",
    desc: "Mano de obra especializada para constructoras: sistemas que montamos, proceso de trabajo y documentación de prevención y seguros.",
  },
  {
    label: "Zona de trabajo",
    href: "/#zona",
    desc: "Trabajamos en Navarra y alrededores, con base en Pamplona.",
  },
  {
    label: "Preguntas frecuentes",
    href: "/#faq",
    desc: "Presupuesto, mano de obra o suministro y montaje, y zona de trabajo.",
  },
  {
    label: "Contacto",
    href: "/#contacto",
    desc: "Envíenos la dirección y 1-2 fotos de su fachada por WhatsApp y le respondemos con el presupuesto.",
  },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-2 pb-2 pointer-events-none">
      <div className="max-w-[1200px] mx-auto pointer-events-auto">
        <div className="relative bg-white rounded-2xl lg:rounded-full shadow-[0_2px_20px_rgba(0,0,0,0.08)] border border-border px-3 sm:px-5 h-[56px] flex items-center gap-2 sm:gap-4 min-w-0">
          <Link href="/" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center min-w-0" aria-label="VentiX, inicio">
            <VentixLogo
              className="w-[calc(100vw-112px)] max-w-[620px] h-[44px] lg:w-[min(760px,calc(100vw-220px))] lg:max-w-none"
              priority
              style={{ objectFit: "fill" }}
            />
          </Link>

          <div className="absolute right-2 flex items-center gap-1.5 sm:gap-3 ml-auto flex-shrink-0">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="p-2 -mr-1"
              aria-label={open ? "Cerrar menú" : "Abrir menú con todos los apartados"}
              aria-expanded={open}
              aria-controls="menu-apartados"
            >
              {open ? <X className="w-6 h-6" /> : <List className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="menu-apartados"
            aria-label="Todos los apartados"
            className="mt-2 max-h-[calc(100dvh-88px)] overflow-y-auto bg-white rounded-2xl shadow-lg border border-border p-3 sm:p-4"
          >
            <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-muted">
              Todos los apartados
            </p>
            <ul className="divide-y divide-border">
              {APARTADOS.map(({ label, href, desc }) => {
                const isOpen = expanded === label;
                return (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : label)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-2 py-3 text-left font-headline text-lg uppercase leading-tight hover:text-accent"
                    >
                      {label}
                      <CaretDown
                        className={`h-5 w-5 shrink-0 text-accent transition-transform ${isOpen ? "rotate-180" : ""}`}
                        weight="bold"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-2 pb-4">
                        <p className="text-muted leading-relaxed">{desc}</p>
                        <Link
                          href={href}
                          onClick={() => setOpen(false)}
                          className="mt-3 inline-block rounded-full bg-[#050d1f] px-5 py-2.5 text-sm font-medium text-white hover:bg-accent transition-colors"
                        >
                          Ver {label.toLowerCase()}
                        </Link>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex flex-col gap-1 border-t border-border px-2 pt-3">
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
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
