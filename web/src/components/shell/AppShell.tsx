"use client";
/**
 * Global layout (docs/rediseno-visual.md, aligned with Descubrí). Desktop: a fixed 256px labelled
 * rail. Phone: a top bar with the logo and "Menú" that scrolls with the page, and five labelled
 * bottom destinations (PLAN.md, "Navigation and principal screens"). "Menú" opens the utility
 * sheet; both bars say "Sin conexión" while the browser has no network. Route changes animate
 * with React ViewTransition.
 */
import { SiteFooter } from "@/components/legal/SiteFooter";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useT } from "./I18nProvider";
import { useEffect, useLayoutEffect, useState, ViewTransition, type ReactNode } from "react";
import { actions, getAppState, useAppState } from "@/state/store";
import { accountActions } from "@/state/account";
import { restoreAppearance } from "@/state/appearance-store";
import { localities } from "@/data/content";
import { useOnline } from "@/lib/useOnline";
import { NoticeToast } from "@/components/shared/NoticeToast";
import { CrownArch } from "@/components/shared/CrownArch";
import { ProposalReview } from "@/components/trip/ProposalReview";
import { NearbyAlertCard } from "@/components/nearby/NearbyAlertCard";
import { NearbyWatcher } from "@/components/nearby/NearbyWatcher";
import { AdvisoryAlert } from "@/components/conditions/AdvisoryAlert";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { AccountLink, DemoNotice, ShellNavLink, UtilitySheet } from "./UtilitySheet";
import {
  IconChat,
  IconHeart,
  IconHome,
  IconMap,
  IconMenu,
  IconOffline,
  IconPlus,
  IconRoute,
  IconSpark,
  IconPin,
  IconTrip,
} from "./icons";

const NAV = [
  { href: "/", label: "nav.explore", icon: IconHome, mobile: true },
  { href: "/tu-guia", label: "nav.assistant", icon: IconChat, mobile: true },
  { href: "/mi-viaje", label: "nav.trip", icon: IconTrip, mobile: true },
  { href: "/mapa", label: "nav.map", icon: IconMap, mobile: true },
  { href: "/planificar", label: "nav.plan", icon: IconSpark, mobile: false },
  { href: "/rutas", label: "nav.routes", icon: IconRoute, mobile: false },
  { href: "/servicios", label: "nav.services", icon: IconPin, mobile: false },
  { href: "/guardados", label: "nav.saved", icon: IconHeart, mobile: true },
] as const;

/** On a phone, the rail's other destinations live in the utility sheet. */
const SHEET_LINKS = NAV.filter((n) => !n.mobile);

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Full-screen pages (assistant, map, guided tours) have no room for the footer; the rail links the legal pages there. */
function withFooter(pathname: string): boolean {
  if (pathname === "/tu-guia" || pathname === "/mapa") return false;
  return !/\/(recorrido|visita|coche)$/.test(pathname);
}

/** Says "Sin conexión" while offline; the live region stays mounted so the change is announced. */
function OfflineNotice({ online, className = "" }: { online: boolean; className?: string }) {
  const t = useT("shell");
  return (
    <p role="status" className={className}>
      {!online && (
        <span className="inline-flex items-center gap-1 rounded-control bg-warn-soft px-2.5 py-1 text-2xs font-semibold text-ink">
          <IconOffline width={16} className="shrink-0 text-warn" />
          {t("offline")}
        </span>
      )}
    </p>
  );
}

