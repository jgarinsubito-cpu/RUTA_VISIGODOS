"use client";
/**
 * The assistant's proximity alert: "Estás a 300 m de …", with what the place is and what to do
 * next. Polite live region, never steals focus; stays until closed or the visitor moves away.
 * Top of the screen: the bottom has the mobile navigation, the toasts and the assistant's composer.
 * On desktop, top right below the headers' controls.
 *
 * Asking about the place hands the assistant its name only: the position never leaves the device.
 */
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useLocale, useT } from "@/components/shell/I18nProvider";
import { INTL_TAG } from "@/i18n/locales";
import { activeT } from "@/i18n/runtime";
import type { T } from "@/i18n/types";
import { getSite, piecesFromSite } from "@/data/content";
import { formatDistance } from "@/domain/geo";
import { KIND_LABEL } from "@/lib/labels";
import { markAskHandoff } from "@/components/chat/askHandoff";
import { assistantHref } from "@/components/explore/AskComposer";
import { NonVisigothicBadge } from "@/components/shared/DemoBadge";
import { IconClose } from "@/components/shell/icons";
import { actions, useAppState } from "@/state/store";
import { isTourScreen } from "./NearbyWatcher";

/** The question handed to the assistant: the place's name only, in the visitor's language. */
export function nearbyQuestion(placeName: string, t: T<"nearby"> = activeT("nearby")): string {
  return t("question", { name: placeName });
}

export function NearbyAlertCard() {
  const t = useT("nearby");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const alert = useAppState((s) => s.nearbyAlert);
  const site = alert ? getSite(alert.siteId) : undefined;
  const show = alert && site && !isTourScreen(pathname);

  const found = show ? piecesFromSite(site.id) : [];
  const museums = [...new Set(found.map((p) => p.museum.name))];

  function ask() {
    if (!site) return;
    const q = nearbyQuestion(site.name, t);
    markAskHandoff(q);
    actions.dismissNearbyAlert();
    router.push(assistantHref(q));
  }

  return (
    <div
      role="region"
      aria-label={t("alert.region")}
      className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top)+0.5rem)] z-40 flex justify-center px-3 md:inset-x-auto md:right-6 md:top-20 md:px-0"
    >
      <div aria-live="polite" aria-atomic="true" className="w-full max-w-md md:w-96">
        {show && (
          <article
            key={alert.id}
            className="pointer-events-auto flex flex-col gap-3 rounded-card border border-stone bg-surface p-4 shadow-overlay motion-safe:animate-[rise_240ms_ease-out]"
          >
            <div className="flex items-start gap-3">
              <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-2xs font-bold text-on-primary">
                RV
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-caption text-ink-muted">
                  {alert.distance < 40
                    ? t(site.coordinates.approximate ? "alert.here.approximate" : "alert.here")
                    : t(site.coordinates.approximate ? "alert.distance.approximate" : "alert.distance", { distance: formatDistance(alert.distance) })}
                </p>
                <h2 className="font-display text-title leading-snug text-ink">{t("alert.title", { name: site.name })}</h2>
              </div>
              <button
                type="button"
                onClick={() => actions.dismissNearbyAlert()}
                aria-label={t("alert.close")}
                className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-muted hover:bg-surface-muted hover:text-ink"
              >
                <IconClose width={18} height={18} />
              </button>
            </div>

            <div className="flex flex-col gap-1.5 text-body text-ink">
              <p className="flex flex-wrap items-center gap-2 text-caption text-ink-muted">
                <span>
                  {site.category ?? KIND_LABEL[site.kind]} · {site.locality}
                </span>
                {!site.visigothic && <NonVisigothicBadge />}
              </p>
              {site.tagline && site.tagline !== site.name && <p>{site.tagline}</p>}
              {museums.length > 0 && (
                <p className="text-ink-muted">
                  {t("alert.museums", { museums: new Intl.ListFormat(INTL_TAG[locale], { type: "conjunction" }).format(museums) })}
                </p>
              )}
              {alert.others > 0 && (
                <p className="text-ink-muted">
                  {t.plural("alert.others", alert.others)}{" "}
                  <Link href="/mapa" onClick={() => actions.dismissNearbyAlert()} className="font-semibold text-ink underline underline-offset-4">
                    {t("alert.map")}
                  </Link>
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={ask}
                className="btn btn-primary"
              >
                {t("alert.ask")}
              </button>
              <Link
                href={`/lugares/${site.slug}`}
                onClick={() => actions.dismissNearbyAlert()}
                className="btn btn-secondary"
              >
                {t("alert.view")}
              </Link>
              <button
                type="button"
                onClick={() => actions.muteNearby(site.id, site.name)}
                className="btn btn-tertiary text-caption font-medium"
              >
                {t("alert.mute")}
              </button>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
