"use client";
/**
 * Inline mini-composer on Explorar. Sends the visitor to /tu-guia?q=<text> (marked as an in-app
 * hand-off so it is sent automatically); with no text it just opens the assistant. Suggestion chips give low-readiness visitors a starting point.
 */
import { useRouter } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import { useId, useState, type FormEvent } from "react";
import { IconSend } from "@/components/shell/icons";
import { markAskHandoff } from "@/components/chat/askHandoff";
import { showcase } from "@/data/content";

export function assistantHref(text: string): string {
  const q = text.trim();
  return q ? `/tu-guia?q=${encodeURIComponent(q)}` : "/tu-guia";
}

export function AskComposer() {
  const t = useT("explore");
  const router = useRouter();
  const [text, setText] = useState("");
  const inputId = useId();
  const headingId = useId();
  const suggestions = showcase().starterPrompts.slice(0, 3);

  function ask(value: string) {
    const q = value.trim();
    if (q) markAskHandoff(q);
    router.push(assistantHref(q));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(text);
  }

  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="font-display text-title text-ink">
        {t("composer.title")}
      </h2>
      <form onSubmit={onSubmit} className="mt-3 flex items-end gap-2">
        <label htmlFor={inputId} className="sr-only">
          {t("composer.inputLabel")}
        </label>
        <input
          id={inputId}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("composer.placeholder")}
          enterKeyHint="send"
          autoComplete="off"
          className="field flex-1 bg-ivory px-5 transition-colors focus:border-ink"
        />
        <button
          type="submit"
          className="btn btn-primary shrink-0 px-4"
          aria-label={text.trim() ? t("composer.send") : t("composer.open")}
        >
          <IconSend width={18} height={18} />
          <span aria-hidden="true">{t("composer.sendShort")}</span>
        </button>
      </form>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label={t("composer.suggestions")}>
        {suggestions.map((s) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => ask(s)}
              className="chip h-auto py-2 text-left text-body font-normal"
            >
              {s}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
