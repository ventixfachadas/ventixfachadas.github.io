"use client";

import {
  Phone,
  EnvelopeSimple,
  MapPin,
  Truck,
  HardHat,
  ShieldCheck,
  Clock,
  CheckCircle,
  CaretDown,
  Leaf,
  TrendUp,
  Wrench,
  ThermometerSimple,
  PaintRoller,
  Drop,
  Wind,
  Ruler,
  Stack,
  Medal,
  Eye,
  Receipt,
  ChatCircleDots,
  Buildings,
  WhatsappLogo,
  CloudRain,
  SpeakerSlash,
  HouseLine,
  Sparkle,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { CookieBanner } from "@/components/cookie-banner";
import { ProjectGalleryGrid } from "@/components/project-gallery-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BEFORE_AFTER_PROJECTS } from "@/data/before-after";
import { PROJECT_PHOTOS } from "@/data/project-photos";
import { EMAIL, EMAIL_HREF, INFO_EMAIL, INFO_EMAIL_HREF, EMPRESA_IMAGE, WHATSAPP_HREF, GALLERY_PREVIEW_COUNT, HERO_IMAGE, PHONE, PHONE_HREF, TRUST_CENTER_IMAGE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <ContactSideTab />
        <PointsAccordion />
      </main>
      <SiteFooter />
      <CookieBanner />
    </>
  );
}

const POINTS = [
  { id: "conozca-ventix", label: "Conozca VentiX", desc: "Vídeo de presentación: nuestras obras y nuestra cuadrilla propia.", image: "/photo/IMG_20260717_200355.webp", alt: "Obra realizada por VentiX: nave terminada con panel claro" },
  { id: "empresa", label: "Quiénes somos", desc: "Cooperativa de Pamplona especializada solo en fachadas ventiladas, con cuadrilla propia.", image: "/photo/IMG_20260704_130324.webp", alt: "Obra realizada por VentiX: bloque blanco con balcones" },
  { id: "servicios", label: "Qué hacemos", desc: "Del estudio y el replanteo al revestimiento, los remates y la entrega.", image: "/photo/IMG-20250610-WA0004.webp", alt: "Obra de VentiX en ejecución: rehabilitación de fachada con andamio" },
  { id: "acabados", label: "Materiales", desc: "Composite, cerámica, fenólico, chapa, fibrocemento y Dekton, con fotos de nuestras obras.", image: "/photo/obra-composite-blanco-marron.webp", alt: "Obra realizada por VentiX en composite blanco y marrón" },
  { id: "beneficios", label: "Beneficios", desc: "Ahorro, confort, protección frente a la lluvia y mejora del edificio.", image: "/photo/IMG-20241115-WA0024.webp", alt: "Obra realizada por VentiX: bloque de viviendas en tono terracota" },
  { id: "capas", label: "Cómo se monta", desc: "Las capas de la fachada ventilada, paso a paso.", image: "/photo/IMG_20251115_124826.webp", alt: "Detalle de una fachada ventilada realizada por VentiX" },
  { id: "video", label: "Vídeos", desc: "Vídeos explicativos de montaje por material.", image: "/photo/IMG_20260529_114250.webp", alt: "Obra realizada por VentiX en chapa grecada verde" },
  { id: "antes-despues", label: "Antes y después", desc: "El mismo edificio antes y después de la fachada ventilada.", image: "/photo/IMG_20260714_094251.webp", alt: "Obra realizada por VentiX: bloque rehabilitado en tono terracota" },
  { id: "proyectos", label: "Obras realizadas", desc: "Galería de obras hechas por VentiX.", image: "/photo/obra-dekton-blanco-negro-2027.webp", alt: "Obra realizada por VentiX en Dekton blanco y negro" },
  { id: "constructoras", label: "Para constructoras", desc: "Mano de obra especializada para constructoras y promotores.", image: "/photo/obra-soportales-amarillo.webp", alt: "Obra realizada por VentiX: bloque de viviendas sobre soportales con acentos amarillos" },
  { id: "zona", label: "Zona de trabajo", desc: "Pamplona, Navarra y alrededores.", image: "/photo/IMG_20260714_094930.webp", alt: "Obra realizada por VentiX: conjunto residencial rehabilitado" },
  { id: "faq", label: "Preguntas frecuentes", desc: "Presupuesto, mano de obra o suministro y zona.", image: "/photo/IMG_20260722_103934.webp", alt: "Obra realizada por VentiX: bloque azul y blanco con balcones" },
  { id: "contacto", label: "Contacto", desc: "Envíenos dirección y fotos de su fachada por WhatsApp.", image: "/photo/IMG-20241225-WA0032.webp", alt: "Obra realizada por VentiX: edificio en esquina con locales" },
] as const;

