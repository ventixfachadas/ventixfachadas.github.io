import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { EMAIL, EMAIL_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de cookies | VentiX",
  description:
    "Información sobre el uso de cookies en la página web de VentiX, fachadas ventiladas en Navarra.",
  robots: { index: false, follow: true },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies" updatedAt="julio de 2026">
      <p>
        Esta página web utiliza cookies para mejorar la experiencia de navegación. A continuación le
        explicamos qué son las cookies, qué tipos utilizamos y cómo puede gestionarlas.
      </p>

      <h2>¿Qué son las cookies?</h2>
      <p>
        Las cookies son pequeños archivos de texto que los sitios web almacenan en su dispositivo al
        navegar. Sirven para recordar sus preferencias y obtener información sobre el uso del sitio.
      </p>

      <h2>Tipos de cookies que utilizamos</h2>
      <ul>
        <li>
          <strong>Cookies técnicas:</strong> necesarias para el funcionamiento del sitio y para
          recordar su decisión sobre el aviso de cookies.
        </li>
        <li>
          <strong>Cookies de preferencias:</strong> permiten recordar opciones de configuración para
          personalizar su experiencia.
        </li>
      </ul>
      <p>
        Actualmente no utilizamos cookies de publicidad ni de seguimiento de terceros. En caso de
        incorporarlas en el futuro, esta política se actualizará convenientemente.
      </p>

      <h2>Gestión de cookies</h2>
      <p>
        Puede aceptar o rechazar el uso de cookies a través del aviso que se muestra al acceder al
        sitio. Además, puede configurar su navegador para bloquear o eliminar las cookies en
        cualquier momento. Tenga en cuenta que desactivar ciertas cookies puede afectar al
        funcionamiento del sitio.
      </p>

      <h2>Más información</h2>
      <p>
        Para más detalles sobre cómo tratamos sus datos, consulte nuestra{" "}
        <Link href="/privacidad">política de privacidad</Link>. Si tiene cualquier duda, puede
        escribirnos a <a href={EMAIL_HREF}>{EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
