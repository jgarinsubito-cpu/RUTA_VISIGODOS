"use client";
/**
 * Assistant workspace (/tu-guia), modelled on Mindtrip /chat: conversation title menu, context
 * pill and trip button on top; empty state or message list in the middle (the only scrolling
 * region); composer at the bottom; place panel beside the chat on lg+ or as a sheet below lg.
 */
import { useSearchParams } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { getSite } from "@/data/content";
import { reschedule } from "@/domain/planner";
import { actions, getAppState, useAppState } from "@/state/store";
import { DESKTOP_QUERY, useMediaQuery } from "@/lib/useMediaQuery";
import { IconInfo, IconTrip } from "@/components/shell/icons";
import { useLocale, useT } from "@/components/shell/I18nProvider";
import { Link, useRouter } from "@/i18n/navigation";
import type { T } from "@/i18n/types";
import { PlacePanel } from "@/components/place/PlacePanel";
import { AssistantMessage } from "./AssistantMessage";
import { Composer } from "./Composer";
import { ContextPill, type Segment } from "./ContextPill";
import { ConversationMenu } from "./ConversationMenu";
import { EmptyState } from "./EmptyState";
import { contextLine, sameContext } from "./format";
import { PlaceSheet } from "@/components/place/PlaceSheet";
import { SignupPrompt } from "@/components/account/SignupPrompt";
import { prefersReducedMotion } from "@/lib/motion";
import { useAssistant } from "./useAssistant";
import { consumeAskHandoff } from "./askHandoff";
import { NearbyControl } from "@/components/nearby/NearbyControl";

function prefillFor(siteId: string | null, t: T<"chat">): string {
  const site = siteId ? getSite(siteId) : undefined;
  return site ? t("prefill", { name: site.name }) : "";
}

function recalculate(failed: string) {
  const s = getAppState();
  if (s.pendingProposal) return;
  try {
    actions.propose(reschedule(s.trip, s.context));
  } catch {
    actions.notify(failed);
  }
}

function TypingIndicator() {
  const t = useT("chat");
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-2xs font-bold text-on-primary">
        RV
      </span>
      <span className="inline-flex items-center gap-2 rounded-card bg-surface px-4 py-3 text-caption text-ink-muted">
        <span aria-hidden="true" className="flex gap-1">
          {[0, 150, 300].map((d) => (
            <span
              key={d}
              className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-bounce"
              style={{ animationDelay: `${d}ms` }}
            />
          ))}
        </span>
        {t("searching")}
      </span>
    </div>
  );
}

