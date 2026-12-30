import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { EMAIL, EMAIL_HREF, INFO_EMAIL, INFO_EMAIL_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de cookies | VentiX",
  description:
    "Información sobre el uso de cookies en la página web de VentiX, fachadas ventiladas en Navarra.",
  robots: { index: false, follow: true },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies" updatedAt="diciembre de 2026">
      <p>
        Esta página web no utiliza cookies de publicidad ni de seguimiento. Solo guardamos en
        su navegador, mediante almacenamiento local, su decisión sobre este aviso para no
        mostrárselo en cada visita.
      </p>

      <h2>¿Qué son las cookies?</h2>
      <p>
        Las cookies son pequeños archivos de texto que los sitios web almacenan en su dispositivo al
        navegar. Sirven para recordar sus preferencias y obtener información sobre el uso del sitio.
      </p>

      <h2>Tipos de cookies que utilizamos</h2>
      <ul>
        <li>
          <strong>Almacenamiento técnico:</strong> guarda únicamente si aceptó o rechazó este
          aviso. No contiene datos personales ni se comparte con terceros.
        </li>
      </ul>
      <p>
        Si en el futuro incorporáramos herramientas de medición o publicidad, esta política se
        actualizaría antes de activarlas y se le pediría su consentimiento.
      </p>

      <h2>Gestión de cookies</h2>
      <p>
        Puede borrar ese dato en cualquier momento desde los ajustes de su navegador
        (borrar datos de navegación). La página seguirá funcionando igual; solo volverá a
        mostrarse el aviso.
      </p>

      <h2>Más información</h2>
      <p>
        Para más detalles sobre cómo tratamos sus datos, consulte nuestra{" "}
        <Link href="/privacidad">política de privacidad</Link>. Si tiene cualquier duda, puede
        escribirnos a <a href={EMAIL_HREF}>{EMAIL}</a> o <a href={INFO_EMAIL_HREF}>{INFO_EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
