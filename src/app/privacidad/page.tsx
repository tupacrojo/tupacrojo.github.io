import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidad | Taller de Fotografía de Julián Rodríguez",
  description:
    "Información sobre cómo el Taller de Fotografía de Julián Rodríguez recopila, utiliza y protege tus datos personales.",
};

const email = "tupacrojo@gmail.com";

const secciones = [
  {
    titulo: "1. Información que recopilamos",
    contenido: (
      <>
        <p>
          Cuando nos contactás por WhatsApp u otros canales de mensajería,
          podemos recopilar:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-orange-500">
          <li>Tu nombre y número de teléfono.</li>
          <li>
            El contenido de los mensajes que nos enviás, incluidas consultas,
            fotografías y archivos adjuntos.
          </li>
          <li>
            Datos técnicos asociados a la conversación, como la fecha, la hora y
            el estado de entrega de los mensajes.
          </li>
        </ul>
        <p className="mt-4">
          Cuando visitás este sitio, también pueden recopilarse datos técnicos
          de navegación, como información del dispositivo y navegador, páginas
          visitadas e interacciones. Estos datos pueden ser procesados por
          herramientas de medición y publicidad como Google Analytics y Meta
          Pixel.
        </p>
      </>
    ),
  },
  {
    titulo: "2. Finalidad del tratamiento",
    contenido: (
      <>
        <p>Usamos la información para:</p>
        <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-orange-500">
          <li>Responder consultas y brindar atención al cliente.</li>
          <li>Coordinar turnos, cotizaciones y servicios fotográficos.</li>
          <li>
            Enviar comunicaciones relacionadas con los servicios solicitados.
          </li>
          <li>
            Comprender el uso del sitio y medir el rendimiento de nuestras
            comunicaciones y campañas.
          </li>
        </ul>
        <p className="mt-4">
          No vendemos tus datos personales. No usamos los datos de contacto de
          WhatsApp para enviarte publicidad no solicitada.
        </p>
      </>
    ),
  },
  {
    titulo: "3. Proveedores y compartición de datos",
    contenido: (
      <>
        <p>
          Para gestionar conversaciones usamos Chatwoot y la API de WhatsApp
          Business de Meta. Para medir el uso del sitio pueden intervenir Google
          Analytics y Meta Pixel. Estos proveedores procesan información de
          acuerdo con sus propias políticas y condiciones:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-orange-500">
          <li>
            <a
              className="text-orange-400 underline decoration-orange-400/40 underline-offset-4 transition hover:text-orange-300"
              href="https://www.whatsapp.com/legal/privacy-policy"
              target="_blank"
              rel="noreferrer"
            >
              Política de privacidad de WhatsApp
            </a>
          </li>
          <li>
            <a
              className="text-orange-400 underline decoration-orange-400/40 underline-offset-4 transition hover:text-orange-300"
              href="https://www.chatwoot.com/privacy-policy"
              target="_blank"
              rel="noreferrer"
            >
              Política de privacidad de Chatwoot
            </a>
          </li>
          <li>
            <a
              className="text-orange-400 underline decoration-orange-400/40 underline-offset-4 transition hover:text-orange-300"
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noreferrer"
            >
              Política de privacidad de Google
            </a>
          </li>
          <li>
            <a
              className="text-orange-400 underline decoration-orange-400/40 underline-offset-4 transition hover:text-orange-300"
              href="https://www.facebook.com/privacy/policy/"
              target="_blank"
              rel="noreferrer"
            >
              Política de privacidad de Meta
            </a>
          </li>
        </ul>
      </>
    ),
  },
  {
    titulo: "4. Cookies y tecnologías similares",
    contenido: (
      <p>
        El sitio puede utilizar cookies o tecnologías similares para su
        funcionamiento y para obtener métricas de navegación. Podés administrar
        o bloquear cookies desde la configuración de tu navegador. Si las
        bloqueás, algunas funciones o mediciones podrían no funcionar de la
        misma manera.
      </p>
    ),
  },
  {
    titulo: "5. Conservación de la información",
    contenido: (
      <p>
        Conservamos los datos de contacto y el historial de conversación
        mientras exista una relación comercial o sean necesarios para atender tu
        solicitud y cumplir obligaciones legales o administrativas. Cuando dejan
        de ser necesarios, procuramos eliminarlos o anonimizarlos.
      </p>
    ),
  },
  {
    titulo: "6. Tus derechos",
    contenido: (
      <>
        <p>
          Podés solicitar acceso a tus datos personales, su actualización o
          rectificación y, cuando corresponda, su eliminación. Para ejercer
          estos derechos, escribinos a{" "}
          <a
            className="text-orange-400 underline decoration-orange-400/40 underline-offset-4 transition hover:text-orange-300"
            href={`mailto:${email}`}
          >
            {email}
          </a>
          . También podés pedir la baja de comunicaciones promocionales, si las
          hubiera.
        </p>
        <p className="mt-4">
          En Argentina, la Agencia de Acceso a la Información Pública (AAIP) es
          el organismo de control de la Ley 25.326 y recibe reclamos vinculados
          con la protección de datos personales.
        </p>
      </>
    ),
  },
  {
    titulo: "7. Seguridad",
    contenido: (
      <p>
        Adoptamos medidas razonables para proteger la información contra accesos
        no autorizados, pérdida o alteración. Ningún medio de transmisión o
        almacenamiento puede garantizar seguridad absoluta.
      </p>
    ),
  },
  {
    titulo: "8. Cambios en esta política",
    contenido: (
      <p>
        Podemos actualizar esta política para reflejar cambios en nuestras
        prácticas o en los servicios que utilizamos. La fecha indicada al inicio
        identifica la versión vigente.
      </p>
    ),
  },
  {
    titulo: "9. Contacto",
    contenido: (
      <p>
        Si tenés preguntas sobre esta política o querés realizar una solicitud
        relacionada con tus datos, contactanos en{" "}
        <a
          className="text-orange-400 underline decoration-orange-400/40 underline-offset-4 transition hover:text-orange-300"
          href={`mailto:${email}`}
        >
          {email}
        </a>
        .
      </p>
    ),
  },
];

export default function PoliticaDePrivacidad() {
  return (
    <main className="min-h-screen bg-neutral-950 px-4 py-12 text-neutral-100 sm:px-8 sm:py-16">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-orange-400"
        >
          <span aria-hidden="true">←</span> Volver al inicio
        </Link>

        <header className="mb-12 border-b border-white/10 pb-8">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-orange-400">
            Taller de Fotografía de Julián Rodríguez
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Política de Privacidad
          </h1>
          <p className="mt-5 text-sm text-neutral-400">
            Última actualización: 30 de diciembre de 2026
          </p>
        </header>

        <div className="space-y-10 text-base leading-7 text-neutral-300">
          <p>
            El Taller de Fotografía de Julián Rodríguez (“nosotros”) respeta tu
            privacidad y se compromete a proteger los datos personales de
            quienes se comunican con nosotros a través de WhatsApp, este sitio y
            otros canales digitales.
          </p>

          {secciones.map((seccion) => (
            <section key={seccion.titulo}>
              <h2 className="mb-3 text-xl font-semibold text-white">
                {seccion.titulo}
              </h2>
              {seccion.contenido}
            </section>
          ))}
        </div>

        <footer className="mt-14 border-t border-white/10 pt-6 text-sm text-neutral-500">
          Taller de Fotografía de Julián Rodríguez · Política de Privacidad
        </footer>
      </article>
    </main>
  );
}
