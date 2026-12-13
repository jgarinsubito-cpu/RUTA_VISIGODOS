"use client";
/**
 * "Leer en voz alta": the browser reads a transcript aloud in the transcript's language (the page's,
 * or Spanish when the original is shown). Shown only when the device has a voice for that language,
 * so a text is never read with another language's voice. Nothing plays on its own.
 */
import { useT } from "@/components/shell/I18nProvider";
import { IconPause, IconSpeaker } from "@/components/shell/icons";
import { INTL_TAG, type Locale } from "@/i18n/locales";
import { useSpeech } from "@/lib/useSpeech";

type Props = {
  text: string;
  /** Language the text is written in. */
  lang: Locale;
};

export function ReadAloud({ text, lang }: Props) {
  const t = useT("tour");
  const speech = useSpeech();
  const tag = INTL_TAG[lang];
  if (!speech.supported || !speech.hasVoice(tag)) return null;
  const label = speech.speaking ? t("stopSpeaking") : t("readAloud");
  return (
    <button
      type="button"
      onClick={() => (speech.speaking ? speech.stop() : speech.speak(text, tag))}
      aria-pressed={speech.speaking}
      className="chip shrink-0 gap-1.5 px-3 font-semibold"
    >
      {speech.speaking ? <IconPause width={18} height={18} /> : <IconSpeaker width={18} height={18} />}
      {label}
    </button>
  );
}
