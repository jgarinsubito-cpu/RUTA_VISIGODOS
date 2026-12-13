"use client";
/**
 * Language switcher: a custom dropdown (a button that opens a list of languages, not the browser's
 * native select). Keyboard operable (Enter/Space/arrows open and move, Escape closes and returns
 * focus), labelled, 44px targets. Choosing a language remembers it in a cookie (a preference, see
 * /cookies) and loads the same page in that language.
 */
import { useEffect, useId, useRef, useState, type KeyboardEvent, type SVGProps } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/locales";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, LOCALE_NAMES, LOCALES, localizeHref } from "@/i18n/locales";
import { useLocale, useT } from "./I18nProvider";

function IconGlobe(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden focusable="false" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </svg>
  );
}

function IconChevron(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden focusable="false" {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function rememberAndGo(next: Locale, href: string): void {
  document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
  // A full load: the whole page (and <html lang>) renders again in the new language.
  window.location.assign(`${href}${window.location.search}${window.location.hash}`);
}

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const id = useId();
  const locale = useLocale();
  const pathname = usePathname() ?? "/";
  const t = useT("common");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function openAt(index: number) {
    setOpen(true);
    requestAnimationFrame(() => items.current[index]?.focus());
  }

  function close() {
    setOpen(false);
    button.current?.focus();
  }

  function choose(next: Locale) {
    if (next === locale) return close();
    rememberAndGo(next, localizeHref(pathname, next));
  }

  function onButtonKey(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openAt(Math.max(0, LOCALES.indexOf(locale)));
    }
  }

  function onListKey(e: KeyboardEvent<HTMLUListElement>) {
    const at = items.current.findIndex((el) => el === document.activeElement);
    const last = LOCALES.length - 1;
    const move = (to: number) => {
      e.preventDefault();
      items.current[to]?.focus();
    };
    if (e.key === "ArrowDown") move(at >= last ? 0 : at + 1);
    else if (e.key === "ArrowUp") move(at <= 0 ? last : at - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(last);
    else if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape") e.preventDefault();
      close();
    }
  }

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        ref={button}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onButtonKey}
        className="flex min-h-11 w-full items-center gap-2 rounded-control border border-stone bg-surface px-3 text-left text-body text-ink transition-colors hover:bg-surface-muted"
      >
        <IconGlobe width={18} height={18} className="shrink-0 text-ink-muted" />
        <span className="sr-only">{t("language.label")}: </span>
        <span lang={locale} className="flex-1 truncate">
          {LOCALE_NAMES[locale]}
        </span>
        <IconChevron width={16} height={16} className={`shrink-0 text-ink-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          id={`${id}-list`}
          aria-label={t("language.label")}
          onKeyDown={onListKey}
          className="absolute bottom-full z-50 mb-1 max-h-72 w-full min-w-44 overflow-auto rounded-card border border-stone bg-surface p-1 shadow-lg"
        >
          {LOCALES.map((l, i) => {
            const current = l === locale;
            return (
              <li key={l}>
                <button
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  type="button"
                  lang={l}
                  aria-current={current ? "true" : undefined}
                  onClick={() => choose(l)}
                  className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-control px-3 text-left text-body transition-colors hover:bg-surface-muted ${
                    current ? "font-semibold text-primary" : "text-ink"
                  }`}
                >
                  {LOCALE_NAMES[l]}
                  {current && <span aria-hidden>✓</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