function PointsAccordion() {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace("#", "");
      if (POINTS.some((point) => point.id === id)) setOpen(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const content: Record<string, React.ReactNode> = {
    "conozca-ventix": <PresentationVideo />,
    empresa: (<><ExperienceSection /><TrustWhy /></>),
    servicios: (<><TechnicalContent /><RehabilitationSection /></>),
    acabados: <FinishesSelector />,
    beneficios: <BenefitsSection />,
    capas: <LayerDiagram />,
    video: <VideoSection />,
    "antes-despues": <BeforeAfterSection />,
    proyectos: <WorkGallery />,
    constructoras: <ConstructorasBanner />,
    zona: <WorkZoneMap />,
    faq: <FAQ />,
    contacto: <VisitCTA />,
  };

  return (
    <section aria-label="Apartados de VentiX" className="bg-[#050d1f] py-6 lg:py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <ul className="divide-y divide-[#c9a227]/30 rounded-[24px] border border-[#c9a227]/40 bg-[#0a1730] overflow-hidden">
          {POINTS.map((point, i) => {
            const isOpen = open === point.id;
            return (
              <li key={point.id} className={isOpen ? "punto-abierto" : undefined}>
                {isOpen ? (
                  <div className="punto-fondo" aria-hidden="true">
                    <div className="punto-fondo-fijo">
                      <Image src={point.image} alt="" fill sizes="100vw" className="object-cover object-center" />
                      <div className="punto-fondo-velo" />
                    </div>
                  </div>
                ) : null}
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : point.id)}
                  aria-expanded={isOpen}
                  aria-controls={`punto-${point.id}`}
                  className="flex w-full items-center gap-3 px-4 py-4 sm:gap-4 sm:px-7 sm:py-5 text-left text-white hover:bg-white/5 transition-colors"
                >
                  <span className="font-headline text-[#e3bc45] text-base sm:text-lg w-7 sm:w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#c9a227]/50 sm:h-20 sm:w-28">
                    <Image src={point.image} alt={point.alt} fill sizes="(max-width: 640px) 64px, 112px" className="object-cover object-center" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-headline text-lg sm:text-2xl uppercase leading-tight">{point.label}</span>
                    {!isOpen ? <span className="block text-sm text-white/65 leading-snug mt-0.5">{point.desc}</span> : null}
                  </span>
                  <CaretDown className={`h-6 w-6 shrink-0 text-[#e3bc45] transition-transform ${isOpen ? "rotate-180" : ""}`} weight="bold" />
                </button>
                {isOpen ? <div id={`punto-${point.id}`}>{content[point.id]}</div> : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#050d1f] text-white">
      <Image
        src={HERO_IMAGE}
        alt="Obra de VentiX: bloque de viviendas con fachada ventilada blanca y marrón"
        fill
        sizes="100vw"
        className="object-cover object-[center_38%]"
        priority
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,13,31,0)_42%,rgba(5,13,31,0.38)_62%,rgba(5,13,31,0.94)_86%,#050d1f_100%)]"
      />
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-40 sm:px-8 sm:pb-12 lg:px-10 lg:pb-14">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Calle+R%C3%ADo+Salado+4+bajo%2C+31005+Pamplona"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir en Google Maps la ubicación de VentiX: calle Río Salado 4 bajo, 31005 Pamplona"
            className="mb-4 inline-block border-b border-[#c9a227]/80 pb-2 text-[0.72rem] font-medium uppercase tracking-[0.34em] text-white transition-colors hover:text-[#e3bc45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3bc45] sm:text-sm"
          >
            Pamplona, Navarra
          </a>
          <h1
            className="max-w-3xl text-[clamp(3.4rem,13vw,7.5rem)] font-medium leading-[0.98] tracking-[-0.015em] text-white"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Fachadas
            <span className="block">ventiladas</span>
          </h1>
          <p className="mt-5 text-lg font-light leading-snug text-white/90 sm:text-2xl">
            Más confort. Menos gasto energético.
          </p>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[54px] items-center gap-8 rounded-full border border-[#e3bc45]/80 px-6 text-base font-medium text-white transition-colors hover:bg-[#c9a227] hover:text-[#050d1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3bc45] sm:px-7 sm:text-lg"
          >
            Solicitar presupuesto
            <span aria-hidden="true" className="text-2xl font-light leading-none">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function PresentationVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <section aria-label="Vídeo de presentación de VentiX" className="bg-[#050d1f] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 grid items-center gap-8 lg:grid-cols-2">
        <div className="max-w-xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#e3bc45]">
            Vídeo de presentación
          </p>
          <h2 className="section-title mb-4 text-white">
            Conozca VentiX
            <span className="block text-[#e3bc45]">y nuestras obras</span>
          </h2>
          <p className="text-white/75 leading-relaxed">
            Fachadas ventiladas de composite, cerámica, fenólico, chapa, fibrocemento y
            Dekton, montadas por nuestra cuadrilla propia en Navarra y alrededores.
            Toque el vídeo para verlo.
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-[340px] overflow-hidden rounded-[24px] border border-[#c9a227]/40 bg-black shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
          <video
            className="aspect-[9/16] w-full"
            poster="/video/video-presentacion-ventix-poster.jpg"
            preload="none"
            controls={playing}
            playsInline
            onPlay={() => setPlaying(true)}
            aria-label="Vídeo de presentación de VentiX: obras de fachadas ventiladas"
          >
            <source src="/video/video-presentacion-ventix.mp4" type="video/mp4" />
          </video>
          {!playing ? (
            <button
              type="button"
              aria-label="Reproducir el vídeo de presentación de VentiX"
              className="group absolute inset-0 h-full w-full cursor-pointer"
              onClick={(event) => {
                const video = event.currentTarget.parentElement?.querySelector("video");
                void video?.play();
              }}
            >
              <span className="absolute inset-0 bg-[#050d1f]/25 transition-colors group-hover:bg-[#050d1f]/10" />
              <span className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#c9a227] shadow-lg transition-transform group-hover:scale-105">
                <span className="ml-1 border-y-[12px] border-l-[19px] border-y-transparent border-l-[#050d1f]" />
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function ContactSideTab() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const benefits = [
    { icon: Receipt, text: "Presupuesto gratuito y sin compromiso" },
    { icon: ChatCircleDots, text: "Envíenos dirección y fotos por WhatsApp" },
    { icon: Buildings, text: "Valoración inicial de su edificio u obra" },
  ] as const;

  return (
    <div className="fixed right-0 top-[32%] z-50 flex items-start">
      {open ? (
        <div id="panel-contacto" className="w-[min(85vw,340px)] rounded-l-[24px] border border-r-0 border-[#c9a227]/50 bg-[#050d1f] p-6 text-white shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
          <h2 className="font-headline text-2xl uppercase leading-tight mb-2">
            Cuéntenos su obra
          </h2>
          <p className="text-white/75 text-sm leading-relaxed mb-5">
            Díganos qué edificio u obra tiene entre manos y le orientamos sobre la solución de fachada ventilada más adecuada.
          </p>
          <a href={PHONE_HREF} className="flex items-center gap-3 rounded-full border border-white/25 py-2 pl-2 pr-5 hover:border-[#c9a227] transition-colors">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c9a227]">
              <Phone className="h-5 w-5 text-[#050d1f]" weight="fill" />
            </span>
            <span>
              <span className="block text-xs text-white/65">Solicitar una llamada</span>
              <span className="block text-lg font-medium text-[#e3bc45]">{PHONE}</span>
            </span>
          </a>
          <a href={EMAIL_HREF} className="mt-4 flex items-center gap-2.5 break-all text-sm text-white/85 hover:text-white">
            <EnvelopeSimple className="h-5 w-5 shrink-0 text-[#e3bc45]" weight="fill" />
            {EMAIL}
          </a>
          <a href={INFO_EMAIL_HREF} className="mt-2 flex items-center gap-2.5 break-all text-sm text-white/85 hover:text-white">
            <EnvelopeSimple className="h-5 w-5 shrink-0 text-[#e3bc45]" weight="fill" />
            {INFO_EMAIL}
          </a>
          <ul className="mt-5 space-y-3">
            {benefits.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-white/85">
                <Icon className="h-6 w-6 shrink-0 text-[#e3bc45]" weight="duotone" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-white/75">
            Para responderle antes, envíenos: <span className="text-white">dirección, 1–2 fotos de la fachada, altura o número de plantas y si es obra nueva o rehabilitación</span>.
          </p>
          <div className="mt-5 flex items-center gap-2 text-sm text-white/70">
            <Clock className="h-4 w-4 text-[#e3bc45]" />
            Lun–Vie: 8:00–18:00
          </div>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-3 font-semibold text-white hover:bg-[#1eb85a] transition-colors">
            <WhatsappLogo className="h-6 w-6" weight="fill" />
            Pedir presupuesto por WhatsApp
          </a>
        </div>
      ) : null}
      <div className="flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="panel-contacto"
          aria-label={open ? "Cerrar contacto" : "Abrir contacto"}
          className="rounded-l-[10px] bg-[#c9a227] px-3 py-1.5 font-headline text-sm uppercase tracking-[0.14em] text-[#050d1f] shadow-[0_10px_30px_rgba(0,0,0,0.35)] [writing-mode:vertical-rl] hover:bg-[#e3bc45] transition-colors"
        >
          Contacto
        </button>
      </div>
    </div>
  );
}

function TrustSpotlight({
  image,
  alt,
  title,
  subtitle,
}: {
  image: string;
  alt: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="relative rounded-[24px] overflow-hidden min-h-[320px] lg:min-h-[420px]">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 33vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050d1f]/95 via-[#050d1f]/60 to-[#050d1f]/15" />
      <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-white">
        <span className="font-headline text-6xl leading-none opacity-40 mb-2">&rdquo;</span>
        <p className="font-headline text-[clamp(1.25rem,2.5vw,1.75rem)] uppercase leading-tight mb-4">
          {title}
        </p>
        {subtitle ? (
          <p className="font-headline text-lg uppercase opacity-90">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}

type TrustCardIcon = React.ComponentType<{
  className?: string;
  weight?: "fill" | "bold" | "regular" | "duotone";
}>;

type TrustCardItem = {
  icon: TrustCardIcon;
  title: string;
  desc: string;
};

function TrustGridLayout({
  title,
  titleLine2,
  leftCards,
  rightCards,
  spotlightImage,
  spotlightAlt,
  spotlightTitle,
  spotlightSubtitle,
  footer,
}: {
  title: string;
  titleLine2?: string;
  leftCards: TrustCardItem[];
  rightCards: TrustCardItem[];
  spotlightImage: string;
  spotlightAlt: string;
  spotlightTitle: string;
  spotlightSubtitle?: string;
  footer?: React.ReactNode;
}) {
  return (
    <>
      <h2 className="section-title text-center mb-10 lg:mb-14">
        {title}
        {titleLine2 ? <span className="block">{titleLine2}</span> : null}
      </h2>

      <div className="grid lg:grid-cols-3 gap-4 lg:gap-5 items-start">
        <div className="space-y-4 lg:space-y-5">
          {leftCards.map((item) => (
            <TrustCard key={item.title} {...item} />
          ))}
        </div>

        <TrustSpotlight
          image={spotlightImage}
          alt={spotlightAlt}
          title={spotlightTitle}
          subtitle={spotlightSubtitle}
        />

        <div className="space-y-4 lg:space-y-5">
          {rightCards.map((item) => (
            <TrustCard key={item.title} {...item} />
          ))}
        </div>
      </div>

      {footer}
    </>
  );
}

function TrustGridSection({
  id,
  scrollMt,
  title,
  titleLine2,
  leftCards,
  rightCards,
  spotlightImage,
  spotlightAlt,
  spotlightTitle,
  spotlightSubtitle,
  footer,
}: {
  id?: string;
  scrollMt?: boolean;
  title: string;
  titleLine2?: string;
  leftCards: TrustCardItem[];
  rightCards: TrustCardItem[];
  spotlightImage: string;
  spotlightAlt: string;
  spotlightTitle: string;
  spotlightSubtitle?: string;
  footer?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`py-14 lg:py-20 bg-white pb-16 lg:pb-24 border-t border-border${scrollMt ? " scroll-mt-24 lg:scroll-mt-28" : ""}`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <TrustGridLayout
          title={title}
          titleLine2={titleLine2}
          leftCards={leftCards}
          rightCards={rightCards}
          spotlightImage={spotlightImage}
          spotlightAlt={spotlightAlt}
          spotlightTitle={spotlightTitle}
          spotlightSubtitle={spotlightSubtitle}
          footer={footer}
        />
      </div>
    </section>
  );
}

function TrustWhy() {
  return (
    <TrustGridSection
      title="¿Por qué nuestros clientes"
      titleLine2="confían en nosotros?"
      leftCards={[
        {
          icon: ShieldCheck,
          title: "Sistemas bien ejecutados",
          desc: "Diagnóstico previo del soporte, replanteo y control de subestructura, aislamiento y revestimiento en cada fase, con la obra documentada.",
        },
        {
          icon: Clock,
          title: "Planificación por fases",
          desc: "Acordamos entrada, ritmo y plazos por fases antes de empezar, y supervisamos el avance hasta la entrega.",
        },
      ]}
      rightCards={[
        {
          icon: Truck,
          title: "Un único interlocutor",
          desc: "Un solo equipo desde el estudio de la solución hasta la entrega: replanteo, montaje y remates sin pasar de mano en mano.",
        },
        {
          icon: HardHat,
          title: "Cuadrilla propia",
          desc: "Profesionales propios, formados para trabajo en altura y especializados solo en fachadas ventiladas, sin subcontratar el montaje.",
        },
      ]}
      spotlightImage={TRUST_CENTER_IMAGE}
      spotlightAlt="Montaje de fachada ventilada en una obra de Navarra"
      spotlightTitle="Supervisión en cada fase del montaje"
      spotlightSubtitle="Documentamos la obra para garantizar la calidad"
    />
  );
}

function TrustCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ComponentType<{ className?: string; weight?: "fill" | "bold" | "regular" | "duotone" }>;
  title: string;
  desc: string;
}) {
  return (
    <div className="trust-card h-full">
      <Icon className="w-11 h-11 text-accent mb-4" weight="duotone" />
      <h3 className="font-headline text-xl uppercase mb-2">{title}</h3>
      <p className="text-base text-muted leading-relaxed">{desc}</p>
    </div>
  );
}

function FinishesSelector() {
  const acabados = [
    {
      id: "ceramica",
      name: "Cerámica",
      image: "/photo/IMG_20260714_094930.webp",
      alt: "Obra de VentiX: bloque de viviendas con revestimiento en tono terracota",
      desc: "Piezas cerámicas de gran formato, muy duraderas y con muchos colores y relieves. Muy usada en rehabilitación de viviendas.",
      puntos: ["Gran durabilidad", "Amplia gama de colores", "Ideal en rehabilitación"],
    },
    {
      id: "composite",
      name: "Composite de aluminio",
      image: "/photo/obra-composite-blanco-marron.webp",
      alt: "Obra de VentiX: bloque de viviendas con fachada ventilada de composite blanco y marrón",
      desc: "Panel ligero que se trabaja en bandeja, pegado o remachado, con despieces a medida y acabados metálicos o de color.",
      puntos: ["Ligero y versátil", "Despiece a medida", "Acabados metálicos"],
    },
    {
      id: "fenolico",
      name: "Fenólico HPL",
      image: "/photo/obra-fenolico-verde-amarillo.webp",
      alt: "Obra de VentiX: nave industrial con fachada ventilada de panel fenólico verde y amarillo",
      desc: "Panel compacto muy resistente a la humedad y a los impactos, en colores lisos y acabados tipo madera.",
      puntos: ["Resistente a la humedad", "Acabado tipo madera", "Poco mantenimiento"],
    },
    {
      id: "chapa",
      name: "Chapa",
      image: "/photo/obra-chapa-blanco-negro.webp",
      alt: "Obra de VentiX: edificio blanco y negro con fachada ventilada de chapa",
      desc: "Chapa grecada, lisa o perforada para naves y edificios singulares, con un aspecto industrial y actual.",
      puntos: ["Aspecto industrial", "Perforada o grecada", "Para naves y edificios singulares"],
    },
    {
      id: "fibrocemento",
      name: "Fibrocemento",
      image: "/photo/obra-fibrocemento-blanco.webp",
      alt: "Obra de VentiX: bloque largo de viviendas con fachada ventilada de fibrocemento blanco",
      desc: "Placas de fibrocemento de gran formato, con acabado mate y despiece regular. Muy usado en bloques de viviendas y rehabilitación.",
      puntos: ["Gran formato", "Acabado mate", "Despiece regular"],
    },
    {
      id: "dekton",
      name: "Dekton",
      image: "/photo/obra-dekton-blanco-negro-2027.webp",
      alt: "Obra de VentiX: bloque de viviendas blanco y negro con fachada ventilada de Dekton",
      desc: "Superficie ultracompacta de gran formato, muy resistente y con acabados tipo piedra, hormigón o color liso.",
      puntos: ["Gran formato", "Muy resistente", "Acabado tipo piedra"],
    },
  ] as const;
  const [activo, setActivo] = useState<(typeof acabados)[number]["id"]>("ceramica");
  const actual = acabados.find((a) => a.id === activo) ?? acabados[0];
  return (
    <section id="acabados" className="py-14 lg:py-20 bg-[#050d1f] text-white border-t border-border scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-8 lg:mb-10">
          <h2 className="section-title mb-4 text-white">
            Elija el acabado
            <span className="block text-[#e3bc45]">de su fachada</span>
          </h2>
          <p className="text-white/75 leading-relaxed">
            Toque cada material para ver cómo queda. Montamos sistemas Favemanc, Faveker, Buchtal, Louvelia, STACBOND y Fundermax; si su proyecto lleva otro, consúltenos.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Materiales de acabado">
          {acabados.map((a) => (
            <button
              key={a.id}
              type="button"
              role="tab"
              aria-selected={activo === a.id}
              onClick={() => setActivo(a.id)}
              className={`rounded-full px-5 py-2.5 font-headline text-lg uppercase tracking-wide transition-colors ${
                activo === a.id
                  ? "bg-[#c9a227] text-[#050d1f]"
                  : "border border-[#c9a227]/50 text-white hover:border-[#e3bc45] hover:text-[#e3bc45]"
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-stretch">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden rounded-[24px] border border-[#c9a227]/40">
            <Image key={actual.id} src={actual.image} alt={actual.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-center" />
          </div>
          <div className="rounded-[24px] border border-border bg-[#0a1730] p-6 lg:p-8 flex flex-col justify-center">
            <h3 className="font-headline text-3xl uppercase text-[#e3bc45] mb-3">{actual.name}</h3>
            <p className="text-white/80 leading-relaxed mb-6">{actual.desc}</p>
            <ul className="space-y-3">
              {actual.puntos.map((punto) => (
                <li key={punto} className="flex items-center gap-3 text-white/85">
                  <CheckCircle className="h-6 w-6 shrink-0 text-[#e3bc45]" weight="duotone" />
                  {punto}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}


function ConstructorasBanner() {
  return (
    <section className="py-14 lg:py-16 bg-accent overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center gap-8">
        <div className="min-w-0 flex-1">
          <h2 className="font-headline text-[clamp(1.75rem,3.5vw,2.75rem)] uppercase text-white leading-tight mb-4">
            Mano de obra para constructoras
          </h2>
          <p className="text-white/85 max-w-2xl leading-relaxed">
            Cuadrilla propia y especializada en composite, cerámica, fenólico, chapa, fibrocemento y Dekton.
            Presupuesto de mano de obra por m² y metros lineales, con lo que incluye y lo
            que no, bien claro desde el principio.
          </p>
        </div>
        <Link href="/para-constructoras" className="btn-white shrink-0 self-start lg:self-center">
          Ver cómo trabajamos
        </Link>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section
      id="empresa"
      className="py-14 lg:py-20 bg-white border-t border-border scroll-mt-24 lg:scroll-mt-28"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-stretch">
          <div className="relative rounded-[24px] overflow-hidden min-h-[340px] lg:min-h-full order-1 lg:order-none">
            <Image
              src={EMPRESA_IMAGE}
              alt="Equipo de VentiX montando una fachada ventilada"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050d1f]/95 via-[#050d1f]/55 to-[#050d1f]/10" />
            <div className="absolute inset-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-end text-white">
              <span className="font-headline text-6xl leading-none opacity-40 mb-2">&rdquo;</span>
              <blockquote className="font-headline text-[clamp(1.125rem,2vw,1.5rem)] uppercase leading-tight max-w-md">
                Solo hacemos fachadas ventiladas. Esa especialización se nota en el replanteo,
                en los remates y en cómo queda la obra al entregarla.
              </blockquote>
            </div>
          </div>

          <div>
            <h2 className="section-title mb-4">
              Quiénes
              <span className="block text-accent">somos</span>
            </h2>
            <p className="text-muted leading-relaxed mb-8 lg:mb-10">
              VentiX S. Coop es una cooperativa de Pamplona especializada en el montaje y la
              rehabilitación de fachadas ventiladas, con cuadrilla propia, para constructoras,
              comunidades de propietarios y promotores.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}

function TechnicalContent() {
  const services = [
    {
      icon: Eye,
      title: "Estudio y diagnóstico",
      desc: "Revisamos el edificio, los planos y el estado de la fachada existente para definir la solución: sistema, aislamiento y acabado que mejor encajan en cada caso.",
    },
    {
      icon: PaintRoller,
      title: "Elección de materiales",
      desc: "Composite, cerámica, fenólico, chapa, fibrocemento o Dekton, con sus colores y despieces. Le orientamos según el edificio, el uso y el presupuesto, y lo dejamos claro por escrito.",
    },
    {
      icon: Ruler,
      title: "Replanteo y medición",
      desc: "Comprobamos planos, cotas y niveles sobre el terreno y preparamos el despiece antes de montar la primera pieza.",
    },
    {
      icon: Stack,
      title: "Subestructura y aislamiento",
      desc: "Ménsulas, perfilería y aislamiento exterior colocados a plomo y a nivel: de ahí depende que el acabado quede bien.",
    },
    {
      icon: HardHat,
      title: "Revestimiento y remates",
      desc: "Colocación del acabado y remate de huecos, esquinas, recercados, vierteaguas, albardillas y encuentros con cubierta y planta baja.",
    },
    {
      icon: ShieldCheck,
      title: "Supervisión y entrega",
      desc: "Control de niveles, juntas y remates durante el montaje, obra documentada por fases y garantía escrita en la mano de obra.",
    },
  ] as const;


  return (
    <section id="servicios" className="py-14 lg:py-20 bg-white border-t border-border scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <h2 className="section-title mb-4">
          Qué
          <span className="block text-accent">hacemos</span>
        </h2>
        <p className="text-muted leading-relaxed max-w-3xl mb-12 lg:mb-16">
          Del replanteo al último remate, con el mismo equipo y un único interlocutor.
          Así se evitan esperas, solapes y responsabilidades diluidas entre gremios.
        </p>

        <div className="grid gap-y-12 sm:grid-cols-2 lg:grid-cols-3 md:gap-x-8 lg:gap-x-10 ">
          {services.map(({ title, desc, icon: Icon }) => (
            <div key={title} className="relative">
              <Icon className="w-12 h-12 text-accent mb-5" weight="duotone" />
              <h3 className="font-headline text-2xl uppercase leading-tight mb-3">{title}</h3>
              <p className="text-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function BenefitsSection() {
  const benefits = [
    {
      icon: Leaf,
      title: "Ahorro energético",
      desc: "El aislamiento continuo por el exterior reduce las pérdidas de calor y el gasto en calefacción y refrigeración.",
    },
    {
      icon: ThermometerSimple,
      title: "Confort todo el año",
      desc: "En invierno el edificio conserva mejor el calor y en verano la cámara ventilada limita el sobrecalentamiento.",
    },
    {
      icon: CloudRain,
      title: "Protección frente a la lluvia",
      desc: "El revestimiento exterior protege el muro de la lluvia directa y del sol, alargando la vida de la fachada existente.",
    },
    {
      icon: Drop,
      title: "Menos humedades y condensaciones",
      desc: "La cámara de aire ventilada ayuda a evacuar la humedad y reduce el riesgo de condensaciones en el interior.",
    },
    {
      icon: SpeakerSlash,
      title: "Aislamiento acústico",
      desc: "El conjunto de aislamiento, cámara de aire y revestimiento atenúa el ruido exterior y mejora el descanso.",
    },
    {
      icon: Wrench,
      title: "Durabilidad y poco mantenimiento",
      desc: "Sistema por piezas, revisable y reparable: si una placa se daña, se sustituye sin rehacer toda la fachada.",
    },
    {
      icon: Sparkle,
      title: "Mejora estética y revalorización",
      desc: "El edificio estrena imagen con acabados actuales y gana valor, tanto para vender como para alquilar.",
    },
    {
      icon: HouseLine,
      title: "Obra sin desalojar viviendas",
      desc: "En rehabilitación se trabaja desde el exterior, sin entrar en las viviendas y con mucha menos molestia para los vecinos.",
    },
  ] as const;

  return (
    <section id="beneficios" className="py-14 lg:py-20 bg-white border-t border-border scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-8 lg:mb-10">
          <h2 className="section-title mb-4">
            Beneficios de la
            <span className="block text-accent">fachada ventilada</span>
          </h2>
          <p className="text-muted leading-relaxed">
            Aislamiento exterior, cámara de aire y un revestimiento nuevo: un solo sistema
            que mejora el confort, protege el edificio y renueva su imagen.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {benefits.map(({ title, desc, icon: Icon }) => (
            <article
              key={title}
              className="rounded-[24px] border border-border bg-[#0a1730] p-6 transition-colors hover:border-accent/40"
            >
              <Icon className="w-11 h-11 text-accent mb-4" weight="duotone" />
              <h3 className="font-headline text-lg uppercase text-accent leading-tight mb-2">
                {title}
              </h3>
              <p className="text-base text-muted leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoSection() {
  const videos = [
    { material: "Composite en bandeja", id: "vhDz-4DaDPs", fuente: "STACBOND" },
    { material: "Composite pegado", id: "6FIfBFHE5S0", fuente: "Bostik Paneltack" },
    { material: "Composite remachado", id: "xtqWtAJKmpg", fuente: "STACBOND" },
    { material: "Cerámica", id: "aUjVJeC5AMg", fuente: "EXAGRES" },
    { material: "Fenólico", id: "0RiHQ5RxCT0", fuente: "Fundermax (en inglés)" },
    { material: "Chapa", id: "4AYfTP9Ra8g", fuente: "Xavi Díaz" },
  ] as const;
  const [activo, setActivo] = useState<string | null>(null);

  return (
    <section id="video" className="py-14 lg:py-20 bg-[#050d1f] text-white scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-8 lg:mb-10">
          <h2 className="section-title mb-4 text-white">
            Cómo se monta
            <span className="block text-[#e3bc45]">una fachada ventilada</span>
          </h2>
          <p className="text-white/75 leading-relaxed">
            Replanteo, subestructura, aislamiento, cámara de aire y revestimiento final.
            Vea el proceso paso a paso en vídeo, con un ejemplo de montaje por cada sistema:
            composite en bandeja, pegado y remachado, cerámica, fenólico, chapa, fibrocemento y Dekton.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
          {videos.map(({ material, id, fuente }) => (
            <article key={id} className="min-w-0">
              <h3 className="font-headline text-xl uppercase text-[#e3bc45] mb-3">
                {material}
                <span className="ml-2 text-sm normal-case tracking-normal text-white/50">
                  Vídeo: {fuente}
                </span>
              </h3>
              <div className="relative aspect-video overflow-hidden rounded-[20px] border border-[#c9a227]/40 bg-black/40 shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
                {activo === id ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                    title={`Vídeo: cómo se monta una fachada ventilada de ${material.toLowerCase()}`}
                    className="absolute inset-0 h-full w-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setActivo(id)}
                    aria-label={`Reproducir vídeo de montaje de fachada ventilada de ${material.toLowerCase()}`}
                    className="group absolute inset-0 h-full w-full cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 bg-[#050d1f]/35 transition-colors group-hover:bg-[#050d1f]/20" />
                    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#c9a227] shadow-lg transition-transform group-hover:scale-105">
                      <span className="ml-1 border-y-[10px] border-l-[16px] border-y-transparent border-l-[#050d1f]" />
                    </span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm text-white/50">
          Vídeos de fabricantes y profesionales del sector, a modo ilustrativo del sistema de
          montaje. El sistema concreto de cada obra se define en proyecto.
        </p>
      </div>
    </section>
  );
}

function RehabilitationSection() {
  return (
    <section id="rehabilitacion" className="py-14 lg:py-20 bg-white border-t border-border scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <h2 className="section-title mb-4">
          Rehabilitación
          <span className="block text-accent">de fachadas</span>
        </h2>
        <p className="text-muted leading-relaxed max-w-2xl mb-8 lg:mb-10">
          Para comunidades de propietarios y edificios existentes que necesitan aislar,
          renovar su imagen o resolver humedades y filtraciones. El sistema se monta sobre
          la fachada actual, sin demoler el muro y trabajando desde el exterior, con mucha
          menos molestia para los vecinos.
        </p>

      </div>
    </section>
  );
}

function BeforeAfterSection() {
  return (
    <section id="antes-despues" className="py-14 lg:py-20 bg-white border-t border-border scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8 lg:mb-10">
          <h2 className="section-title mb-4">
            El mismo edificio,
            <span className="block text-accent">antes y después</span>
          </h2>
          <p className="text-muted leading-relaxed">
            Obras de VentiX. Arrastre sobre la foto o toque Antes y Después, las veces que quiera.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {BEFORE_AFTER_PROJECTS.map((project) => (
            <article key={project.id} className="min-w-0">
              <BeforeAfterSlider
                before={project.before}
                after={project.after}
                title={project.title}
              />
              <p className="mt-4 text-sm uppercase tracking-wide text-accent font-medium">{project.tipo}</p>
              <p className="mt-1 leading-relaxed">
                <strong className="font-headline text-xl uppercase text-white">{project.title}</strong>{" "}
                <span className="text-muted">{project.desc}</span>
              </p>
              <p className="mt-2 text-base text-muted leading-relaxed">{project.trabajo}</p>
              <ul className="mt-3 space-y-1.5">
                {project.detalles.map((detalle) => (
                  <li key={detalle} className="flex items-start gap-2 text-sm text-muted">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" weight="duotone" />
                    {detalle}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkGallery() {
  return (
    <section id="proyectos" className="py-14 lg:py-20 bg-white border-t border-border scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 lg:gap-8 mb-8">
          <div className="max-w-2xl">
            <h2 className="section-title mb-3">
              <span className="text-accent">Obras</span>
              <span className="block">realizadas</span>
            </h2>
            <p className="text-muted leading-relaxed">
              Fotografías de obras reales ejecutadas por nuestra cuadrilla.
            </p>
          </div>
          <Link
            href="/galeria"
            className="btn-primary w-full sm:w-auto lg:flex-shrink-0 self-start lg:self-auto"
          >
            Ver galería completa
          </Link>
        </div>

        <ProjectGalleryGrid limit={GALLERY_PREVIEW_COUNT} variant="compact" />

        <p className="mt-5 text-base text-muted">
          {GALLERY_PREVIEW_COUNT} de {PROJECT_PHOTOS.length} fotografías en la galería
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "¿Qué necesitan para preparar un presupuesto?",
      a: "Envíenos por WhatsApp la dirección, 1–2 fotos de la fachada, la altura o el número de plantas y si es obra nueva o rehabilitación. Si tiene planos, mejor todavía. Con eso le preparamos una primera valoración; el presupuesto cerrado se confirma tras ver la obra.",
    },
    {
      q: "¿Trabajan solo la mano de obra o también el suministro?",
      a: "Según el proyecto: para constructoras solemos trabajar la mano de obra de montaje, y en otros casos podemos valorar suministro y montaje. Se lo dejamos claro por escrito en cada presupuesto.",
    },
    {
      q: "¿Trabajan fuera de Navarra?",
      a: "Trabajamos en Navarra y alrededores. Para obras de mayor volumen fuera de esa zona, consúltenos disponibilidad.",
    },
  ];

  return (
    <section id="faq" className="py-14 lg:py-20 bg-white border-t border-border scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[760px] mx-auto px-4 sm:px-6">
        <h2 className="section-title text-center mb-10">Preguntas frecuentes</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="trust-card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-panel-${i}`}
                className="flex items-center justify-between w-full text-left"
              >
                <span className="font-medium pr-4 text-base">{faq.q}</span>
                <CaretDown
                  className={`w-5 h-5 text-muted flex-shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === i && (
                <p id={`faq-panel-${i}`} className="text-base text-muted mt-4 leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function LayerDiagram() {
  const layers = [
    { n: 1, title: "Muro / soporte", desc: "La fachada existente o el cerramiento sobre el que se ancla todo el sistema." },
    { n: 2, title: "Subestructura", desc: "Ménsulas y perfiles de aluminio replanteados a plomo y a nivel." },
    { n: 3, title: "Aislamiento y cámara de aire", desc: "Aislamiento exterior continuo y cámara ventilada que evacua la humedad." },
    { n: 4, title: "Revestimiento exterior", desc: "Composite, cerámica, fenólico, chapa, fibrocemento o Dekton, con todos los remates cerrados." },
  ] as const;
  const badge = (x: number, y: number, n: number) => (
    <g key={n}>
      <circle cx={x} cy={y} r="24" fill="#050d1f" stroke="#c9a227" strokeWidth="3" />
      <text x={x} y={y + 8} textAnchor="middle" fontSize="26" fontWeight="700" fill="#f5eedd">{n}</text>
    </g>
  );
  return (
    <section id="capas" className="py-14 lg:py-20 bg-[#050d1f] text-white border-t border-border scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-8 lg:mb-10">
          <h2 className="section-title mb-4 text-white">
            Así se monta
            <span className="block text-[#e3bc45]">una fachada ventilada</span>
          </h2>
          <p className="text-white/75 leading-relaxed">
            Cuatro capas que trabajan juntas: soporte, subestructura, aislamiento con su
            cámara de aire ventilada y el revestimiento final.
          </p>
        </div>
        <div className="rounded-[24px] border border-[#c9a227]/40 bg-[#08142b] p-4 sm:p-8">
          <svg viewBox="0 0 800 500" role="img" aria-label="Diagrama por capas de una fachada ventilada: 1 muro, 2 subestructura, 3 aislamiento y cámara de aire, 4 revestimiento exterior" className="w-full h-auto">
            {/* 1 muro */}
            <polygon points="60,150 200,105 200,405 60,450" fill="#5b6b82" />
            <polygon points="60,150 92,118 232,73 200,105" fill="#7d8da3" />
            <polygon points="200,105 232,73 232,373 200,405" fill="#46536a" />
            {[210, 270, 330, 390].map((y) => (
              <line key={y} x1="62" y1={y} x2="198" y2={y - 44} stroke="#46536a" strokeWidth="3" />
            ))}
            {/* ménsulas */}
            {[180, 270, 360].map((y) => (
              <polygon key={y} points={`200,${y} 268,${y - 22} 268,${y - 6} 200,${y + 16}`} fill="#aeb9c9" />
            ))}
            {/* 3 aislamiento */}
            <polygon points="330,132 470,87 470,387 330,432" fill="#d9b26a" />
            <polygon points="330,132 362,100 502,55 470,87" fill="#e8c98a" />
            <polygon points="470,87 502,55 502,355 470,387" fill="#bd9448" />
            {/* 2 perfiles verticales */}
            {[268, 400, 532].map((x) => (
              <g key={x}>
                <polygon points={`${x},128 ${x + 20},121 ${x + 20},421 ${x},428`} fill="#c7d0dd" />
                <polygon points={`${x + 20},121 ${x + 34},108 ${x + 34},408 ${x + 20},421`} fill="#8fa0b5" />
              </g>
            ))}
            {/* flechas cámara de aire */}
            {[448, 492].map((x) => (
              <g key={x} stroke="#5db2ff" strokeWidth="5" strokeDasharray="10 9" fill="none">
                <line x1={x} y1="400" x2={x} y2="150" />
                <polyline points={`${x - 11},168 ${x},146 ${x + 11},168`} strokeDasharray="none" />
              </g>
            ))}
            {/* 4 revestimiento */}
            <polygon points="580,118 720,73 720,373 580,418" fill="#efe3c8" />
            <polygon points="580,118 612,86 752,41 720,73" fill="#f7efdb" />
            <polygon points="720,73 752,41 752,341 720,373" fill="#d8c9a4" />
            {[193, 268, 343].map((y) => (
              <line key={y} x1="582" y1={y} x2="718" y2={y - 44} stroke="#c9b98f" strokeWidth="3" />
            ))}
            <line x1="650" y1="96" x2="650" y2="396" stroke="#c9b98f" strokeWidth="3" />
            {badge(130, 330, 1)}
            {badge(278, 270, 2)}
            {badge(415, 385, 3)}
            {badge(650, 245, 4)}
          </svg>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mt-6">
          {layers.map(({ n, title, desc }) => (
            <article key={n} className="rounded-[20px] border border-border bg-[#0a1730] p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c9a227] font-headline text-xl text-[#050d1f] mb-3">{n}</span>
              <h3 className="font-headline text-lg uppercase text-[#e3bc45] leading-tight mb-2">{title}</h3>
              <p className="text-base text-white/75 leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkZoneMap() {
  const cities = [
    { name: "Bilbao", x: 185, y: 185, anchor: "end" },
    { name: "Donostia", x: 345, y: 150, anchor: "start" },
    { name: "Vitoria-Gasteiz", x: 245, y: 255, anchor: "end" },
    { name: "Estella", x: 350, y: 330, anchor: "start" },
    { name: "Logroño", x: 275, y: 385, anchor: "end" },
    { name: "Tudela", x: 405, y: 465, anchor: "start" },
    { name: "Huesca", x: 585, y: 425, anchor: "start" },
    { name: "Soria", x: 285, y: 500, anchor: "end" },
    { name: "Zaragoza", x: 490, y: 530, anchor: "start" },
  ] as const;
  return (
    <section id="zona" className="py-14 lg:py-20 bg-[#050d1f] text-white border-t border-border scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <h2 className="section-title mb-4 text-white">
            Zona
            <span className="block text-[#e3bc45]">de trabajo</span>
          </h2>
          <p className="text-white/80 leading-relaxed max-w-xl">
            Trabajamos en <strong className="text-white">Navarra y alrededores</strong>, con base en
            Pamplona. Si su obra es de mayor volumen y queda más lejos, consúltenos.
          </p>
        </div>
        <svg viewBox="0 0 800 600" role="img" aria-label="Mapa esquemático de la zona de trabajo: Pamplona, Navarra y alrededores, con Bilbao, Donostia, Vitoria-Gasteiz, Estella, Logroño, Tudela, Huesca, Soria y Zaragoza" className="w-full h-auto max-w-[560px] mx-auto">
          <circle cx="400" cy="300" r="282" fill="#0a1730" stroke="#c9a227" strokeWidth="3" />
          <circle cx="400" cy="300" r="190" fill="none" stroke="#c9a227" strokeOpacity="0.35" strokeDasharray="4 8" />
          <circle cx="400" cy="300" r="105" fill="none" stroke="#c9a227" strokeOpacity="0.35" strokeDasharray="4 8" />
          {/* Navarra esquemática */}
          <polygon points="330,150 430,120 500,180 520,280 470,400 410,480 360,450 320,360 300,240" fill="#1d3a6b" stroke="#4a6ea8" strokeWidth="2" />
          {cities.map(({ name, x, y, anchor }) => (
            <g key={name}>
              <circle cx={x} cy={y} r="5" fill="#dbe4f2" />
              <text x={anchor === "end" ? x - 12 : x + 12} y={y + 6} textAnchor={anchor} fontSize="25" fill="#dbe4f2">{name}</text>
            </g>
          ))}
          <circle cx="410" cy="290" r="11" fill="#e3bc45" />
          <text x="432" y="302" fontSize="38" fontWeight="700" fill="#ffffff">Pamplona</text>
        </svg>
      </div>
    </section>
  );
}


function VisitCTA() {
  return (
    <section id="contacto" className="mx-4 sm:mx-6 mb-8 lg:mb-6 scroll-mt-24 lg:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto rounded-[32px] bg-accent p-8 sm:p-10 lg:p-12 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-[clamp(1.75rem,3vw,2.5rem)] uppercase leading-tight mb-4 text-white">
              Envíenos su fachada por WhatsApp
            </h2>
            <p className="text-white/85 leading-relaxed">
              Envíenos la dirección y unas fotos por WhatsApp y valoramos su fachada sin
              compromiso. Para responderle antes, incluya: dirección, 1–2 fotos, altura o
              número de plantas y si es obra nueva o rehabilitación.
            </p>
            <p className="mt-3 flex items-center gap-2 text-base text-white/85">
              <MapPin weight="fill" className="w-4 h-4 text-white flex-shrink-0" />
              Calle Río Salado 4 bajo, 31005 Pamplona · Lun–Vie 8:00–18:00
            </p>
            <a
              href={EMAIL_HREF}
              className="mt-3 flex items-center gap-2 text-base text-white/85 hover:text-white transition-colors break-all"
            >
              <EnvelopeSimple className="w-4 h-4 text-white flex-shrink-0" weight="fill" />
              {EMAIL}
            </a>
            <a
              href={INFO_EMAIL_HREF}
              className="mt-1 flex items-center gap-2 text-base text-white/85 hover:text-white transition-colors break-all"
            >
              <EnvelopeSimple className="w-4 h-4 text-white flex-shrink-0" weight="fill" />
              {INFO_EMAIL}
            </a>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:flex-shrink-0 w-full sm:w-auto">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white w-full sm:w-auto lg:min-w-[220px]"
            >
              Enviar dirección y fotos
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-[22px] rounded-[10px] border border-white/40 text-white font-medium transition-colors hover:bg-white/10 w-full sm:w-auto lg:min-w-[220px]"
            >
              <Phone weight="fill" className="w-4 h-4" />
              {PHONE}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
