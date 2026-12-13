/**
 * A complementary service: what it is, why it appears, when its data was checked, and how to
 * book or contact it. The app takes no bookings: "Reservar" opens the business's own page.
 * Examples are labelled; sponsored services are labelled and never ranked higher.
 */
"use client";
import type { ReactNode } from "react";
import type { Service } from "@/domain/types";
import { isStale, shownContact } from "@/domain/services";
import { formatShortDate, hoursStatusLabel } from "@/lib/hours";
import { SERVICE_CATEGORY_LABEL, priceLabel } from "@/lib/labels";
import { IconPhone } from "@/components/shell/icons";
import { telHref } from "@/lib/tel";
import { useT } from "@/components/shell/I18nProvider";
import type { T } from "@/i18n/types";

const link =
  "btn btn-secondary gap-1.5 px-3.5";

export function ExampleBadge() {
  const t = useT("services");
  return (
    <span className="inline-flex items-center rounded-md bg-warn-soft px-2 py-0.5 text-2xs font-semibold text-ink">{t("card.exampleBadge")}</span>
  );
}

export function SponsoredBadge() {
  const t = useT("services");
  return (
    <span className="inline-flex items-center rounded-md border border-field-border px-2 py-0.5 text-2xs font-semibold text-ink">
      {t("card.sponsoredBadge")}
    </span>
  );
}

/** When the data was checked with the business, said plainly. */
export function checkedText(service: Service, t: T<"services">): string {
  if (service.demo) return t("card.checked.demo");
  if (!service.checkedOn) return t("card.checked.never");
  const date = formatShortDate(service.checkedOn);
  return isStale(service) ? t("card.checked.stale", { date }) : t("card.checked.ok", { date });
}

export function ServiceCard({
  service,
  reasons,
  action,
  headingLevel = 3,
  id,
}: {
  service: Service;
  /** Why it appears here (from the ranking). */
  reasons?: readonly string[];
  /** Choose / remove control. */
  action?: ReactNode;
  headingLevel?: 3 | 4;
  id?: string;
}) {
  const t = useT("services");
  const Heading = headingLevel === 3 ? "h3" : "h4";
  const { bookingUrl, website, phone, email } = shownContact(service);
  const stale = isStale(service);
  return (
    <article id={id} className="flex scroll-mt-6 flex-col gap-2 rounded-card border border-stone bg-surface p-4">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-caption text-ink-muted">
        <span className="font-semibold">{SERVICE_CATEGORY_LABEL[service.category]}</span>
        <span>· {service.locality}</span>
        {service.priceLevel && <span aria-label={t(`card.price.${service.priceLevel}`)}>· {priceLabel(service.priceLevel)}</span>}
        {service.demo && <ExampleBadge />}
        {service.sponsored && <SponsoredBadge />}
      </div>
      <Heading className="font-display text-title leading-snug text-ink">{service.name}</Heading>
      <p className="text-body leading-relaxed text-ink">{service.summary}</p>
      {reasons && reasons.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label={t("card.reasons")}>
          {reasons.map((r) => (
            <li key={r} className="rounded-control bg-surface-muted px-2.5 py-1 text-2xs text-ink">
              {r}
            </li>
          ))}
        </ul>
      )}
      <dl className="grid gap-x-3 gap-y-0.5 text-caption text-ink-muted md:grid-cols-[auto_1fr]">
        {service.priceNote && (
          <>
            <dt className="font-semibold text-ink">{t("card.price")}</dt>
            <dd>{service.priceNote}</dd>
          </>
        )}
        <dt className="font-semibold text-ink">{t("card.hours")}</dt>
        <dd>{service.hours.note ?? hoursStatusLabel(service.hours)}</dd>
        <dt className="font-semibold text-ink">{t("card.booking")}</dt>
        <dd>{service.reservable ? t("card.bookable") : t("card.notBookable")}</dd>
        {service.address && (
          <>
            <dt className="font-semibold text-ink">{t("card.address")}</dt>
            <dd>{service.address}</dd>
          </>
        )}
      </dl>
      <p className={`text-caption ${stale || service.demo ? "font-semibold text-ink" : "text-ink-muted"}`}>{checkedText(service, t)}</p>
      <div className="flex flex-wrap items-center gap-2">
        {bookingUrl && (
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            {t("card.book")}
            <span className="sr-only">{t("card.bookSr", { name: service.name })}</span>
          </a>
        )}
        {phone && (
          <a href={telHref(phone)} className={link}>
            <IconPhone width={16} height={16} aria-hidden />
            {t("card.call")}
            <span className="sr-only">{t("card.callSr", { name: service.name })}</span>
          </a>
        )}
        {website && (
          <a href={website} target="_blank" rel="noopener noreferrer" className={link}>
            {t("card.web")}
            <span className="sr-only">{t("card.webSr", { name: service.name })}</span>
          </a>
        )}
        {email && (
          <a href={`mailto:${email}`} className={link}>
            {t("card.email")}
            <span className="sr-only">{t("card.emailSr", { name: service.name })}</span>
          </a>
        )}
        {action}
      </div>
    </article>
  );
}
