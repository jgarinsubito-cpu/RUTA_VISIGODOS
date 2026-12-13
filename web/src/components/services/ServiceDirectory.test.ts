import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { demoCatalog, withCatalog } from "@/data/content";
import { I18nProvider } from "@/components/shell/I18nProvider";
import es from "@/i18n/messages/es";
import { ServiceDirectory } from "./ServiceDirectory";

/** /servicios with no business of the network published: only Google's part, decided by the data. */
describe("/servicios sin empresas de la red", () => {
  const google = createElement("section", { id: "servicios-cercanos" }, "Google");
  const render = (services: boolean, nearby: boolean) =>
    withCatalog({ ...demoCatalog(), services: services ? demoCatalog().services : [] }, () =>
      renderToStaticMarkup(
        createElement(I18nProvider, { locale: "es", messages: es }, createElement(ServiceDirectory, { nearby: nearby ? google : undefined })),
      ),
    );

  it("muestra solo la parte de Google, sin recuadro vacío, criterios ni invitación", () => {
    const html = render(false, true);
    expect(html).toContain("Restaurantes, alojamientos, aparcamientos y farmacias cerca de cada lugar de la ruta, según Google Maps.");
    expect(html).toContain('id="servicios-cercanos"');
    for (const gone of ["Todavía no hay empresas adheridas", "Cómo ordenamos los servicios", "Empresas de la red", "quieres aparecer", "Dato pendiente"]) {
      expect(html, gone).not.toContain(gone);
    }
  });

  it("sin la parte de Google, sigue diciendo que no hay empresas", () => {
    const html = render(false, false);
    expect(html).toContain("Todavía no hay empresas adheridas en la red.");
    expect(html).toContain("Cómo ordenamos los servicios");
  });

  it("con empresas, queda como estaba", () => {
    expect(demoCatalog().services?.length ?? 0).toBeGreaterThan(0);
    const html = render(true, true);
    expect(html).toContain("Empresas de la red en Toledo y su territorio.");
    expect(html).toContain("Cómo ordenamos los servicios");
    expect(html).not.toContain("según Google Maps.</p>");
  });
});
