"use client";
/**
 * Cuenta: optional account (Google or email) for visit preferences and accessibility answers.
 * Guest use stays complete: trips, saved places and chats live on this device either way.
 */
import { useState } from "react";
import { accountActions, useAccount, type Result } from "@/state/account";
import { IconInfo } from "@/components/shell/icons";
import { AuthPanel, NewPasswordForm } from "@/components/account/AuthForms";
import { Preferences } from "@/components/account/Preferences";
import { useT } from "@/components/shell/I18nProvider";

const secondaryBtn = "btn btn-secondary";

function WhatIsStored() {
  const t = useT("account");
  return (
    <ul className="flex flex-col gap-1.5 text-caption text-ink-muted">
      <li className="flex items-start gap-2">
        <IconInfo width={16} height={16} className="mt-0.5 shrink-0" />
        {t("page.storedAccount")}
      </li>
      <li className="flex items-start gap-2">
        <IconInfo width={16} height={16} className="mt-0.5 shrink-0" />
        {t("page.storedDevice")}
      </li>
    </ul>
  );
}

function DeleteData() {
  const t = useT("account");
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  return (
    <section aria-labelledby="cuenta-datos" className="flex flex-col gap-3 rounded-card border border-stone bg-surface p-4 md:p-6">
      <h2 id="cuenta-datos" className="font-display text-title text-ink">
        {t("page.dataTitle")}
      </h2>
      <WhatIsStored />
      {confirming ? (
        <div className="notice flex-col gap-2">
          <p className="text-body text-ink">{t("page.deleteConfirm")}</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                setResult(await accountActions.deleteProfile());
                setBusy(false);
                setConfirming(false);
              }}
              className="btn bg-danger text-surface disabled:opacity-60"
            >
              {t("page.deleteYes")}
            </button>
            <button type="button" onClick={() => setConfirming(false)} className={secondaryBtn}>
              {t("page.cancel")}
            </button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirming(true)} className={`${secondaryBtn} self-start`}>
          {t("page.delete")}
        </button>
      )}
      <p aria-live="polite" className={`text-caption ${result && !result.ok ? "font-semibold text-ink" : "text-ink-muted"}`}>
        {result?.message ?? ""}
      </p>
      <p className="text-caption text-ink-muted">{t("page.closeAccountLater")}</p>
    </section>
  );
}

export default function CuentaPage() {
  const t = useT("account");
  const status = useAccount((s) => s.status);
  const email = useAccount((s) => s.email);
  const name = useAccount((s) => s.name);
  const profile = useAccount((s) => s.profile);
  const recovering = useAccount((s) => s.recovering);
  // Phones: the sign-in form opens on demand so preferences stay in view; desktop shows it.
  const [authOpen, setAuthOpen] = useState(false);

  const accountCard =
    status === "unavailable" ? (
      <p className="notice">
        <IconInfo width={16} height={16} className="mt-0.5 shrink-0" />
        {t("page.unavailable")}
      </p>
    ) : status === "loading" ? (
      <p aria-live="polite" className="notice">
        {t("page.checking")}
      </p>
    ) : status === "signed-out" ? (
      <section aria-labelledby="cuenta-entrar" className="flex flex-col gap-4 rounded-card border border-stone bg-surface p-5 md:p-6">
        <div className="flex flex-col gap-2">
          <h2 id="cuenta-entrar" className="font-display text-title text-ink">
            {t("page.yourAccount")}
          </h2>
          <WhatIsStored />
        </div>
        <button
          type="button"
          aria-expanded={authOpen}
          aria-controls="cuenta-acceso"
          onClick={() => setAuthOpen((o) => !o)}
          className="btn btn-primary lg:hidden"
        >
          {authOpen ? t("page.hideAuth") : t("page.openAuth")}
        </button>
        <div id="cuenta-acceso" className={`${authOpen ? "block" : "hidden"} lg:block`}>
          <AuthPanel initialMode="signin" />
        </div>
      </section>
    ) : (
      <section aria-labelledby="cuenta-sesion" className="flex flex-col gap-4 rounded-card border border-stone bg-surface p-5 md:p-6">
        <h2 id="cuenta-sesion" className="sr-only">
          {t("page.session")}
        </h2>
        <p className="flex min-w-0 items-center gap-3 text-body text-ink">
          <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface-muted font-display text-title">
            {(name ?? email ?? "?").charAt(0).toUpperCase()}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold">{name ?? t("page.yourAccount")}</span>
            <span className="block truncate text-caption text-ink-muted">{email}</span>
          </span>
        </p>
        <WhatIsStored />
        <button type="button" onClick={() => void accountActions.signOut()} className={`${secondaryBtn} self-start`}>
          {t("page.signOut")}
        </button>
      </section>
    );

  return (
    <div className="mx-auto flex w-full max-w-wide flex-col gap-6 px-4 py-5 md:px-8 md:py-8">
      <header className="flex flex-col gap-2">
        <p className="eyebrow">{t("page.eyebrow")}</p>
        <h1 className="font-display text-heading leading-tight text-ink md:text-heading-lg">{name ? t("page.hello", { name: name.split(" ")[0] }) : t("page.title")}</h1>
        <p className="max-w-measure text-body text-ink-muted">
          {t("page.intro")}
        </p>
      </header>

      {status === "signed-in" && recovering && (
        <section className="rounded-card border border-stone bg-surface p-5 md:p-6">
          <NewPasswordForm />
        </section>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="order-2 flex min-w-0 flex-col gap-6 lg:order-1">
          {status !== "loading" && <Preferences key={`${status}:${profile ? JSON.stringify(profile) : "none"}`} />}
          {status === "signed-in" && <DeleteData />}
        </div>
        <aside className="order-1 flex flex-col gap-4 lg:sticky lg:top-6 lg:order-2">{accountCard}</aside>
      </div>
    </div>
  );
}
