"use client";
/** Offline fallback: says there is no connection and lists the tours saved on this device. */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import { useEffect, useState } from "react";
import { formatBytes, listPacks, type PackRecord } from "@/lib/offline";
import { IconHeadphones } from "@/components/shell/icons";

export function OfflineHome() {
  const t = useT("tour");
  const [packs, setPacks] = useState<PackRecord[] | null>(null);
  useEffect(() => {
    void listPacks().then(setPacks);
  }, []);
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5 px-4 py-10 md:px-8">
      <h1 className="font-display text-heading text-ink">{t("offlineHome.title")}</h1>
      <p className="text-body text-ink-muted">
        {t("offlineHome.body")}
      </p>
      {packs === null ? null : packs.length === 0 ? (
        <p className="notice">{t("offlineHome.empty")}</p>
      ) : (
        <ul className="flex flex-col divide-y divide-stone border-y border-stone">
          {packs.map((p) => (
            <li key={p.tourId}>
              <a href={p.href} className="flex min-h-14 items-center gap-3 py-3 hover:bg-surface-muted">
                <IconHeadphones width={20} className="shrink-0 text-ink-muted" />
                <span className="min-w-0 flex-1">
                  <span className="block text-body font-semibold text-ink">{p.title}</span>
                  <span className="block text-caption text-ink-muted">{formatBytes(p.bytes)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <Link href="/" className="btn btn-tertiary self-start">
        {t("offlineHome.back")}
      </Link>
    </div>
  );
}
