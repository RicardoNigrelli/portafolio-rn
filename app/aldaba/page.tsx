import type { Metadata } from 'next';
import { Container } from '@/components/common/Container';
import { contactInfo } from '@/data/contact';

// Página que Google exige (página principal + política de privacidad) para publicar la app de OAuth
// «Aldaba» del proyecto aldaba-celular. No se enlaza desde el menú y no se indexa.
export const metadata: Metadata = {
  title: 'Aldaba: asistente personal y privacidad - Ricardo Nigrelli',
  description: 'Qué es Aldaba y qué hace con los datos de Google Calendar y Google Drive.',
  robots: { index: false, follow: false },
};

const ACTUALIZADO = '8 de noviembre de 2026';

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold text-primary mb-3">{titulo}</h2>
      <div className="space-y-3 text-text-primary leading-relaxed">{children}</div>
    </section>
  );
}

export default function AldabaPage() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      <Container size="sm" className="max-w-3xl">
        <h1 className="text-h1-mobile lg:text-h1-desktop font-display font-bold text-primary mt-8 mb-4">Aldaba</h1>
        <p className="text-lg text-text-secondary">
          Aldaba es un asistente de voz personal que corre en un celular de Ricardo Nigrelli. Es de uso privado: tiene un
          solo usuario, no se vende y no se distribuye.
        </p>

        <h2 className="font-display text-2xl font-bold text-primary mt-14" id="privacidad">
          Política de privacidad
        </h2>
        <p className="text-sm text-text-secondary mt-2">Última actualización: {ACTUALIZADO}</p>

        <Seccion titulo="Qué datos de Google usa y para qué">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Google Calendar (leer y escribir).</strong> Para contarte tus eventos y crear, mover o borrar los que
              le pedís por voz.
            </li>
            <li>
              <strong>Google Drive, solo la carpeta de la app.</strong> Usa el permiso <code>drive.appdata</code>, que da
              acceso únicamente a una carpeta oculta que crea Aldaba. Ahí guarda su respaldo. No puede ver, leer ni tocar
              ningún otro archivo de tu Drive.
            </li>
          </ul>
        </Seccion>

        <Seccion titulo="Dónde quedan los datos">
          <ul className="list-disc pl-6 space-y-2">
            <li>En el celular, que es donde corre Aldaba.</li>
            <li>
              En el respaldo, cifrado en el celular con una contraseña que solo conoce el usuario. Se guarda en la carpeta
              de la app en su Google Drive y en su computadora. Sin esa contraseña nadie lo puede abrir, tampoco Google.
            </li>
            <li>
              Para conversar, Aldaba usa el modelo Gemini de Google: lo que se dice en la charla, incluido lo que leyó del
              calendario, lo procesa ese modelo para responder.
            </li>
            <li>
              Cuando el usuario le pide a Aldaba que le pase un encargo a Claude en su computadora, el texto de ese encargo
              lo procesa Anthropic.
            </li>
          </ul>
          <p>No hay servidores propios de Aldaba. Los datos no se venden, no se comparten con nadie más y no se usan para publicidad.</p>
        </Seccion>

        <Seccion titulo="Uso limitado de los datos de Google">
          <p>
            El uso y la transferencia a cualquier otra aplicación de la información recibida de las API de Google se
            ajustan a la{' '}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              className="text-secondary-ink underline"
            >
              Política de datos del usuario de los servicios de las API de Google
            </a>
            , incluidos los requisitos de Uso Limitado.
          </p>
        </Seccion>

        <Seccion titulo="Cómo borrar todo">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Quitar el acceso de Aldaba a tu cuenta en{' '}
              <a href="https://myaccount.google.com/permissions" className="text-secondary-ink underline">
                myaccount.google.com/permissions
              </a>
              .
            </li>
            <li>Borrar los respaldos y las charlas guardadas desde los Ajustes de Aldaba en el celular.</li>
            <li>Desinstalar la app borra todo lo que queda en el celular.</li>
          </ul>
        </Seccion>

        <Seccion titulo="Contacto">
          <p>
            Ricardo Nigrelli,{' '}
            <a href={`mailto:${contactInfo.email}`} className="text-secondary-ink underline">
              {contactInfo.email}
            </a>
            .
          </p>
        </Seccion>
      </Container>
    </div>
  );
}
