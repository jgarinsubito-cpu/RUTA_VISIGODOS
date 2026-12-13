"use client";
/**
 * Says, outside Spanish pages, that a recording is spoken in Spanish and whether its transcript is
 * a translation (machine or reviewed) or the Spanish original. Recordings are never translated;
 * their transcript is part of the stop's text (domain/content-i18n.ts).
 */
import type { ContentLanguage } from "@/domain/types";
import { useLocale, useT } from "@/components/shell/I18nProvider";

/** `lang` for a transcript: "es" when the Spanish original is shown on a page in another language. */
export function transcriptLang(shown: ContentLanguage | undefined, pageLocale: string): "es" | undefined {
  if (pageLocale === "es") return undefined;
  return shown && !shown.fallback && shown.lang !== "es" ? undefined : "es";
}

export function RecordingLanguage({ shown }: { shown?: ContentLanguage }) {
  const locale = useLocale();
  const t = useT("tour");
  if (locale === "es") return null;
  const translated = transcriptLang(shown, locale) === undefined;
  const text = !translated ? t("recording.spanish") : shown?.machine ? t("recording.spanish.machine") : t("recording.spanish.translated");
  return <p className="text-caption text-ink-muted">{text}</p>;
}
