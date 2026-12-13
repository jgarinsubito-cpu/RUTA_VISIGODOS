/**
 * `tel:` link for a phone as it is shown («925 22 78 72»). A Spanish number written without its
 * prefix gets +34, so the call also works from a foreign SIM; a number that already has a prefix
 * (+34…, 0034…, or any other country) keeps it, never doubled. The shown text is not changed.
 */
export function telHref(phone: string): string {
  const compact = phone.replace(/[\s().-]/g, "");
  if (compact.startsWith("+")) return `tel:${compact}`;
  if (compact.startsWith("00")) return `tel:+${compact.slice(2)}`;
  if (/^[6-9]\d{8}$/.test(compact)) return `tel:+34${compact}`;
  return `tel:${compact}`;
}

/**
 * A phone as shown, with its international prefix («+34 925 22 78 72»), so a visitor from abroad
 * reads the number they have to dial. Only the display changes, never the data: a Spanish number
 * without prefix gets «+34 », «0034…» is written «+34…», and one that already has a prefix keeps it.
 */
export function phoneDisplay(phone: string): string {
  const shown = phone.trim();
  const compact = shown.replace(/[\s().-]/g, "");
  if (compact.startsWith("+")) return shown;
  if (compact.startsWith("00")) return `+${shown.replace(/^00\s*/, "")}`;
  if (/^[6-9]\d{8}$/.test(compact)) return `+34 ${shown}`;
  return shown;
}
