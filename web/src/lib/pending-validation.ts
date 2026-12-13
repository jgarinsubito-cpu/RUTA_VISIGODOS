/**
 * The «Pendiente de validación» seal on published claims the scientific adviser has not validated
 * yet (`validation: "pending"`, product rule 2). Hidden since 11/12/2026 at the PO's request:
 * the mark stays in the data and in the admin, and the assistant still never presents such a
 * claim as validated, but visitors see no seal, and the assistant neither says «pendiente de
 * validación» nor points to a seal that is not there.
 *
 * Shown again only when NEXT_PUBLIC_SHOW_PENDING_VALIDATION is 1, true, on, yes or sí: the seal in
 * the place panel, the guided tour, museum pieces and the assistant's sources, and the words in
 * the assistant's sentence. Next.js inlines the variable at build time, so the server and the
 * browser always render the same thing.
 */
export function pendingValidationOn(raw: string | undefined): boolean {
  return /^(1|true|on|yes|s[ií])$/i.test((raw ?? "").trim());
}

export const SHOW_PENDING_VALIDATION = pendingValidationOn(process.env.NEXT_PUBLIC_SHOW_PENDING_VALIDATION);
