/**
 * The prototype notice «Versión demo · Contenido pendiente de validación por Urbs Regia», in the
 * desktop rail and at the foot of the menu (components/shell/UtilitySheet.tsx). The app is a
 * prototype, so it shows with real content as well as with the demo catalog; the demo seals of a
 * place or a route, and the page-wide ones, still follow the data (data/content.ts, showsDemoContent).
 *
 * On unless NEXT_PUBLIC_DEMO_NOTICE is 0, false, off or no, for the day the final version is
 * published. Next.js inlines the variable at build time, so the server and the browser always
 * render the same thing.
 */
export function demoNoticeOn(raw: string | undefined): boolean {
  return !/^(0|false|off|no)$/i.test((raw ?? "").trim());
}

export const DEMO_NOTICE = demoNoticeOn(process.env.NEXT_PUBLIC_DEMO_NOTICE);
