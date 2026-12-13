import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { isLocale, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";
import { LegalPage, Section } from "@/components/legal/LegalPage";
import { DEVICE_STORAGE } from "@/data/legal";

type Props = { params: Promise<{ lang: string }> };

const localeOf = (lang: string): Locale => (isLocale(lang) ? lang : "es");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = getT(localeOf(lang), "pages");
  return { title: t("cookies.title"), description: t("cookies.description") };
}

export default async function CookiesPage({ params }: Props) {
  const t = getT(localeOf((await params).lang), "legal");
  return (
    <LegalPage
      href="/cookies"
      eyebrow={t("cookies.eyebrow")}
      title={t("cookies.heading")}
      intro={
        <p>
          La app no usa cookies de publicidad, de analítica ni de seguimiento, y no comparte con nadie lo que guarda en tu dispositivo.
          Por eso no te pedimos que aceptes cookies.
        </p>
      }
    >
      <Section id="que" title="Qué guarda y para qué">
        <p>
          Para funcionar, la app usa el almacenamiento de tu navegador. Todo es necesario para darte el servicio que pides: guardar tu
          viaje, mantener tu sesión o hacer un recorrido sin conexión. Estos usos están exentos de consentimiento según el artículo 22.2
          de la LSSI y la guía sobre cookies de la Agencia Española de Protección de Datos.
        </p>
        {/* Phones: one card per item; wider screens: the table. */}
        <ul className="list-none! pl-0! md:hidden">
          {DEVICE_STORAGE.map((s) => (
            <li key={s.name} className="pl-0! rounded-card border border-stone bg-surface p-3 text-caption">
              <p className="font-mono text-caption text-ink">{s.name}</p>
              <p>{s.what}</p>
              <p className="mt-1 text-caption">
                {s.kind} · {s.lasts}
              </p>
            </li>
          ))}
        </ul>
        <div className="relative hidden overflow-x-auto rounded-card border border-stone md:block">
          <table className="w-full min-w-[34rem] border-collapse text-left text-caption">
            <caption className="sr-only">Datos que la app guarda en el navegador</caption>
            <thead className="bg-surface-muted text-ink">
              <tr>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Nombre
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Tipo
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Para qué
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Duración
                </th>
              </tr>
            </thead>
            <tbody>
              {DEVICE_STORAGE.map((s) => (
                <tr key={s.name} className="border-t border-stone align-top">
                  <th scope="row" className="px-3 py-2 font-mono text-caption font-normal text-ink">
                    {s.name}
                  </th>
                  <td className="px-3 py-2">{s.kind}</td>
                  <td className="px-3 py-2">{s.what}</td>
                  <td className="px-3 py-2">{s.lasts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="terceros" title="Servicios de terceros">
        <ul>
          <li>
            <strong>Mapa.</strong> Las imágenes del mapa de fondo se piden al proveedor de mapas, que recibe tu dirección IP como al abrir
            cualquier web. No instala cookies desde la app.
          </li>
          <li>
            <strong>Cómo llegar.</strong> El enlace abre Google Maps. A partir de ahí se aplican las cookies y la política de Google.
          </li>
          <li>
            <strong>Entrar con Google.</strong> Si eliges esta opción, el inicio de sesión ocurre en las páginas de Google, con sus propias
            cookies.
          </li>
        </ul>
      </Section>

      <Section id="borrar" title="Cómo borrarlo">
        <ul>
          <li>Una descarga sin conexión: desde el recorrido, con «Borrar descarga».</li>
          <li>La sesión: cerrándola en <Link href="/cuenta">Tu cuenta</Link>.</li>
          <li>Todo: borrando los datos de este sitio en los ajustes de tu navegador. Perderás el viaje, los guardados y los chats.</li>
        </ul>
      </Section>

      <Section id="cambios" title="Si esto cambia">
        <p>
          Si algún día la app incorpora analítica u otra herramienta que no sea estrictamente necesaria, te pediremos antes tu
          consentimiento y podrás rechazarla tan fácilmente como aceptarla. Más información en <Link href="/privacidad">Privacidad</Link>.
        </p>
      </Section>
    </LegalPage>
  );
}
