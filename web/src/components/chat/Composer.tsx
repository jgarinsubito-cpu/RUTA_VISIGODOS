"use client";
/**
 * Bottom composer: auto-growing textarea, Enter sends, Shift+Enter adds a line. The assistant mode
 * (strict or open) is chosen in "Configurar mi asistente" (ContextPill, segment Quién).
 */
import { useEffect, useId, type FormEvent, type KeyboardEvent, type RefObject } from "react";
import { IconSend } from "@/components/shell/icons";
import { useT } from "@/components/shell/I18nProvider";

const MAX_LENGTH = 1000;
const MAX_HEIGHT = 176;

export function Composer({
  value,
  onChange,
  onSend,
  sending,
  inputRef,
}: {
  value: string;
  onChange: (value: string) => void;
  onSend: (text: string) => void;
  sending: boolean;
  inputRef: RefObject<HTMLTextAreaElement | null>;
}) {
  const id = useId();
  const t = useT("chat");
  const canSend = value.trim().length > 0 && !sending;

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, MAX_HEIGHT)}px`;
  }, [value, inputRef]);

  function submit(e?: FormEvent) {
    e?.preventDefault();
    if (canSend) onSend(value.trim());
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <div className="border-t border-stone bg-ivory px-3 py-2 md:px-6 md:py-3">
      <form onSubmit={submit} className="mx-auto w-full max-w-3xl">
        <div className="flex items-end gap-2 rounded-card border-[1.5px] border-field-border bg-surface p-1.5 pl-3 focus-within:border-ink focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink">
          <label htmlFor={id} className="sr-only">
            {t("composer.label")}
          </label>
          <textarea
            id={id}
            ref={inputRef}
            rows={1}
            value={value}
            maxLength={MAX_LENGTH}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={t("composer.placeholder")}
            enterKeyHint="send"
            aria-describedby={`${id}-hint`}
            className="max-h-44 min-h-11 flex-1 resize-none bg-transparent py-2.5 text-body leading-6 text-ink outline-none placeholder:text-ink-muted"
          />
          <button
            type="submit"
            disabled={!canSend}
            aria-label={t(sending ? "composer.sending" : "composer.send")}
            className="btn btn-primary shrink-0 gap-1.5 px-3.5"
          >
            <IconSend width={18} height={18} />
            <span aria-hidden="true">{t("composer.sendShort")}</span>
          </button>
        </div>
        <p id={`${id}-hint`} className="sr-only">
          {t("composer.hint")}
        </p>
      </form>
    </div>
  );
}
