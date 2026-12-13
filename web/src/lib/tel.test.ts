import { describe, expect, it } from "vitest";
import { phoneDisplay, telHref } from "./tel";

describe("enlace de «Llamar»", () => {
  it("añade +34 a un número español escrito sin prefijo", () => {
    expect(telHref("925 22 78 72")).toBe("tel:+34925227872");
    expect(telHref("635 90 01 23")).toBe("tel:+34635900123");
    expect(telHref("900-123-456")).toBe("tel:+34900123456");
  });

  it("no duplica el prefijo si ya lo tiene", () => {
    expect(telHref("+34 925 22 78 72")).toBe("tel:+34925227872");
    expect(telHref("0034 925 22 78 72")).toBe("tel:+34925227872");
    expect(telHref("+33 1 23 45 67 89")).toBe("tel:+33123456789");
  });

  it("deja como están los números que no son españoles de 9 cifras", () => {
    expect(telHref("112")).toBe("tel:112");
  });
});

describe("teléfono mostrado", () => {
  it("lleva +34 delante de un número español escrito sin prefijo", () => {
    expect(phoneDisplay("925 22 78 72")).toBe("+34 925 22 78 72");
    expect(phoneDisplay(" 635 90 01 23 ")).toBe("+34 635 90 01 23");
  });

  it("no duplica el prefijo si ya lo tiene", () => {
    expect(phoneDisplay("+34 925 22 78 72")).toBe("+34 925 22 78 72");
    expect(phoneDisplay("0034 925 22 78 72")).toBe("+34 925 22 78 72");
    expect(phoneDisplay("+33 1 23 45 67 89")).toBe("+33 1 23 45 67 89");
  });

  it("deja como están los números que no son españoles de 9 cifras", () => {
    expect(phoneDisplay("112")).toBe("112");
  });

  it("el enlace llama al mismo número que se muestra", () => {
    for (const p of ["925 22 78 72", "+34 925 22 78 72", "0034 925 22 78 72"]) expect(telHref(phoneDisplay(p))).toBe(telHref(p));
  });
});
