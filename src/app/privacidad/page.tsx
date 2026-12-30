import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { EMAIL, EMAIL_HREF, INFO_EMAIL, INFO_EMAIL_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad | VentiX",
  description:
    "Información sobre el tratamiento de datos personales en VentiX, fachadas ventiladas en Navarra.",
  robots: { index: false, follow: true },
};

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad" updatedAt="diciembre de 2026">
      <p>
        En VentiX nos comprometemos a proteger la privacidad de los usuarios que se ponen en
        contacto con nosotros a través de esta página web. En cumplimiento del Reglamento (UE)
        2016/679 (RGPD) y de la Ley Orgánica 3/2018 (LOPDGDD), le informamos sobre el tratamiento
        de sus datos personales.
      </p>

      <h2>Responsable del tratamiento</h2>
      <p>
        El responsable del tratamiento de sus datos es <strong>VentiX S. Coop</strong> (CIF
        F71447023), con domicilio en calle Río Salado 4 bajo, 31005 Pamplona (Navarra). Puede contactar con nosotros en el correo electrónico{" "}
        <a href={EMAIL_HREF}>{EMAIL}</a> o <a href={INFO_EMAIL_HREF}>{INFO_EMAIL}</a>.
      </p>

      <h2>Datos que recopilamos</h2>
      <p>
        Recopilamos únicamente los datos que usted nos facilita voluntariamente al comunicarse con nosotros por teléfono, WhatsApp o correo
        electrónico:
      </p>
      <ul>
        <li>Nombre y apellidos</li>
        <li>Número de teléfono</li>
        <li>Correo electrónico</li>
        <li>Información sobre su proyecto o consulta</li>
      </ul>

      <h2>Finalidad del tratamiento</h2>
      <p>
        Utilizamos sus datos para atender sus solicitudes de presupuesto e información, gestionar la
        relación comercial y responder a las consultas que nos plantee. No utilizamos sus datos con
        fines publicitarios sin su consentimiento previo.
      </p>

      <h2>Legitimación</h2>
      <p>
        La base legal para el tratamiento de sus datos es su consentimiento, otorgado al contactar con nosotros, así como la aplicación de medidas precontractuales a
        petición suya.
      </p>

      <h2>Conservación de los datos</h2>
      <p>
        Conservaremos sus datos durante el tiempo necesario para atender su solicitud y, en su caso,
        durante los plazos legalmente exigidos. Una vez finalizada la finalidad, los datos serán
        suprimidos.
      </p>

      <h2>Destinatarios</h2>
      <p>
        No cedemos sus datos a terceros con fines comerciales. Si nos contacta por WhatsApp o
        por correo electrónico, esos servicios tratarán su mensaje conforme a sus propias
        políticas de privacidad. Fuera de eso, solo se comunicarían datos por obligación legal.
      </p>

      <h2>Sus derechos</h2>
      <p>
        Usted tiene derecho a acceder, rectificar y suprimir sus datos, así como a otros derechos
        (limitación, oposición y portabilidad), tal como se explica en la normativa vigente. Para
        ejercerlos, puede escribirnos a <a href={EMAIL_HREF}>{EMAIL}</a> o <a href={INFO_EMAIL_HREF}>{INFO_EMAIL}</a>. También tiene derecho a
        presentar una reclamación ante la Agencia Española de Protección de Datos.
      </p>

      <h2>Cambios en esta política</h2>
      <p>
        Podemos actualizar esta política de privacidad para adaptarla a cambios normativos o de
        funcionamiento del sitio. Le recomendamos revisarla periódicamente.
      </p>
    </LegalPage>
  );
}
