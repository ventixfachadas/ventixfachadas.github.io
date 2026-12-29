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
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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
        <ContactSideTab />
        <TrustWhy />
        <ExperienceSection />
        <TechnicalContent />
        <RehabilitationSection />
        <MaterialsRow />
        <ConstructorasBanner />
        <Guarantees />
        <BeforeAfterSection />
        <WorkGallery />
        <FAQ />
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
          src="/photo/hero-edificio-azul-dorado-movil.jpg"
          alt="Edificio moderno con fachada ventilada azul oscuro y luces doradas"
          fill
          sizes="100vw"
          className="object-cover object-[68%_center] sm:hidden"
          priority
        />
        <Image
          src={HERO_IMAGE}
          alt="Edificio moderno con fachada ventilada azul oscuro y luces doradas"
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
              Su fachada ventilada, montada por especialistas
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-white/85 max-w-xl leading-relaxed">
              En VentiX solo hacemos fachadas ventiladas —composite, cerámica, fenólico y
              chapa— y las montamos con cuadrilla propia. Así su obra avanza sin esperas,
              con un único interlocutor y 2 años de garantía en la mano de obra.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="btn-white">Hablar con VentiX</a>
              <Link href="/galeria" className="btn-secondary">Ver obras realizadas</Link>
            </div>
            <p className="mt-6 text-sm text-white/75 tracking-wide">Cuadrilla propia · Respuesta en 24 horas · Pamplona y 150 km a la redonda</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSideTab() {
  const [open, setOpen] = useState(false);
  const benefits = [
    { icon: Receipt, text: "Presupuesto gratuito y sin compromiso" },
    { icon: ChatCircleDots, text: "Respuesta en 24 horas" },
    { icon: Buildings, text: "Diagnóstico inicial en su edificio" },
  ] as const;

  return (
    <div className="fixed right-0 top-[32%] z-50 flex items-start">
      {open ? (
        <div className="w-[min(85vw,340px)] rounded-l-[24px] border border-r-0 border-[#c9a227]/50 bg-[#050d1f] p-6 text-white shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
          <h2 className="font-headline text-2xl uppercase leading-tight mb-2">
            Cuéntenos su obra y le respondemos en 24 horas
          </h2>
          <p className="text-white/75 text-sm leading-relaxed mb-5">
            Cuéntenos su edificio y le orientamos sobre la mejor solución de fachada ventilada para su caso.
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
          <div className="mt-5 flex items-center gap-2 text-sm text-white/70">
            <Clock className="h-4 w-4 text-[#e3bc45]" />
            Lun–Vie: 8:00–18:00
          </div>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="btn-white mt-6 w-full text-center">
            Escribir por WhatsApp
          </a>
        </div>
      ) : null}
      <div className="flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Cerrar contacto" : "Abrir contacto"}
          className="rounded-l-[10px] bg-[#c9a227] px-3 py-1.5 font-headline text-sm uppercase tracking-[0.14em] text-[#050d1f] shadow-[0_10px_30px_rgba(0,0,0,0.35)] [writing-mode:vertical-rl] hover:bg-[#e3bc45] transition-colors"
        >
          Contacto
        </button>
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          className="mr-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:bg-[#1eb85a] transition-colors"
        >
          <WhatsappLogo className="h-6 w-6" weight="fill" />
        </a>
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
          title: "Materiales certificados",
          desc: "Sistemas que garantizan durabilidad y rendimiento térmico del edificio.",
        },
        {
          icon: Clock,
          title: "Plazos cumplidos",
          desc: "Entregamos cada fase del proyecto en los tiempos acordados.",
        },
      ]}
      rightCards={[
        {
          icon: Truck,
          title: "Servicio integral",
          desc: "Desde el estudio técnico hasta la entrega: diseño, suministro e instalación.",
        },
        {
          icon: HardHat,
          title: "Equipo propio",
          desc: "Montaje con personal especializado en fachadas ventiladas.",
        },
      ]}
      spotlightImage={TRUST_CENTER_IMAGE}
      spotlightAlt="Rehabilitación de fachada ventilada en Navarra"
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

