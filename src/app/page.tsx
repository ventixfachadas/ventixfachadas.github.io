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
import { EMAIL, EMAIL_HREF, EMPRESA_IMAGE, WHATSAPP_HREF, GALLERY_PREVIEW_COUNT, HERO_IMAGE, PHONE, PHONE_HREF, TRUST_CENTER_IMAGE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <StatsBar />
        <ContactSideTab />
        <TrustWhy />
        <ExperienceSection />
        <TechnicalContent />
        <LayerDiagram />
        <BenefitsSection />
        <VideoSection />
        <RehabilitationSection />
        <FinishesSelector />
        <MaterialsRow />
        <ConstructorasBanner />
        <Guarantees />
        <BeforeAfterSection />
        <WorkGallery />
        <FAQ />
        <WorkZoneMap />
        <VisitCTA />
      </main>
      <SiteFooter />
      <CookieBanner />
    </>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[100svh] min-h-[680px] lg:min-h-[820px] w-full">
        <Image
          src="/photo/IMG_20260714_094930.webp"
          alt="Obra de VentiX: bloque de viviendas con fachada ventilada en tono terracota"
          fill
          sizes="100vw"
          className="object-cover object-[68%_center] sm:hidden"
          priority
        />
        <Image
          src={HERO_IMAGE}
          alt="Obra de VentiX: bloque de viviendas con fachada ventilada en tono terracota"
          fill
          sizes="100vw"
          className="hidden object-cover object-center sm:block"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050d1f]/55 via-transparent to-[#050d1f]/25 sm:bg-gradient-to-r sm:from-[#050d1f]/85 sm:via-[#050d1f]/35 sm:to-transparent" />

        <div className="absolute inset-0">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex flex-col justify-start pt-28 sm:pt-28 lg:pt-32">
            <span className="flex items-center gap-3 text-white/80 text-sm tracking-[0.22em] uppercase mb-5">
              <MapPin weight="fill" className="w-4 h-4 text-white" />
              Pamplona, Navarra
            </span>
            <h1 className="font-headline text-white text-[clamp(2.375rem,5.5vw,4.5rem)] uppercase leading-[1.03] mb-5 max-w-4xl drop-shadow-sm">
              Fachadas ventiladas montadas por especialistas
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-white/85 max-w-xl leading-relaxed">
              Montamos y rehabilitamos fachadas ventiladas de composite, cerámica, fenólico,
              chapa, fibrocemento y Dekton con cuadrilla propia. Un único interlocutor, trabajo ordenado por fases
              y 2 años de garantía en la mano de obra.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/galeria" className="btn-secondary">Ver obras realizadas</Link>
            </div>
            <p className="mt-6 text-sm text-white/75 tracking-wide">Cuadrilla propia de 22 profesionales · Navarra y alrededores</p>
          </div>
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
          desc: "22 profesionales propios, formados para trabajo en altura y especializados solo en fachadas ventiladas, sin subcontratar el montaje.",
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
      image: "/photo/obra-dekton-blanco-negro.webp",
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
            Toque cada material para ver cómo queda. El acabado concreto se define en
            proyecto, según el edificio y el presupuesto.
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
        <p className="mt-6 text-sm text-white/50">
          Fotografías de obras reales de VentiX. El acabado concreto de cada proyecto se define según el edificio y el presupuesto.
        </p>
      </div>
    </section>
  );
}


