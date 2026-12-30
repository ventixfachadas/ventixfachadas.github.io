import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { EMAIL, EMAIL_HREF, INFO_EMAIL, INFO_EMAIL_HREF, PHONE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso legal | VentiX",
  description:
    "Aviso legal de VentiX S. Coop, fachadas ventiladas en Pamplona.",
  robots: { index: false, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <LegalPage title="Aviso legal" updatedAt="diciembre de 2026">
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de
        Comercio Electrónico, se informa de que el titular de este sitio web es{" "}
        <strong>VentiX S. Coop</strong>, con domicilio en calle Río Salado 4 bajo, 31005
        Pamplona (Navarra) y CIF F71447023.
      </p>
      <p>
        Puede contactar con nosotros en el teléfono {PHONE} o en el correo{" "}
        <a href={EMAIL_HREF}>{EMAIL}</a> o <a href={INFO_EMAIL_HREF}>{INFO_EMAIL}</a>.
      </p>
      <p>
        El acceso a este sitio web es gratuito. Los contenidos, textos e imágenes son propiedad
        de VentiX S. Coop o se utilizan con autorización, y no pueden reproducirse sin
        permiso previo.
      </p>
      <p>
        La información sobre servicios y presupuestos tiene carácter orientativo y no constituye
        una oferta vinculante: cada presupuesto se confirma por escrito tras estudiar la obra.
      </p>
      <p>
        Los datos personales que nos facilite al contactar con nosotros se tratarán conforme a
        nuestra política de privacidad, con la única finalidad de responder a su solicitud.
      </p>
    </LegalPage>
  );
}
