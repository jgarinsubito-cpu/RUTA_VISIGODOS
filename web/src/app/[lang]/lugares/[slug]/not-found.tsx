"use client";
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";

export default function PlaceNotFound() {
  const t = useT("pages");
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-3 px-4 py-12 md:px-8">
      <h1 className="font-display text-title text-ink">{t("place.notFound")}</h1>
      <p className="text-caption text-ink-muted">{t("place.notFoundText")}</p>
      <Link
        href="/"
        className="btn btn-primary"
      >
        {t("place.backToExplore")}
      </Link>
    </div>
  );
}
