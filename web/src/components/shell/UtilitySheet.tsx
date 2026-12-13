"use client";
/**
 * Utility sheet (docs/rediseno-visual.md, as in Descubrí), opened by "Menú" in the phone's top bar
 * and in the desktop rail: from the bottom on a phone, from the right on a computer. It holds the
 * destinations that do not fit in the phone's bottom bar, the colour mode and high contrast
 * (state/appearance.ts), the text size (state/account.ts, with the account screen's display
 * answers), all kept on this device, the account and the demo notice with the legal pages.
 * Every link goes where the same link in the rail goes.
 */
import { Link } from "@/i18n/navigation";
import { useId, useRef, type ComponentType, type ReactNode, type SVGProps } from "react";
import { DEMO_NOTICE } from "@/lib/demo-notice";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { accountActions, useAccount } from "@/state/account";
import type { ColorMode, TextSize } from "@/state/appearance";
import { setAppearance, useAppearance } from "@/state/appearance-store";
import type { MessageKey } from "@/i18n/types";
import { useT } from "./I18nProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { IconClose, IconUser } from "./icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const ROW =
  "flex items-center gap-3 rounded-card px-3 transition-colors duration-150 hover:bg-surface-muted hover:text-ink";

/**
 * A destination row: icon, label, and the selected state in bold on a soft fill. 48px tall in the sheet;
 * `dense` (44px, the minimum) is for the desktop rail, used with a mouse, so recent chats keep room.
 */
export function ShellNavLink({
  href,
  label,
  icon: Icon,
  active,
  onNavigate,
  dense = false,
  children,
}: {
  href: string;
  label: string;
  icon: Icon;
  active: boolean;
  onNavigate?: () => void;
  dense?: boolean;
  children?: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`${ROW} ${dense ? "min-h-target-min" : "min-h-target"} text-body ${active ? "bg-surface-muted font-semibold text-ink" : "text-ink-muted"}`}
    >
      <Icon width={22} className="shrink-0" />
      {/* Wraps instead of truncating: at 17px "Entrar o crear cuenta" does not fit the 256px rail on one line. */}
      <span className="min-w-0 flex-1 py-1.5 wrap-anywhere">{label}</span>
      {children}
    </Link>
  );
}

/** "Entrar o crear cuenta" (or the signed-in address); absent when accounts are not configured. */
export function AccountLink({ active, onNavigate, dense }: { active: boolean; onNavigate?: () => void; dense?: boolean }) {
  const t = useT("shell");
  const status = useAccount((s) => s.status);
  const email = useAccount((s) => s.email);
  if (status === "unavailable") return null;
  return (
    <ShellNavLink
      href="/cuenta"
      label={status === "signed-in" && email ? email : t("signIn")}
      icon={IconUser}
      active={active}
      onNavigate={onNavigate}
      dense={dense}
    />
  );
}

/**
 * The prototype notice and the legal pages, in the desktop rail and at the foot of the sheet. The
 * notice shows with real content as well as with the demo catalog, the same on the server and in the
 * browser, until NEXT_PUBLIC_DEMO_NOTICE turns it off (lib/demo-notice.ts).
 */
export function DemoNotice({ onNavigate }: { onNavigate?: () => void }) {
  const t = useT("shell");
  return (
    <div className="px-3 text-caption text-ink-muted">
      {DEMO_NOTICE && (
        <p>
          <span className="font-semibold text-ink">{t("demoVersion")}</span> · {t("demoPending")}
        </p>
      )}
      <Link
        href="/aviso-legal"
        onClick={onNavigate}
        className="-mx-1 mt-1 inline-flex min-h-target-min items-center px-1 underline underline-offset-4 hover:text-ink"
      >
        {t("legalLinks")}
      </Link>
    </div>
  );
}

const MODES: { value: ColorMode; label: MessageKey<"shell"> }[] = [
  { value: "system", label: "colorMode.system" },
  { value: "light", label: "colorMode.light" },
  { value: "dark", label: "colorMode.dark" },
];

/** "Texto más grande" in two steps; kept on this device with the account screen's display answers. */
const TEXT_SIZES: { value: TextSize; label: MessageKey<"shell"> }[] = [
  { value: "normal", label: "textSize.normal" },
  { value: "large", label: "textSize.large" },
  { value: "larger", label: "textSize.larger" },
];

const CHOICE = `${ROW} cursor-pointer text-body text-ink has-[:checked]:font-semibold`;
const MARK = "size-5 shrink-0 accent-primary";

export function UtilitySheet({
  onClose,
  links,
  isActive,
}: {
  onClose: () => void;
  /** Destinations shown in the rail but not in the phone's bottom bar. */
  links: readonly { href: string; label: MessageKey<"shell">; icon: Icon }[];
  isActive: (href: string) => boolean;
}) {
  const t = useT("shell");
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const modeName = useId();
  const sizeName = useId();
  const appearance = useAppearance();
  const display = useAccount((s) => s.display);
  useFocusTrap(ref, true, onClose);

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-stretch md:justify-end">
      <div aria-hidden="true" className="absolute inset-0 bg-scrim" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative flex max-h-[92dvh] w-full flex-col overflow-y-auto rounded-t-sheet bg-surface shadow-overlay md:max-h-none md:max-w-sm md:rounded-none"
      >
        <header className="flex items-center justify-between gap-3 border-b border-stone px-gutter py-3">
          <h2 id={titleId} className="font-display text-title text-ink">
            {t("menu")}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-target shrink-0 items-center gap-2 rounded-control border border-field-border px-4 text-body font-medium text-ink transition-colors hover:bg-surface-muted"
          >
            <IconClose width={20} />
            {t("closeMenu")}
          </button>
        </header>

        <div className="flex flex-col gap-stack px-gutter pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-stack">
          <ul className="flex flex-col gap-1 border-b border-stone pb-stack md:hidden">
            {links.map(({ href, label, icon }) => (
              <li key={href}>
                <ShellNavLink href={href} label={t(label)} icon={icon} active={isActive(href)} onNavigate={onClose} />
              </li>
            ))}
          </ul>

          <fieldset className="flex flex-col gap-1">
            <legend className="mb-1 px-3 text-caption font-semibold text-ink-muted">{t("colorMode.label")}</legend>
            {MODES.map(({ value, label }) => (
              <label key={value} className={CHOICE}>
                <input
                  type="radio"
                  name={modeName}
                  value={value}
                  checked={appearance.colorMode === value}
                  onChange={() => setAppearance({ colorMode: value })}
                  className={MARK}
                />
                {t(label)}
              </label>
            ))}
          </fieldset>

          <div>
            <label className={CHOICE}>
              <input
                type="checkbox"
                checked={appearance.highContrast}
                onChange={(e) => setAppearance({ highContrast: e.target.checked })}
                className={MARK}
              />
              {t("highContrast")}
            </label>
          </div>

          <fieldset className="flex flex-col gap-1 border-b border-stone pb-stack">
            <legend className="mb-1 px-3 text-caption font-semibold text-ink-muted">{t("textSize.label")}</legend>
            {TEXT_SIZES.map(({ value, label }) => (
              <label key={value} className={CHOICE}>
                <input
                  type="radio"
                  name={sizeName}
                  value={value}
                  checked={display.textSize === value}
                  onChange={() => accountActions.setDisplay({ ...display, textSize: value })}
                  className={MARK}
                />
                {t(label)}
              </label>
            ))}
          </fieldset>

          <LanguageSwitcher />

          <AccountLink active={isActive("/cuenta")} onNavigate={onClose} />
          <DemoNotice onNavigate={onClose} />
        </div>
      </div>
    </div>
  );
}
