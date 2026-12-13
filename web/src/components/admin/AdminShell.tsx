"use client";
/**
 * Frame of the content admin (/admin): its own navigation instead of the visitor one, and the access
 * checks every admin page needs (configured, signed in, staff).
 *
 * On a computer the sections sit in a side column, grouped by task (content, the home page and the
 * assistant, services, publishing). On a phone, for quick fixes, a top bar names the section you are
 * in and «Secciones» opens the same list in a sheet. The same addresses as always.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";
import { AuthPanel } from "@/components/account/AuthForms";
import { CrownArch } from "@/components/shared/CrownArch";
import { IconClose, IconInfo, IconMenu } from "@/components/shell/icons";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { accountActions, useAccount } from "@/state/account";
import { adminActions, useAdmin } from "@/state/admin";
import { IconExternal } from "./icons";
import { KIND_INFO } from "./model";
import { btnPrimary, btnSecondary } from "./ui";

interface NavItem {
  href: string;
  label: string;
}

const GROUPS: { label: string | null; items: NavItem[] }[] = [
  { label: null, items: [{ href: "/admin", label: "Resumen" }] },
  {
    label: "Contenido",
    items: (["site", "stop", "claim", "story", "route", "piece"] as const).map((k) => ({ href: KIND_INFO[k].path, label: KIND_INFO[k].many })),
  },
  {
    label: "Portada y asistente",
    items: [
      { href: KIND_INFO.showcase.path, label: KIND_INFO.showcase.many },
      { href: "/admin/probar", label: "Probar el asistente" },
    ],
  },
  { label: "Red de servicios", items: [{ href: KIND_INFO.service.path, label: KIND_INFO.service.many }] },
  { label: "Publicación", items: [{ href: "/admin/publicar", label: "Publicar" }] },
];

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`);
}

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto flex max-w-xl flex-col gap-3 rounded-card border border-stone bg-surface p-5 md:p-6">
      <h1 className="font-display text-heading text-ink">{title}</h1>
      {children}
    </section>
  );
}

function Gate() {
  const status = useAdmin((s) => s.status);
  const error = useAdmin((s) => s.error);
  const email = useAccount((s) => s.email);
  switch (status) {
    case "unavailable":
      return (
        <Notice title="Gestor de contenidos no disponible">
          <p className="text-body text-ink-muted">
            Esta instalación no está conectada al almacén de contenidos (Supabase). La web muestra el catálogo de demostración
            incluido en la app. Para activar el gestor, configura las variables de Supabase y aplica la migración del gestor
            (docs/ADMIN.md).
          </p>
        </Notice>
      );
    case "loading":
      return (
        <p aria-live="polite" className="text-body text-ink-muted">
          Comprobando tu acceso…
        </p>
      );
    case "signed-out":
      return (
        <Notice title="Inicio de sesión">
          <p className="text-body text-ink-muted">El gestor es solo para el equipo editorial. Usa la cuenta con la que te dieron acceso.</p>
          <AuthPanel initialMode="signin" />
        </Notice>
      );
    case "not-staff":
      return (
        <Notice title="Tu cuenta no tiene acceso">
          <p className="text-body text-ink-muted">
            {email ? `${email} no` : "Esta cuenta no"} forma parte del equipo editorial. Pide a quien administra el proyecto que te añada
            (docs/ADMIN.md, «Quién puede editar»).
          </p>
          <button type="button" onClick={() => void accountActions.signOut()} className={`${btnSecondary} self-start`}>
            Cerrar sesión
          </button>
        </Notice>
      );
    case "error":
      return (
        <Notice title="No se pudo cargar el gestor">
          <p className="flex items-start gap-2 text-body text-danger">
            <IconInfo width={18} height={18} className="mt-1 shrink-0" />
            {error}
          </p>
          <button type="button" onClick={() => void adminActions.reload()} className={`${btnPrimary} self-start`}>
            Reintentar
          </button>
        </Notice>
      );
    default:
      return null;
  }
}

function Brand({ onNavigate, compact = false }: { onNavigate?: () => void; compact?: boolean }) {
  return (
    <Link href="/admin" onClick={onNavigate} className="flex min-h-target min-w-0 items-center gap-2.5 rounded-card">
      {/* In the phone bar the mark gives way below 368px so the name never runs into «Secciones». */}
      <CrownArch className={`h-8 w-9 shrink-0 ${compact ? "hidden min-[23rem]:block" : ""}`} />
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="text-body font-semibold text-ink">Gestor de contenidos</span>
        <span className="text-2xs text-ink-muted">Ruta Visigoda</span>
      </span>
    </Link>
  );
}

function RoleBadge() {
  const role = useAdmin((s) => s.role);
  if (!role) return null;
  return (
    <span className="self-start rounded-control border border-field-border px-2.5 py-0.5 text-2xs font-semibold text-ink-muted">
      {role === "validator" ? "Validación" : "Edición"}
    </span>
  );
}