const MENU_BUTTON = "items-center gap-2 font-medium transition-colors duration-150 hover:bg-surface-muted hover:text-ink";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const online = useOnline();
  const t = useT("shell");
  // The sheet belongs to the screen it was opened on: any route change closes it.
  const [menuAt, setMenuAt] = useState<string | null>(null);
  const menuOpen = menuAt === pathname;
  const stopCount = useAppState((s) => s.trip.stops.length);
  const conversations = useAppState((s) => s.conversations);
  const recent = conversations.filter((c) => c.messages.length > 0);
  const activeConversationId = useAppState((s) => s.activeConversationId);

  // Session and display choices (larger text, less motion) apply on every screen.
  useEffect(() => accountActions.start(), []);
  // The saved colour mode, contrast and text size stay on <html> even if React had to rebuild it.
  useLayoutEffect(() => restoreAppearance(), []);

  // A place selected on one screen must not pop up as a panel or modal sheet on the next. Layout
  // effects run before the new page's passive effects, so pages that select on arrival
  // (/tu-guia?site=…) still win.
  useLayoutEffect(() => {
    if (getAppState().selectedSiteId !== null) actions.selectSite(null);
  }, [pathname]);

  // The content admin has its own frame (components/admin/AdminShell), without visitor navigation.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return <div className="min-h-dvh">{children}</div>;
  }

  function startChat() {
    // The conversation is created on the first message, so empty chats never pile up.
    actions.openConversation(null);
    router.push("/tu-guia");
  }

  const openMenu = () => setMenuAt(pathname);
  const closeMenu = () => setMenuAt(null);

  return (
    <div className="flex min-h-dvh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-card focus:bg-surface focus:px-4 focus:py-3"
      >
        {t("skipToContent")}
      </a>

      {/* Desktop rail */}
      <aside
        className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col overflow-y-auto border-r border-stone bg-surface md:flex"
        aria-label={t("mainNavigation")}
      >
        <div className="px-5 pb-1 pt-4">
          <Link href="/" className="flex items-center gap-2.5 rounded-card" aria-label={t("homeLink")}>
            <CrownArch className="h-9 w-10 shrink-0" />
            <span className="min-w-0 leading-tight">
              <span className="block font-display text-title text-ink">Ruta Visigoda</span>
              <span className="block text-caption text-ink-muted">{localities().join(" · ")}</span>
            </span>
          </Link>
          <OfflineNotice online={online} className="mt-2" />
        </div>

        <nav className="mt-2 flex flex-col px-3">
          {NAV.map(({ href, label, icon }) => (
            <ShellNavLink key={href} href={href} label={t(label)} icon={icon} active={isActive(pathname, href)} dense>
              {href === "/mi-viaje" && stopCount > 0 && (
                <span className="text-caption font-semibold tabular-nums text-ink-muted" aria-label={t.plural("stopCount", stopCount)}>
                  {stopCount}
                </span>
              )}
            </ShellNavLink>
          ))}
        </nav>

        <div className="mt-3 px-3">
          <button
            type="button"
            onClick={startChat}
            className="flex min-h-target-min w-full items-center justify-center gap-2 rounded-control border border-field-border text-body font-medium text-ink transition-colors hover:bg-surface-muted"
          >
            <IconPlus width={18} />
            {t("newChat")}
          </button>
        </div>

        {recent.length > 0 && (
          /* Keeps room for about three chats; on short windows the whole rail scrolls instead. */
          <div className="relative mt-4 min-h-36 flex-1 overflow-y-auto px-3">
            <p className="px-3 pb-1.5 text-caption font-medium text-ink-muted">{t("recentChats")}</p>
            <ul className="flex flex-col">
              {recent.slice(0, 12).map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => {
                      actions.openConversation(c.id);
                      router.push("/tu-guia");
                    }}
                    className={`flex min-h-target-min w-full items-center rounded-card px-3 text-left text-caption transition-colors ${
                      c.id === activeConversationId && pathname === "/tu-guia"
                        ? "bg-surface-muted text-ink"
                        : "text-ink-muted hover:bg-surface-muted hover:text-ink"
                    }`}
                  >
                    <span className="truncate">{c.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto flex flex-col px-3 pb-4 pt-2">
          {/* The language is always in sight on the desktop rail (on phones it heads the menu). */}
          <LanguageSwitcher className="mb-2" />
          <button
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className={`flex min-h-target-min rounded-card px-3 text-body text-ink-muted ${MENU_BUTTON}`}
          >
            <IconMenu width={22} />
            {t("menu")}
          </button>
          <AccountLink active={isActive(pathname, "/cuenta")} dense />
          <DemoNotice />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Phone top bar: scrolls away with the page; the bottom bar stays. */}
        <header className="flex h-[calc(var(--top-bar)+env(safe-area-inset-top))] shrink-0 items-center gap-2 border-b border-stone bg-surface pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[env(safe-area-inset-top)] md:hidden">
          <Link href="/" className="flex min-h-target-min min-w-0 items-center gap-2 rounded-card" aria-label={t("homeLink")}>
            <CrownArch className="h-8 w-9 shrink-0" />
            {/* Offline, the notice takes the name's place (the link keeps its name). With the larger text
                the name goes on two lines rather than being cut; both fit in the bar. */}
            {online && <span className="font-display text-title leading-tight text-ink">Ruta Visigoda</span>}
          </Link>
          <OfflineNotice online={online} className="ml-auto" />
          <button
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className={`inline-flex min-h-target shrink-0 rounded-control px-3 text-body text-ink ${MENU_BUTTON}`}
          >
            <IconMenu width={22} />
            {t("menu")}
          </button>
        </header>

        <main
          id="main"
          tabIndex={-1}
          className="flex-1 pb-[calc(var(--mobile-nav)+env(safe-area-inset-bottom))] focus:outline-none md:pb-0"
        >
          {/* Route change: the old page fades out, the new one fades in (React ViewTransition). */}
          <ViewTransition key={pathname} enter="page-in" exit="page-out" default="none">
            {/* The footer goes inside the page box: outside it, main's height ignores it and the rail stops sticking. */}
            <div className="min-h-full">
              {children}
              {withFooter(pathname) && <SiteFooter />}
            </div>
          </ViewTransition>
        </main>
      </div>

      {/* Mobile bottom navigation, anchored to the screen edge. Each tab takes its label's width plus an equal share of the rest,
          so "Guardados" at 13px still fits at 320px (equal fifths would be 64px for a 73px label). */}
      <nav
        aria-label={t("mainNavigation")}
        className="fixed inset-x-0 bottom-0 z-30 flex border-t border-stone bg-surface pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] md:hidden"
      >
        {NAV.filter((n) => n.mobile).map(({ href, label: labelKey, icon: Icon }) => {
          const label = t(labelKey);
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`relative flex min-h-[var(--mobile-nav)] min-w-0 flex-auto flex-col items-center justify-center gap-1 whitespace-nowrap px-1 text-2xs transition-colors duration-150 ${
                active ? "font-semibold text-ink" : "text-ink-muted"
              }`}
            >
              {/* The selected destination: a bar above it as well as bold text (never colour alone). */}
              {active && <span aria-hidden="true" className="absolute inset-x-3 top-0 h-0.75 rounded-b-full bg-primary" />}
              <Icon width={24} />
              {label}
              {href === "/mi-viaje" && stopCount > 0 && (
                <span className="absolute right-[calc(50%-18px)] top-2.5 h-2 w-2 rounded-full bg-ink" aria-hidden />
              )}
            </Link>
          );
        })}
      </nav>

      {menuOpen && <UtilitySheet onClose={closeMenu} links={SHEET_LINKS} isActive={(href) => isActive(pathname, href)} />}
      <NoticeToast />
      <NearbyWatcher />
      <NearbyAlertCard />
      <AdvisoryAlert />
      <ProposalReview />
    </div>
  );
}
