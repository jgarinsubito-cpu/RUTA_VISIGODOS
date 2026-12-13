"use client";
/** Centered welcome for a new conversation (Mindtrip "¿Adónde vamos hoy?" adapted). */
import { IconSpark } from "@/components/shell/icons";
import { useT } from "@/components/shell/I18nProvider";
import { CrownArch } from "@/components/shared/CrownArch";
import { showcase } from "@/data/content";

export function EmptyState({
  onPrompt,
  onConfigure,
  disabled,
}: {
  onPrompt: (text: string) => void;
  onConfigure: () => void;
  disabled: boolean;
}) {
  const t = useT("chat");
  return (
    <div className="mx-auto flex min-h-full w-full max-w-2xl flex-col items-center justify-center gap-5 px-4 py-10 text-center">
      <CrownArch />
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-heading leading-tight text-ink md:text-heading-lg">{t("empty.title")}</h1>
        <p className="mx-auto max-w-lg text-body leading-relaxed text-ink-muted">
          {showcase().assistantIntro}
        </p>
      </div>
      <button
        type="button"
        onClick={onConfigure}
        className="btn btn-secondary"
      >
        <IconSpark width={18} height={18} className="text-accent" />
        {t("configure")}
      </button>
      <div className="w-full">
        <h2 className="sr-only">{t("suggestedPrompts")}</h2>
        <ul className="flex flex-wrap justify-center gap-2">
          {showcase().starterPrompts.map((p) => (
            <li key={p}>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onPrompt(p)}
                className="chip h-auto py-2 text-body font-normal disabled:opacity-60"
              >
                {p}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