/** The sections, grouped; «Publicar» shows how many changes wait for review. */
function SectionLinks({ pathname, inReview, onNavigate }: { pathname: string; inReview: number; onNavigate?: () => void }) {
  return (
    <nav aria-label="Secciones del gestor" className="flex flex-col gap-4">
      {GROUPS.map((group) => (
        <div key={group.label ?? "inicio"} className="flex flex-col gap-0.5">
          {group.label && <p className="px-3 pb-1 text-2xs font-semibold text-ink-muted">{group.label}</p>}
          <ul className="flex flex-col gap-0.5">
            {group.items.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-target items-center gap-2 rounded-card px-3 text-body transition-colors ${
                      active ? "bg-surface-muted font-semibold text-ink" : "text-ink-muted hover:bg-surface-muted hover:text-ink"
                    }`}
                  >
                    <span className="min-w-0 flex-1">{label}</span>
                    {href === "/admin/publicar" && inReview > 0 && (
                      <span className="rounded-control bg-warn-soft px-2 text-2xs font-semibold tabular-nums text-warn">
                        {inReview}
                        <span className="sr-only"> en revisión</span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function ExitLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-1">
      <Link href="/" onClick={onNavigate} className="flex min-h-target items-center gap-2 rounded-card px-3 text-body text-ink-muted hover:bg-surface-muted hover:text-ink">
        <IconExternal width={20} className="shrink-0" />
        Ver la web
      </Link>
      <button
        type="button"
        onClick={() => void accountActions.signOut()}
        className="flex min-h-target items-center gap-2 rounded-card px-3 text-left text-body text-ink-muted hover:bg-surface-muted hover:text-ink"
      >
        Cerrar sesión
      </button>
    </div>
  );
}

/** The phone's sheet with the same sections (focus kept inside, Escape closes). */
function SectionsSheet({ pathname, inReview, onClose }: { pathname: string; inReview: number; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-end lg:hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-scrim" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Secciones"
        tabIndex={-1}
        className="relative flex max-h-[92dvh] w-full flex-col overflow-y-auto rounded-t-sheet bg-surface shadow-overlay"
      >
        <header className="flex items-center justify-between gap-3 border-b border-stone px-gutter py-3">
          <h2 className="font-display text-title text-ink">Secciones</h2>
          <button type="button" onClick={onClose} className={btnSecondary}>
            <IconClose width={20} />
            Cerrar
          </button>
        </header>
        <div className="flex flex-col gap-stack px-gutter pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-stack">
          <RoleBadge />
          <SectionLinks pathname={pathname} inReview={inReview} onNavigate={onClose} />
          <div className="border-t border-stone pt-stack">
            <ExitLinks onNavigate={onClose} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const status = useAdmin((s) => s.status);
  const inReview = useAdmin((s) => s.records.filter((r) => r.status === "review").length);
  const [sheet, setSheet] = useState(false);
  const ready = status === "ready";
  const current = GROUPS.flatMap((g) => g.items).find((i) => isActive(pathname, i.href));

  return (
    <div className={`min-h-dvh bg-ivory ${ready ? "lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]" : ""}`}>
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-card focus:bg-surface focus:px-3 focus:py-2"
      >
        Saltar al contenido
      </a>

      {ready && (
        <aside className="sticky top-0 hidden h-dvh flex-col gap-5 overflow-y-auto border-r border-stone bg-surface px-3 py-4 lg:flex">
          <div className="flex flex-col gap-2 px-1">
            <Brand />
            <RoleBadge />
          </div>
          <SectionLinks pathname={pathname} inReview={inReview} />
          <div className="mt-auto border-t border-stone pt-3">
            <ExitLinks />
          </div>
        </aside>
      )}

      <div className="flex min-w-0 flex-col">
        <header className={`flex items-center gap-3 border-b border-stone bg-surface px-gutter py-2 ${ready ? "lg:hidden" : "md:px-gutter-lg"}`}>
          <div className="min-w-0 flex-1">
            <Brand compact={ready} />
          </div>
          {ready ? (
            <button type="button" onClick={() => setSheet(true)} aria-haspopup="dialog" aria-expanded={sheet} className={`${btnSecondary} shrink-0 px-4`}>
              <IconMenu width={20} />
              Secciones
              {inReview > 0 && (
                <span className="rounded-control bg-warn-soft px-2 text-2xs font-semibold tabular-nums text-warn">
                  {inReview}
                  <span className="sr-only"> en revisión</span>
                </span>
              )}
            </button>
          ) : (
            <Link href="/" className={`${btnSecondary} shrink-0`}>
              Ver la web
            </Link>
          )}
        </header>
        {ready && current && current.href !== "/admin" && (
          <p className="border-b border-stone bg-surface px-gutter py-2 text-caption text-ink-muted lg:hidden">
            Estás en <span className="font-semibold text-ink">{current.label}</span>
          </p>
        )}
        <main id="admin-main" tabIndex={-1} className="mx-auto w-full max-w-wide flex-1 px-gutter py-6 focus:outline-none md:px-gutter-lg md:py-8">
          {ready ? children : <Gate />}
        </main>
      </div>

      {sheet && <SectionsSheet pathname={pathname} inReview={inReview} onClose={() => setSheet(false)} />}
    </div>
  );
}