function MaterialsRow() {
  const materials = [
    {
      name: "Cerámica",
      desc: "Tipologías y sistemas de montaje con acabado duradero y gran variedad estética.",
    },
    {
      name: "Composite",
      desc: "Paneles ligeros de alto rendimiento, estables y de fácil mantenimiento.",
    },
    {
      name: "Fenólico",
      desc: "Paneles compactos con excelente comportamiento higrotérmico y dimensional.",
    },
    {
      name: "Chapa",
      desc: "Remates metálicos y soluciones técnicas para cerramientos y detalles de fachada.",
    },
  ] as const;

  return (
    <section className="py-14 lg:py-20 bg-white border-t border-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8 lg:mb-10">
          <h2 className="section-title mb-4">
            Materiales y acabados
            <span className="block text-accent">con los que trabajamos</span>
          </h2>
          <p className="text-muted leading-relaxed">
            Montaje de fachadas ventiladas desde Pamplona en Navarra y alrededores (150 km),
            con distintos acabados: tipologías y sistemas de cerámica y composite, paneles
            fenólicos y remates en chapa.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 border-t border-border">
          {materials.map((material) => (
            <article
              key={material.name}
              className="flex items-start gap-4 py-6 border-b border-border sm:odd:pr-8 sm:even:pl-8 sm:even:border-l"
            >
              <CheckCircle className="w-6 h-6 text-accent shrink-0 mt-1" weight="fill" />
              <div className="min-w-0">
                <h3 className="font-headline text-2xl uppercase mb-1.5">{material.name}</h3>
                <p className="text-base text-muted leading-relaxed">{material.desc}</p>
              </div>
            </article>
          ))}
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
            Cuadrilla propia y especializada para montar su fachada ventilada sin parar su obra:
            composite, cerámica, fenólico y chapa. Presupuesto de mano de obra en 48 horas,
            por m² y metros lineales.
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
      desc: "La fachada envolvente protege la fachada original contra el calor, el frío y las lluvias. Gracias a su cámara de aire, se mantiene seco el interior y cumple con la función del aislamiento, manteniendo en su casa una temperatura constante.",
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
              alt="Equipo de VentiX instalando una fachada ventilada en Navarra"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050d1f]/95 via-[#050d1f]/55 to-[#050d1f]/10" />
            <div className="absolute inset-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-end text-white">
              <span className="font-headline text-6xl leading-none opacity-40 mb-2">&rdquo;</span>
              <blockquote className="font-headline text-[clamp(1.125rem,2vw,1.5rem)] uppercase leading-tight max-w-md">
                En VentiX somos especialistas en el diseño, montaje y rehabilitación de fachadas
                ventiladas. Soluciones personalizadas, innovadoras y eficientes, con un equipo
                cercano en cada paso del proyecto.
              </blockquote>
            </div>
          </div>

          <div>
            <h2 className="section-title mb-4">
              Descripción
              <span className="block text-accent">de la empresa</span>
            </h2>
            <p className="text-muted leading-relaxed mb-8 lg:mb-10">
              Acompañamos cada proyecto de principio a fin: estudio técnico, elección de materiales
              y montaje con equipo propio. La fachada ventilada es un sistema de alto rendimiento
              que mejora la protección, la durabilidad y la eficiencia energética, tanto en obra
              nueva como en rehabilitación.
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
                  Desde Pamplona actuamos en Navarra y alrededores en un radio de 150 km,
                  con interés en ampliar nuestro radio de acción fuera de la comunidad.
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
      icon: Ruler,
      title: "Estudio y diseño",
      desc: "Nos encargamos de comprobar los planos de las fachadas, las alturas y los niveles, antes de iniciar el replanteo.",
    },
    {
      icon: Stack,
      title: "Materiales y sistemas",
      desc: "Una vez replanteado, empieza la colocación de las ménsulas, aislamiento, perfilería y, después, el remate final: piedra, composite, fenólico — lo que desea el cliente.",
    },
    {
      icon: HardHat,
      title: "Ejecución en obra",
      desc: "Cada fachada es diferente: nos adaptamos a la petición del cliente y hacemos sus ideas realidad.",
    },
  ] as const;

  const montajeSteps = [
    {
      title: "Replanteo",
      desc: "Replanteamiento por fachada existente.",
    },
    {
      title: "Subestructura",
      desc: "Colocación de la subestructura de anclaje sobre el paramento existente.",
    },
    {
      title: "Aislamiento",
      desc: "Instalación del aislamiento térmico por el exterior del edificio.",
    },
    {
      title: "Revestimiento",
      desc: "Fijación del acabado exterior dejando la cámara de ventilación entre el aislamiento y el acabado de fachada.",
    },
  ];

  const blocks = [
    {
      id: "eficiencia",
      icon: Leaf,
      title: "Eficiencia energética",
      summary:
        "Mejora el comportamiento térmico en invierno y verano gracias al efecto chimenea de la cámara de aire. El aislamiento exterior reduce puentes térmicos y protege la estructura sin alterar tanto la vida interior en rehabilitación.",
    },
    {
      id: "mejoras",
      icon: TrendUp,
      title: "Mejoras que aporta",
      summary:
        "Ahorro energético, mayor confort interior y protección frente a lluvia, sol y viento. Permite renovar la estética del edificio con distintos acabados y materiales.",
    },
    {
      id: "mantenimiento",
      icon: Wrench,
      title: "Valor técnico y mantenimiento",
      summary:
        "Sistema modular y revisable: sustitución de piezas, control de anclajes y limpieza del revestimiento. Útil en entornos húmedos o contaminados, y mejora el valor del inmueble.",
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
          Nos encargamos de todo el proceso de la fachada ventilada: desde el estudio inicial
          hasta la ejecución final en obra, con un único interlocutor.
        </p>

        <div className="grid gap-y-12 md:grid-cols-3 md:gap-x-8 lg:gap-x-10 mb-16 lg:mb-20">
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
            El rendimiento de la fachada ventilada depende de la calidad de la instalación. Un
            montaje bien ejecutado reduce incidencias, mejora la seguridad del conjunto y prolonga la
            vida útil del cerramiento.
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

function RehabilitationSection() {
  const services = [
    {
      icon: ThermometerSimple,
      title: "Aislamiento térmico",
      desc: "Mejora del comportamiento energético del edificio mediante soluciones de aislamiento exterior.",
    },
    {
      icon: PaintRoller,
      title: "Renovación estética",
      desc: "Renovación del aspecto del cerramiento con acabados modernos, duraderos y personalizados.",
    },
    {
      icon: Drop,
      title: "Patologías de humedad",
      desc: "Corrección de filtraciones, humedad y otras patologías que afectan a la envolvente del edificio.",
    },
    {
      icon: Wind,
      title: "Fachadas ventiladas",
      desc: "Ejecución de sistemas ventilados sobre edificios existentes, adaptados a cada soporte y proyecto.",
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
          Soluciones completas para edificios existentes: aislamiento, estética, humedad y sistemas
          ventilados.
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
          Pamplona y alrededores · 150 km
        </p>
      </div>
    </section>
  );
}

function Guarantees() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Garantía de calidad",
      desc: "En materiales y mano de obra",
    },
    {
      icon: Medal,
      title: "Profesionales certificados",
      desc: "Equipo con formación especializada",
    },
    {
      icon: Eye,
      title: "Ejecución transparente",
      desc: "Supervisión continua en cada fase del montaje",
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
            Antes
            <span className="block text-accent">y después</span>
          </h2>
          <p className="text-muted leading-relaxed">
            El resultado de una fachada ventilada se ve en la transformación del edificio: protección,
            estética y eficiencia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {BEFORE_AFTER_PROJECTS.map((project) => (
            <article key={project.id} className="min-w-0">
              <h3 className="font-headline text-lg uppercase text-accent mb-3">{project.title}</h3>
              <BeforeAfterSlider
                before={project.before}
                after={project.after}
                title={project.title}
              />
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
              <span className="text-accent">Ejecución del trabajo</span>
              <span className="block">de manera transparente</span>
            </h2>
            <p className="text-muted leading-relaxed">
              Una selección de proyectos que reflejan nuestra forma de trabajar.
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
          {GALLERY_PREVIEW_COUNT} de {PROJECT_PHOTOS.length} proyectos en la galería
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
      a: "Un cerramiento exterior con subestructura, aislamiento, revestimiento y cámara de aire ventilada entre capas.",
    },
    {
      q: "¿Qué materiales utilizáis?",
      a: "Cerámica, composite, paneles fenólicos y remates en chapa, según las necesidades de cada proyecto.",
    },
    {
      q: "¿Cuánto mejora la eficiencia energética?",
      a: "Reduce pérdidas de calor en invierno y sobrecalentamiento en verano gracias al efecto chimenea de la cámara de aire.",
    },
    {
      q: "¿Realizáis rehabilitación de fachadas?",
      a: "Sí, en edificios existentes: aislamiento, renovación estética, humedad y fachadas ventiladas.",
    },
    {
      q: "¿Trabajáis fuera de Navarra?",
      a: "Actuamos desde Pamplona en Navarra y alrededores, con un radio de 150 km. Consúltenos para valorar otros emplazamientos.",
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
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex items-center justify-between w-full text-left"
              >
                <span className="font-medium pr-4 text-base">{faq.q}</span>
                <CaretDown
                  className={`w-5 h-5 text-muted flex-shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === i && (
                <p className="text-base text-muted mt-4 leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VisitCTA() {
  return (
    <section className="mx-4 sm:mx-6 mb-8 lg:mb-6">
      <div className="max-w-[1200px] mx-auto rounded-[32px] bg-accent p-8 sm:p-10 lg:p-12 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-[clamp(1.75rem,3vw,2.5rem)] uppercase leading-tight mb-4 text-white">
              Trabaje con VentiX
            </h2>
            <p className="text-white/85 leading-relaxed">
              Si busca un equipo que monte su fachada con oficio, plazos claros y garantía escrita, hable hoy con nosotros.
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
              Escribir por WhatsApp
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
