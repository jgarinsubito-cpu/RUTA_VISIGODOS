"use client";
/**
 * Route detail actions. "Adaptar esta ruta" asks the planner for a proposal and hands it to the
 * review dialog (ProposalReview); the trip only changes if the visitor accepts there.
 */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import { getRoute } from "@/data/content";
import { proposeFromRoute } from "@/domain/planner";
import { actions, getAppState, useAppState } from "@/state/store";
import { IconChat, IconHeadphones, IconRoute, IconTrip } from "@/components/shell/icons";
import { assistantHref } from "./AskComposer";

export function RouteActions({ routeId }: { routeId: string }) {
  const t = useT("explore");
  const route = getRoute(routeId);
  const pending = useAppState((s) => s.pendingProposal !== null);
  const following = useAppState((s) => s.trip.sourceRouteId === routeId && s.trip.stops.length > 0);
  const hasStops = useAppState((s) => s.trip.stops.length > 0);

  if (!route) return null;

  function adapt() {
    if (!route) return;
    try {
      actions.propose(proposeFromRoute(getAppState().trip, route));
    } catch {
      actions.notify(t("route.error"));
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {/* One primary, the two ways to do the route side by side, asking as plain text (4.4). */}
      <div className="grid grid-cols-1 gap-2 md:flex md:flex-wrap md:items-center">
        <button
          type="button"
          onClick={adapt}
          disabled={pending}
          aria-describedby={`route-adapt-help-${route.id}`}
          className="btn btn-primary"
        >
          <IconTrip width={18} height={18} />
          {t("route.adapt")}
        </button>
        <Link
          href={`/rutas/${route.slug}/recorrido`}
          className="btn btn-secondary gap-1.5"
        >
          <IconHeadphones width={18} height={18} />
          {t("route.guided")}
        </Link>
        {route.transport === "car" && (
          <Link href={`/rutas/${route.slug}/coche`} className="btn btn-secondary gap-1.5">
            <IconRoute width={18} height={18} />
            {t("route.car")}
          </Link>
        )}
        <Link
          href={assistantHref(t("route.askPrompt", { name: route.name }))}
          className="btn btn-tertiary justify-self-start"
        >
          <IconChat width={18} height={18} />
          {t("route.ask")}
        </Link>
      </div>
      <p id={`route-adapt-help-${route.id}`} className="text-caption text-ink-muted">
        {pending
          ? t("route.help.pending")
          : following
            ? t("route.help.following")
            : hasStops
              ? t("route.help.replace")
              : t("route.help.new")}
      </p>
    </div>
  );
}