function MaterialsRow() {
  const sistemas = [
    {
      name: "Favemanc",
      tipo: "Cerámica",
      desc: "Piezas cerámicas de gran formato con fijación mecánica oculta. Acabados y relieves muy variados.",
    },
    {
      name: "Faveker",
      tipo: "Cerámica",
      desc: "Cerámica técnica para fachada ventilada, muy usada en rehabilitación de edificios de viviendas.",
    },
    {
      name: "Buchtal",
      tipo: "Cerámica",
      desc: "Cerámica arquitectónica de Agrob Buchtal, con formatos y acabados especiales para cada proyecto.",
    },
    {
      name: "Louvelia",
      tipo: "Subestructura y fijaciones",
      desc: "Sistemas de subestructura y fijación oculta que sujetan el revestimiento a la fachada.",
    },
    {
      name: "STACBOND",
      tipo: "Composite de aluminio",
      desc: "Panel composite para bandejas y placa, con despieces a medida y acabados metálicos.",
    },
    {
      name: "Fundermax",
      tipo: "Fenólico HPL",
      desc: "Panel fenólico compacto, resistente a la humedad y a los impactos, en colores y acabados tipo madera.",
    },
    {
      name: "Fibrocemento",
      tipo: "Placas de fibrocemento",
      desc: "Placas de gran formato con acabado mate, para fachadas ventiladas de viviendas y rehabilitación.",
    },
    {
      name: "Dekton",
      tipo: "Superficie ultracompacta",
      desc: "Placas de gran formato muy resistentes, con acabados tipo piedra u hormigón para fachada ventilada.",
    },
  ] as const;

  return (
    <section className="py-14 lg:py-20 bg-white border-t border-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8 lg:mb-10">
          <h2 className="section-title mb-4">
            Sistemas y materiales
            <span className="block text-accent">que montamos</span>
          </h2>
          <p className="text-muted leading-relaxed">
            Sistemas de montaje con los que trabajamos en nuestras obras. Si su proyecto
            lleva otro sistema o material, consúltenos: lo valoramos a partir de los planos.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {sistemas.map((sistema) => (
            <article
              key={sistema.name}
              className="overflow-hidden rounded-[20px] border border-border bg-[#0a1730]"
            >
              <div className="p-6">
                <p className="text-sm uppercase tracking-wide text-accent font-medium">
                  {sistema.tipo}
                </p>
                <h3 className="font-headline text-2xl uppercase mt-1 mb-2">{sistema.name}</h3>
                <p className="text-base text-muted leading-relaxed">{sistema.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted">
          En esta web solo mostramos fotografías de obras de VentiX; puede verlas en la
          galería de obras realizadas.
        </p>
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
  const points = [
    {
      title: "Protección",
      desc: "El nuevo cerramiento protege el edificio de la lluvia y del sol directo. La cámara de aire ventilada ayuda a evacuar la humedad y, junto con el aislamiento exterior, mejora el confort interior en invierno y en verano.",
    },
  ] as const;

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
              rehabilitación de fachadas ventiladas. Ejecutamos entre 20.000 y 23.000 m² de
              fachada al año con una cuadrilla propia de 22 profesionales, para constructoras,
              comunidades de propietarios y promotores.
            </p>

            <div className="border-t border-border">
              {points.map(({ title, desc }) => (
                <div key={title} className="py-5 border-b border-border">
                  <h3 className="font-headline text-xl uppercase text-accent leading-tight mb-2">
                    {title}
                  </h3>
                  <p className="text-muted leading-relaxed">{desc}</p>
                </div>
              ))}

              <div className="py-5">
                <h3 className="font-headline text-xl uppercase text-accent leading-tight mb-2 flex items-start gap-2">
                  <MapPin weight="fill" className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>Navarra y más allá</span>
                </h3>
                <p className="text-muted leading-relaxed">
                  Trabajamos en Navarra y alrededores. Para obras de mayor volumen, consúltenos disponibilidad.
                </p>
              </div>
            </div>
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
      desc: "Control de niveles, juntas y remates durante el montaje, obra documentada por fases y 2 años de garantía escrita en la mano de obra.",
    },
  ] as const;

  const montajeSteps = [
    {
      title: "Replanteo",
      desc: "Medición del paramento, marcado de ejes y cotas y preparación del despiece de placas y remates.",
    },
    {
      title: "Subestructura",
      desc: "Ménsulas y perfilería de aluminio ancladas al soporte y reguladas a plomo y a nivel, salvando los desplomes de la fachada existente.",
    },
    {
      title: "Aislamiento",
      desc: "Aislamiento continuo fijado por el exterior y cámara de aire ventilada: el aire asciende por efecto chimenea y ayuda a evacuar la humedad.",
    },
    {
      title: "Revestimiento",
      desc: "Colocación del revestimiento final —composite, cerámica, fenólico, chapa, fibrocemento o Dekton— con recercados, vierteaguas, albardillas y todos los encuentros cerrados.",
    },
  ];

  const blocks = [
    {
      id: "eficiencia",
      icon: Leaf,
      title: "Eficiencia energética",
      summary:
        "El aislamiento por el exterior y la cámara ventilada mejoran el comportamiento térmico en invierno y en verano y reducen los puentes térmicos. En rehabilitación, la obra se hace desde fuera, con mucha menos molestia para los vecinos.",
    },
    {
      id: "mejoras",
      icon: TrendUp,
      title: "Mejoras que aporta",
      summary:
        "Más confort interior, mejor protección frente a lluvia y sol y una imagen renovada del edificio, con el acabado que mejor encaje en su entorno.",
    },
    {
      id: "mantenimiento",
      icon: Wrench,
      title: "Valor técnico y mantenimiento",
      summary:
        "Sistema por piezas, revisable y reparable: si una placa se daña, se sustituye sin rehacer la fachada. El mantenimiento se limita a revisiones y limpieza del revestimiento.",
    },
  ];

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

        <div className="grid gap-y-12 sm:grid-cols-2 lg:grid-cols-3 md:gap-x-8 lg:gap-x-10 mb-16 lg:mb-20">
          {services.map(({ title, desc, icon: Icon }) => (
            <div key={title} className="relative">
              <Icon className="w-12 h-12 text-accent mb-5" weight="duotone" />
              <h3 className="font-headline text-2xl uppercase leading-tight mb-3">{title}</h3>
              <p className="text-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-accent rounded-[24px] px-6 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 text-white mb-16 lg:mb-20">
          <h2 className="font-headline text-[clamp(1.75rem,3.5vw,2.75rem)] uppercase leading-tight">
            Montaje del sistema
          </h2>
          <p className="mt-4 text-white/90 leading-relaxed max-w-3xl">
            Una fachada ventilada rinde según cómo se monte. Un replanteo preciso y una
            subestructura bien nivelada evitan piezas forzadas, juntas irregulares e incidencias
            posteriores.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mt-8 lg:mt-10">
            {montajeSteps.map(({ title, desc }, index) => (
              <div key={title}>
                <span className="w-11 h-11 rounded-full bg-white text-accent font-headline text-xl flex items-center justify-center mb-4">
                  {index + 1}
                </span>
                <h3 className="font-headline text-lg uppercase leading-tight mb-2">{title}</h3>
                <p className="text-white/85 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-14 lg:pt-16">
          <h2 className="font-headline text-[clamp(1.75rem,3.5vw,2.5rem)] uppercase leading-tight mb-8 lg:mb-10">
            Rendimiento técnico
          </h2>
          <div className="grid md:grid-cols-3 gap-4 lg:gap-5">
            {blocks.map(({ id, title, summary, icon: Icon }) => (
              <article
                key={id}
                id={id}
                className="flex flex-col rounded-[24px] border border-border bg-white p-6 lg:p-7 scroll-mt-24 lg:scroll-mt-28 transition-colors hover:border-accent/40"
              >
                <Icon className="w-12 h-12 text-accent mb-5" weight="duotone" />
                <h3 className="font-headline text-xl uppercase text-accent leading-tight mb-3">
                  {title}
                </h3>
                <p className="text-base text-muted leading-relaxed">{summary}</p>
              </article>
            ))}
          </div>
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
  const services = [
    {
      icon: ThermometerSimple,
      title: "Aislamiento térmico",
      desc: "Aislamiento por el exterior para mejorar el confort y reducir el gasto de calefacción y refrigeración.",
    },
    {
      icon: PaintRoller,
      title: "Renovación estética",
      desc: "Nueva imagen para el edificio, con acabados actuales y duraderos a elegir.",
    },
    {
      icon: Drop,
      title: "Patologías de humedad",
      desc: "La cámara ventilada ayuda a evacuar la humedad, protege el muro de la lluvia directa y ataca las filtraciones y condensaciones de la envolvente.",
    },
    {
      icon: Wind,
      title: "Fachadas ventiladas",
      desc: "Sistema completo sobre la fachada existente, adaptado al soporte: subestructura regulable, aislamiento, cámara de aire y revestimiento nuevo.",
    },
  ] as const;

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

        <div className="grid sm:grid-cols-2 gap-4 lg:gap-5">
          {services.map(({ title, desc, icon: Icon }) => (
            <article
              key={title}
              className="flex gap-4 lg:gap-5 rounded-[24px] border border-border bg-white p-6 lg:p-7 transition-colors hover:border-accent/40"
            >
              <Icon className="w-10 h-10 text-accent shrink-0" weight="duotone" />
              <div className="min-w-0">
                <h3 className="font-headline text-xl uppercase text-accent leading-tight mb-2">
                  {title}
                </h3>
                <p className="text-base text-muted leading-relaxed">{desc}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 flex items-center gap-2 text-base text-muted">
          <MapPin weight="fill" className="w-4 h-4 text-accent shrink-0" />
          Navarra y alrededores
        </p>
      </div>
    </section>
  );
}

function Guarantees() {
  const items = [
    {
      icon: ShieldCheck,
      title: "2 años de garantía",
      desc: "Garantía escrita de 2 años en la mano de obra de montaje.",
    },
    {
      icon: Medal,
      title: "Cuadrilla propia",
      desc: "22 profesionales especializados, sin subcontratar el montaje.",
    },
    {
      icon: Eye,
      title: "Supervisión en obra",
      desc: "Control de replanteo, niveles y remates en cada fase del montaje.",
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <h2 className="section-title text-center mb-12 lg:mb-14">
          Nuestras
          <span className="block text-accent">garantías</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
          {items.map(({ title, desc, icon: Icon }) => (
            <article
              key={title}
              className="flex flex-col items-center text-center px-6 lg:px-10"
            >
              <Icon className="w-12 h-12 text-accent mb-5" weight="duotone" />
              <h3 className="font-headline text-xl uppercase leading-tight mb-2">{title}</h3>
              <p className="text-muted leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterSection() {
  return (
    <section className="py-14 lg:py-20 bg-white border-t border-border">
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
    <section id="proyectos" className="py-14 lg:py-20 bg-white border-t border-border">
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
      q: "¿Qué es una fachada ventilada?",
      a: "Es un cerramiento formado por subestructura de aluminio, aislamiento exterior, una cámara de aire ventilada y el revestimiento final (composite, cerámica, fenólico, chapa, fibrocemento o Dekton). La cámara ayuda a evacuar la humedad y mejora el comportamiento térmico del edificio.",
    },
    {
      q: "¿Qué materiales utilizáis?",
      a: "Composite de aluminio, cerámica, panel fenólico, chapa, fibrocemento y Dekton, además de subestructura, aislamiento y remates. La elección depende del proyecto, del presupuesto y del acabado buscado.",
    },
    {
      q: "¿Cuánto mejora la eficiencia energética?",
      a: "El aislamiento exterior continuo reduce las pérdidas de calor en invierno y la cámara ventilada limita el sobrecalentamiento en verano. La mejora concreta depende del estado actual del edificio y del espesor de aislamiento.",
    },
    {
      q: "¿Realizáis rehabilitación de fachadas?",
      a: "Sí. Es una de nuestras especialidades: aislamiento exterior, renovación estética y solución de humedades en edificios existentes, trabajando desde fuera y con poca molestia para los vecinos.",
    },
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
    <section id="faq" className="py-14 lg:py-20 bg-white border-t border-border">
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

function StatsBar() {
  const stats = [
    { value: "22", label: "profesionales en cuadrilla propia" },
    { value: "2 años", label: "de garantía en la mano de obra" },
    { value: "20.000–23.000 m²", label: "de fachada ejecutados al año" },
  ] as const;
  return (
    <section aria-label="Cifras de VentiX" className="bg-[#f5eedd] text-[#050d1f]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 lg:py-10 grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
        {stats.map(({ value, label }, i) => (
          <div key={label} className={i === 2 ? "col-span-2 lg:col-span-1" : ""}>
            <p className="font-headline text-[clamp(2.25rem,5vw,3.75rem)] leading-none">{value}</p>
            <p className="mt-1 text-[#33415c] leading-snug">{label}</p>
          </div>
        ))}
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
          <div className="mt-8 flex flex-col gap-3 max-w-xl">
            <a href={PHONE_HREF} className="flex items-center justify-center gap-2 rounded-[10px] bg-[#c9a227] px-6 py-4 font-headline text-xl uppercase tracking-wide text-[#050d1f] hover:bg-[#e3bc45] transition-colors">
              <Phone className="h-5 w-5" weight="fill" />
              Llamar al {PHONE}
            </a>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-[10px] border border-[#f5eedd]/70 px-6 py-4 font-headline text-xl uppercase tracking-wide text-[#f5eedd] hover:border-[#e3bc45] hover:text-[#e3bc45] transition-colors">
              <WhatsappLogo className="h-6 w-6" weight="fill" />
              Escribir por WhatsApp
            </a>
          </div>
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
  const canales = [
    {
      icon: Phone,
      title: "Llamada",
      desc: "Para contar su caso y resolver dudas en el momento: tipo de edificio, plazos y qué solución encaja.",
      href: PHONE_HREF,
      cta: PHONE,
    },
    {
      icon: WhatsappLogo,
      title: "WhatsApp",
      desc: "El canal más rápido para enviar dirección, fotos de la fachada y medidas aproximadas y pedir la primera valoración.",
      href: WHATSAPP_HREF,
      cta: "Escribir por WhatsApp",
    },
    {
      icon: EnvelopeSimple,
      title: "Correo",
      desc: "Para enviar planos, mediciones y documentación de la obra, sobre todo en presupuestos para constructoras.",
      href: EMAIL_HREF,
      cta: EMAIL,
    },
  ] as const;
  return (
    <section className="mx-4 sm:mx-6 mb-8 lg:mb-6">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-3 gap-4 lg:gap-5 mb-6">
        {canales.map(({ icon: Icon, title, desc, href, cta }) => (
          <article key={title} className="rounded-[24px] border border-border bg-[#0a1730] p-6">
            <Icon className="w-10 h-10 text-accent mb-4" weight="duotone" />
            <h3 className="font-headline text-xl uppercase text-accent leading-tight mb-2">{title}</h3>
            <p className="text-base text-muted leading-relaxed mb-4">{desc}</p>
            <a href={href} {...(title === "WhatsApp" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-medium text-white hover:text-[#e3bc45] transition-colors break-all">
              {cta}
            </a>
          </article>
        ))}
      </div>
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
              className="mt-2 inline-flex items-center gap-2 text-base text-white/85 hover:text-white transition-colors break-all"
            >
              <EnvelopeSimple className="w-4 h-4 text-white flex-shrink-0" weight="fill" />
              {EMAIL}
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