export function AssistantWorkspace() {
  const t = useT("chat");
  const locale = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const siteParam = searchParams.get("site");
  const qParam = searchParams.get("q");

  const context = useAppState((s) => s.context);
  const trip = useAppState((s) => s.trip);
  const pendingProposal = useAppState((s) => s.pendingProposal !== null);
  const selectedSiteId = useAppState((s) => s.selectedSiteId);
  const conversations = useAppState((s) => s.conversations);
  const activeId = useAppState((s) => s.activeConversationId);
  const active = conversations.find((c) => c.id === activeId) ?? null;
  const messages = active?.messages ?? [];
  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  const { send, retry, failure, pendingConversationId, sending } = useAssistant(locale);
  const [openSegment, setOpenSegment] = useState<Segment | null>(null);
  const [text, setText] = useState(() => prefillFor(siteParam, t));
  const [seenSite, setSeenSite] = useState(siteParam);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const handledQ = useRef<string | null>(null);

  // ?site=<id> arriving while mounted (e.g. "Preguntar sobre este lugar"): prefill, don't send.
  if (siteParam !== seenSite) {
    setSeenSite(siteParam);
    const prefill = prefillFor(siteParam, t);
    if (prefill) setText(prefill);
  }

  const handleUrl = useEffectEvent((site: string | null, q: string | null) => {
    if (!site && !q) {
      handledQ.current = null;
      return;
    }
    if (site && getSite(site)) {
      // Desktop shows the panel beside the chat. Below lg the panel is a modal sheet that would
      // cover the composer the visitor came to use, so only prefill and focus it there.
      const desktop = window.matchMedia(DESKTOP_QUERY).matches;
      actions.selectSite(desktop ? site : null);
      // After any open sheet unmounts and its focus trap has restored focus.
      requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    }
    // ?q= is sent only when it is an in-app hand-off from Explorar; any other link just prefills.
    if (q && handledQ.current !== q) {
      handledQ.current = q;
      const question = q.slice(0, 1000);
      if (consumeAskHandoff(q.trim())) {
        actions.openConversation(null);
        send(question);
      } else {
        requestAnimationFrame(() => {
          setText(question);
          inputRef.current?.focus({ preventScroll: true });
        });
      }
    }
    router.replace("/tu-guia", { scroll: false });
  });

  useEffect(() => handleUrl(siteParam, qParam), [siteParam, qParam]);

  const lastId = messages.at(-1)?.id;
  const showTyping = sending && pendingConversationId === (active?.id ?? null);
  const showFailure = failure !== null && failure.conversationId === active?.id;

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    // The empty state always opens at the top so its heading is visible.
    if (lastId === undefined && !showTyping && !showFailure) {
      el.scrollTop = 0;
      return;
    }
    el.scrollTo({ top: el.scrollHeight, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [lastId, showTyping, showFailure, activeId]);

  function onSend(value: string) {
    if (send(value)) setText("");
  }

  // Empty trips adopt new preferences in actions.setContext; with stops, the banner offers a recalculation.
  function onSegmentChange(next: Segment | null) {
    setOpenSegment(next);
  }

  const diverged = trip.stops.length > 0 && !sameContext(context, trip.context);
  const panelSiteId = selectedSiteId && getSite(selectedSiteId) ? selectedSiteId : null;
  const empty = messages.length === 0;
  const lastAssistant = messages.at(-1)?.role === "assistant";


  return (
    <>
      <div className="flex h-[calc(100dvh-var(--top-bar)-env(safe-area-inset-top)-var(--mobile-nav)-env(safe-area-inset-bottom))] min-h-0 md:h-dvh">
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="@container/head border-b border-stone bg-ivory px-3 py-2 md:px-6">
            {/* One row (conversation, preferences, «Avisarme cerca» and Mi viaje) only when the header
                is wide enough for all of it with its text (64rem, so the place panel counts too);
                otherwise the preferences go on a row of their own. */}
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 @5xl/head:grid-cols-[minmax(0,1fr)_auto_auto]">
              <div className="order-1 min-w-0">
                <ConversationMenu />
              </div>
              <ContextPill
                context={context}
                open={openSegment}
                onOpenChange={onSegmentChange}
                className="order-3 col-span-2 justify-self-stretch @5xl/head:order-2 @5xl/head:col-span-1"
              />
              <div className="order-2 flex items-center gap-2 justify-self-end @5xl/head:order-3">
              <NearbyControl variant="pill" />
              {/* Below 768 px the tab bar's «Mi viaje» is right under the chat; the header keeps the
                  room for «Avisarme cerca» with its text. */}
              <Link
                href="/mi-viaje"
                className="btn btn-secondary hidden whitespace-nowrap md:inline-flex"
              >
                <IconTrip width={18} height={18} />
                {trip.stops.length > 0 ? (
                  <>
                    {t("trip.count", { count: trip.stops.length })}<span className="sr-only">{t("trip.countSr")}</span>
                  </>
                ) : (
                  t("trip.create")
                )}
              </Link>
              </div>
            </div>
            <p className="sr-only" aria-live="polite">
              {t("preferencesLive", { line: contextLine(context, t) })}
            </p>
          </header>

          {diverged && (
            <div role="status" className="border-b border-stone bg-warn-soft px-3 py-2 md:px-6">
              <div className="mx-auto flex max-w-3xl flex-col gap-2 text-body text-ink md:flex-row md:items-center md:justify-between">
                <p className="flex items-start gap-2">
                  <IconInfo width={18} height={18} className="mt-0.5 shrink-0 text-warn" />
                  {t("diverged.text")}
                </p>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => actions.setContext(trip.context)}
                    className="btn btn-secondary"
                  >
                    {t("diverged.keep")}
                  </button>
                  <button
                    type="button"
                    disabled={pendingProposal}
                    onClick={() => recalculate(t("recalcFailed"))}
                    className="btn btn-primary"
                  >
                    {t("diverged.recalculate")}
                  </button>
                </div>
              </div>
            </div>
          )}

          <div ref={listRef} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {empty && !showTyping && !showFailure ? (
              <EmptyState onPrompt={onSend} onConfigure={() => onSegmentChange("who")} disabled={sending} />
            ) : (
              <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 md:px-6">
                <h1 className="sr-only">{t("heading", { title: active?.title ?? t("newChat") })}</h1>
                {messages.map((m) =>
                  m.role === "user" ? (
                    <div key={m.id} className="flex justify-end">
                      <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-card rounded-br-md bg-surface-muted px-4 py-2.5 text-body text-ink">
                        <span className="sr-only">{t("youSr")}</span>
                        {m.text}
                      </p>
                    </div>
                  ) : (
                    <AssistantMessage
                      key={m.id}
                      text={m.text}
                      answer={m.answer}
                      latest={m.id === lastId}
                      sending={sending}
                      onPrompt={onSend}
                    />
                  ),
                )}
                {showTyping && <TypingIndicator />}
                {showFailure && (
                  <div role="alert" className="notice notice-warn flex-col gap-3 text-body">
                    <p className="flex items-start gap-2">
                      <IconInfo width={18} height={18} className="mt-0.5 shrink-0 text-warn" />
                      <span>{t(failure.timedOut ? "failure.timeout" : "failure.unavailable")}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={retry}
                        disabled={sending}
                        className="btn btn-primary"
                      >
                        {t("retry")}
                      </button>
                      <Link
                        href="/"
                        className="btn btn-secondary"
                      >
                        {t("exploreRoute")}
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          <p className="sr-only" aria-live="polite">
            {showTyping ? t("live.preparing") : lastAssistant ? t("live.ready") : ""}
          </p>

          <Composer value={text} onChange={setText} onSend={onSend} sending={sending} inputRef={inputRef} />
        </div>

        {panelSiteId && isDesktop && (
          <aside aria-label={t("placePanel")} className="flex min-h-0 w-[420px] shrink-0 flex-col border-l border-stone">
            <PlacePanel key={panelSiteId} siteId={panelSiteId} variant="panel" onClose={() => actions.selectSite(null)} />
          </aside>
        )}
      </div>

      {panelSiteId && !isDesktop && <PlaceSheet variant="fullscreen" siteId={panelSiteId} onClose={() => actions.selectSite(null)} />}
      <SignupPrompt ready={!sending && lastAssistant && !pendingProposal && !(panelSiteId && !isDesktop)} />
    </>
  );
}

/** Suspense fallback while search params resolve on the client. */
export function WorkspaceFallback() {
  const t = useT("chat");
  return (
    <div className="flex h-[calc(100dvh-var(--top-bar)-env(safe-area-inset-top)-var(--mobile-nav)-env(safe-area-inset-bottom))] flex-col md:h-dvh" aria-busy="true">
      <div className="h-[6.5rem] border-b border-stone min-[83rem]:h-[3.75rem]" />
      <div className="grid flex-1 place-items-center text-caption text-ink-muted">{t("loading")}</div>
    </div>
  );
}
