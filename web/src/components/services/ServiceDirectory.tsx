"use client";
/**
 * /servicios: every service of the network, filtered by type and town, and how the planner orders
 * them (public criteria, Reglamento (UE) 2019/1150). Heritage content is never sponsored. Below,
 * `nearby`: «Servicios cercanos, según Google Maps» (NearbyServicesFinder), which Google orders.
 * With no business of the network published and `nearby` shown, the page is only Google's part:
 * no empty-network box, no ranking criteria, no invitation, and a subtitle that names no network.
 */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import { useId, useState, type ReactNode } from "react";
import { localities, services } from "@/data/content";
import { rankingCriteria } from "@/domain/services";
import type { ServiceCategory } from "@/domain/types";
import { LEGAL } from "@/data/legal";
import { SERVICE_CATEGORY_PLURAL } from "@/lib/labels";
import { Val } from "@/components/legal/LegalPage";
import { ServiceCard } from "./ServiceCard";

const ORDER: ServiceCategory[] = ["restaurant", "cafe", "lodging", "car-rental", "guided-visit", "experience", "transport", "parking", "shop", "tourist-office"];
const chip =
  "chip relative cursor-pointer select-none text-body has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink";

/** Marks where the link goes inside a translated sentence. */
const LINK_MARK = "\u0001";

export function ServiceDirectory({ nearby }: { nearby?: ReactNode }) {
  const t = useT("services");
  const id = useId();
  const all = services();
  const towns = localities();
  const [category, setCategory] = useState<ServiceCategory | "all">("all");
  const [town, setTown] = useState<string>("all");
  const present = ORDER.filter((c) => all.some((s) => s.category === c));
  const shown = all.filter((s) => (category === "all" || s.category === category) && (town === "all" || s.locality === town));
  const groups = present.map((c) => ({ c, list: shown.filter((s) => s.category === c).sort((a, b) => a.name.localeCompare(b.name, "es")) })).filter((g) => g.list.length);
  const examples = all.some((s) => s.demo);
  // Read from the published data (how many businesses there are), never from a switch.
  const googleOnly = all.length === 0 && nearby != null;
  const googleNote = t("directory.googleNote", { link: LINK_MARK }).split(LINK_MARK);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-5 md:px-8 md:py-8">
      <header className="flex flex-col gap-2">
        <p className="eyebrow">{t("directory.eyebrow")}</p>
        <h1 className="font-display text-heading leading-tight text-ink md:text-heading-lg">{t("directory.title")}</h1>
        {googleOnly ? (
          <p className="max-w-2xl text-lead leading-relaxed text-ink-muted">{t("directory.googleOnly")}</p>
        ) : (
          <p className="max-w-2xl text-lead leading-relaxed text-ink-muted">
            {t("directory.intro")}{" "}
            <Link href="/mi-viaje" className="font-semibold text-ink underline underline-offset-4">
              {t("directory.introLink")}
            </Link>
            .
          </p>
        )}
        {examples && (
          <p className="rounded-card border border-warn/40 bg-warn-soft p-3 text-body text-ink">
            {t("directory.examples")}
          </p>
        )}
      </header>

      {googleOnly ? null : all.length === 0 ? (
        <p className="rounded-card border border-dashed border-stone p-6 text-caption text-ink-muted">{t("directory.empty")}</p>
      ) : (
        <>
          <div className="flex flex-col gap-3">
            <fieldset className="flex flex-col">
              <legend className="mb-1 text-caption font-semibold text-ink-muted">{t("directory.type")}</legend>
              <div className="flex flex-wrap gap-2">
                <label className={chip}>
                  <input type="radio" name={`${id}-cat`} checked={category === "all"} onChange={() => setCategory("all")} className="sr-only" />
                  {t("directory.allTypes")}
                </label>
                {present.map((c) => (
                  <label key={c} className={chip}>
                    <input type="radio" name={`${id}-cat`} checked={category === c} onChange={() => setCategory(c)} className="sr-only" />
                    {SERVICE_CATEGORY_PLURAL[c]}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="flex max-w-xs flex-col gap-1">
              <span className="text-caption font-semibold text-ink-muted">{t("directory.town")}</span>
              <select value={town} onChange={(e) => setTown(e.target.value)} className="field">
                <option value="all">{t("directory.allTowns")}</option>
                {towns.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div aria-live="polite" className="flex flex-col gap-8">
            {groups.length === 0 && <p className="text-caption text-ink-muted">{t("directory.none")}</p>}
            {groups.map(({ c, list }) => (
              <section key={c} aria-labelledby={`${id}-${c}`} className="flex flex-col gap-3">
                <h2 id={`${id}-${c}`} className="font-display text-title text-ink">
                  {SERVICE_CATEGORY_PLURAL[c]}
                </h2>
                <ul className="grid gap-3 md:grid-cols-2">
                  {list.map((s) => (
                    <li key={s.id}>
                      <ServiceCard service={s} id={s.slug} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      )}

      {!googleOnly && (
        <section id="como-ordenamos" aria-labelledby={`${id}-orden`} className="flex scroll-mt-6 flex-col gap-2 rounded-card border border-stone bg-surface p-4 md:p-5">
          <h2 id={`${id}-orden`} className="font-display text-title text-ink">
            {t("directory.rankingTitle")}
          </h2>
          <p className="text-caption text-ink-muted">{t("directory.rankingIntro")}</p>
          <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-body text-ink">
            {rankingCriteria(t).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
          <p className="text-caption text-ink-muted">{t("directory.neverSponsored")}</p>
          <p className="text-caption text-ink-muted">
            {t("directory.join")} <Val>{LEGAL.owner.email}</Val>.
          </p>
          {nearby && (
            <p className="text-caption text-ink-muted">
              {googleNote[0]}
              <a href="#servicios-cercanos" className="font-semibold text-ink underline underline-offset-4">
                {t("nearbyFinder.title")}
              </a>
              {googleNote[1]}
            </p>
          )}
        </section>
      )}

      {nearby}
    </div>
  );
}
