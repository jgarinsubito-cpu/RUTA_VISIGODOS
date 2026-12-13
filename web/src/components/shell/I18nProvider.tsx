"use client";
/**
 * The page's language for client components: `useLocale()` and `useT(namespace)`. The server
 * layout passes only this locale's catalog. It is also installed for non-React browser code
 * (i18n/runtime) before children render.
 */
import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Locale } from "@/i18n/locales";
import { setActiveMessages } from "@/i18n/runtime";
import { createTranslator } from "@/i18n/translate";
import type { Messages, Namespace, T } from "@/i18n/types";

interface I18nValue {
  locale: Locale;
  messages: Messages;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ locale, messages, children }: { locale: Locale; messages: Messages; children?: ReactNode }) {
  // Before children render, so store actions and domain text built during this render see it.
  setActiveMessages(locale, messages);
  const value = useMemo(() => ({ locale, messages }), [locale, messages]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useT/useLocale need an I18nProvider above them");
  return value;
}

export function useLocale(): Locale {
  return useI18n().locale;
}

/** Translator over one namespace of the page's language. */
export function useT<N extends Namespace>(namespace: N): T<N> {
  const { locale, messages } = useI18n();
  return useMemo(() => createTranslator<string>(locale, messages[namespace]) as unknown as T<N>, [locale, messages, namespace]);
}

/** Like `useT`, but null outside an I18nProvider (pieces that also render in plain tests). */
export function useOptionalT<N extends Namespace>(namespace: N): T<N> | null {
  const value = useContext(I18nContext);
  return useMemo(
    () => (value ? (createTranslator<string>(value.locale, value.messages[namespace]) as unknown as T<N>) : null),
    [value, namespace],
  );
}
