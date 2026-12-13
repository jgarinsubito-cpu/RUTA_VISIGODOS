"use client";
/**
 * Preferences and accessibility on /cuenta.
 *   Guests: everything applies and is kept on this device.
 *   Signed in: explanation style, transport, interests, pace and group go to the account; access
 *   needs and display answers only with the consent box ticked, because they can reveal health
 *   information. Without consent they still apply on this device.
 */
import { useId, useState } from "react";
import type { TransportMode, VisitorPreferences, VisitorProfile } from "@/domain/types";
import { TRANSPORT_LABEL } from "@/lib/labels";
import { actions, useAppState } from "@/state/store";
import { accountActions, textSizeFor, useAccount, type DisplayAnswers, type Result } from "@/state/account";
import { PROFILE_LABEL } from "@/components/chat/format";
import { useT } from "@/components/shell/I18nProvider";
import { AccessNeedsPicker, ChipGroup, InterestTiles, PaceAndGroup } from "./Flairs";

type Display = "largerText" | "reduceMotion";
const DISPLAY_LABEL = { largerText: "display.largerText", reduceMotion: "display.reduceMotion" } as const satisfies Record<Display, string>;

export function Preferences() {
  const t = useT("account");
  const tc = useT("chat");
  const id = useId();
  const signedIn = useAccount((s) => s.status === "signed-in");
  const profile = useAccount((s) => s.profile);
  const display = useAccount((s) => s.display);
  const context = useAppState((s) => s.context);
  const devicePrefs = useAppState((s) => s.preferences);

  // Draft starts from the account when there is one, else from this device.
  const [visitorProfile, setVisitorProfile] = useState<VisitorProfile>(profile?.visitorProfile ?? context.profile);
  const [transport, setTransport] = useState<TransportMode>(profile?.transport ?? context.transport);
  const [prefs, setPrefs] = useState<VisitorPreferences>(
    profile
      ? {
          interests: profile.interests,
          pace: profile.pace,
          group: profile.group,
          accessNeeds: profile.accessibilityConsent ? profile.accessibility.needs : devicePrefs.accessNeeds,
        }
      : devicePrefs,
  );
  const [displayDraft, setDisplayDraft] = useState<DisplayAnswers>(
    profile?.accessibilityConsent
      ? { textSize: textSizeFor(profile.accessibility.largerText, display.textSize), reduceMotion: profile.accessibility.reduceMotion }
      : display,
  );
  // The text size can also change from the menu while this form is open: the form follows it.
  const [liveTextSize, setLiveTextSize] = useState(display.textSize);
  if (display.textSize !== liveTextSize) {
    setLiveTextSize(display.textSize);
    setDisplayDraft((d) => ({ ...d, textSize: display.textSize }));
  }
  const [consent, setConsent] = useState(profile?.accessibilityConsent ?? false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function save() {
    setBusy(true);
    // Always apply here; the account only stores what the visitor agreed to.
    actions.setContext({ profile: visitorProfile, transport });
    actions.setPreferences(prefs);
    accountActions.setDisplay(displayDraft);
    const r = signedIn
      ? await accountActions.saveProfile({
          visitorProfile,
          transport,
          interests: prefs.interests,
          pace: prefs.pace,
          group: prefs.group,
          accessibility: { needs: prefs.accessNeeds, largerText: displayDraft.textSize !== "normal", reduceMotion: displayDraft.reduceMotion },
          accessibilityConsent: consent,
        })
      : { ok: true as const, message: t("prefs.savedDevice") };
    setResult(r);
    setBusy(false);
  }

  // "Texto más grande" is on at either larger step (the menu chooses which).
  const displayOn: Record<Display, boolean> = { largerText: displayDraft.textSize !== "normal", reduceMotion: displayDraft.reduceMotion };
  const selectedDisplay = (Object.keys(DISPLAY_LABEL) as Display[]).filter((k) => displayOn[k]);

  const section = "flex flex-col gap-5 border-t border-stone pt-6";

  return (
    <form
      aria-labelledby={`${id}-title`}
      className="flex flex-col gap-6 rounded-card border border-stone bg-surface p-5 md:p-7"
      onSubmit={(e) => {
        e.preventDefault();
        if (!busy) void save();
      }}
    >
      <div className="flex flex-col gap-1">
        <h2 id={`${id}-title`} className="font-display text-title text-ink">
          {t("prefs.title")}
        </h2>
        <p className="text-caption text-ink-muted">
          {t("prefs.intro")} {signedIn ? t("prefs.whereAccount") : t("prefs.whereDevice")}
        </p>
      </div>

      <InterestTiles selected={prefs.interests} onChange={(interests) => setPrefs((p) => ({ ...p, interests }))} />

      <section aria-label={t("prefs.travelSection")} className={section}>
        <PaceAndGroup value={prefs} onChange={setPrefs} />
        <ChipGroup<TransportMode>
          legend={t("prefs.transportLegend")}
          multiple={false}
          options={(Object.keys(TRANSPORT_LABEL) as TransportMode[]).map((t) => ({ value: t, label: TRANSPORT_LABEL[t] }))}
          selected={[transport]}
          onToggle={(t) => setTransport(t)}
        />
        <ChipGroup<VisitorProfile>
          legend={t("prefs.profileLegend")}
          layout="cards"
          multiple={false}
          options={(Object.keys(PROFILE_LABEL) as VisitorProfile[]).map((p) => ({ value: p, label: tc(`profile.${p}`), hint: tc(`profile.${p}.hint`) }))}
          selected={[visitorProfile]}
          onToggle={(p) => setVisitorProfile(p)}
        />
      </section>

      <section aria-label={t("prefs.accessSection")} className={section}>
        <AccessNeedsPicker value={prefs.accessNeeds} onChange={(accessNeeds) => setPrefs((p) => ({ ...p, accessNeeds }))} />
        <ChipGroup<Display>
          legend={t("prefs.displayLegend")}
          description={t("prefs.displayDescription")}
          multiple
          options={(Object.keys(DISPLAY_LABEL) as Display[]).map((k) => ({ value: k, label: t(DISPLAY_LABEL[k]) }))}
          selected={selectedDisplay}
          onToggle={(k) =>
            setDisplayDraft((d) =>
              k === "largerText" ? { ...d, textSize: d.textSize === "normal" ? "large" : "normal" } : { ...d, reduceMotion: !d.reduceMotion },
            )
          }
        />
        {signedIn && (
          <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-card bg-surface-muted p-4 text-body text-ink">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-primary" />
            <span className="flex flex-col gap-0.5">
              <span className="font-semibold">{t("prefs.consentTitle")}</span>
              <span className="text-caption text-ink-muted">{t("prefs.consentText")}</span>
            </span>
          </label>
        )}
      </section>

      {/* The note stays in the form; only the button and the result ride in the fixed bar, so the bar
          and the tabs keep under a quarter of a 375×667 screen. */}
      <p className="text-caption text-ink-muted">{t("prefs.tripUnchanged")}</p>
      <div className="sticky bottom-[calc(var(--mobile-nav)+env(safe-area-inset-bottom))] -mx-5 -mb-5 flex flex-col gap-2 rounded-b-card border-t border-stone bg-surface px-5 py-3 md:bottom-0 md:flex-row md:items-center md:-mx-7 md:-mb-7 md:px-7">
        <button type="submit" disabled={busy} className="btn btn-primary">
          {busy ? t("prefs.busy") : t("prefs.submit")}
        </button>
        <p aria-live="polite" className={`text-caption empty:sr-only ${result && !result.ok ? "font-semibold text-ink" : "text-ink-muted"}`}>
          {result?.message}
        </p>
      </div>
    </form>
  );
}
