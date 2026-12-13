"use client";
/**
 * Optional visitor account (Supabase Auth + public.profiles). Guest use stays the default: trips,
 * saved places and chats remain on this device whether or not the visitor signs in.
 *
 * What an account stores: visit preferences (explanation profile, transport, interests, pace,
 * who they travel with) and, only with explicit consent, accessibility needs and display answers. Signing in applies them to the trip context through actions.setContext,
 * which never reschedules a trip that has stops (product rule 3).
 *
 * Display answers (larger text, less motion) also work without an account: they are kept on this
 * device and applied to <html> as data attributes (globals.css).
 */
import { useSyncExternalStore } from "react";
import type { AuthError, PostgrestError, Session } from "@supabase/supabase-js";
import { ACCESS_NEEDS, type AccessNeed, type TransportMode, type TravelGroup, type TravelPace, type VisitorPreferences, type VisitorProfile } from "@/domain/types";
import { enabledProviders, supabase, supabaseConfigured } from "@/lib/supabase";
import { activeT } from "@/i18n/runtime";
import { actions as appActions, getAppState } from "./store";
import { DISPLAY_KEY, parseTextSize, type TextSize } from "./appearance";

export interface AccessibilityAnswers {
  /** Access needs to consider in recommendations (step-free ones switch on the planner check). */
  needs: AccessNeed[];
  /** Larger text across the app. */
  largerText: boolean;
  /** Fewer animations, whatever the system setting says. */
  reduceMotion: boolean;
}

export interface AccountProfile {
  visitorProfile: VisitorProfile;
  transport: TransportMode;
  interests: string[];
  pace: TravelPace | null;
  group: TravelGroup | null;
  accessibility: AccessibilityAnswers;
  /** Accessibility answers are stored in the account only while this is true. */
  accessibilityConsent: boolean;
}

export type AccountStatus = "unavailable" | "loading" | "signed-out" | "signed-in";

export interface AccountState {
  status: AccountStatus;
  email: string | null;
  /** Name given at sign-up (or by Google). */
  name: string | null;
  userId: string | null;
  /** Null until loaded, or when the visitor has not saved preferences yet. */
  profile: AccountProfile | null;
  /** Display answers on this device (applied for guests too). */
  display: DisplayAnswers;
  /** The visitor arrived from a password-reset link and must choose a new password. */
  recovering: boolean;
  /** Google sign-in is switched on in the project (the button is hidden otherwise). */
  googleEnabled: boolean;
}

/**
 * On this device the larger text has two steps (state/appearance.ts); the account keeps only
 * whether text is larger, so its answer is `textSize !== "normal"`.
 */
export interface DisplayAnswers {
  textSize: TextSize;
  reduceMotion: boolean;
}

/** The size for the account's answer: larger keeps a larger step already chosen here. */
export function textSizeFor(largerText: boolean, current: TextSize): TextSize {
  return largerText ? (current === "normal" ? "large" : current) : "normal";
}

export const NO_ACCESSIBILITY: AccessibilityAnswers = { needs: [], largerText: false, reduceMotion: false };

let state: AccountState = {
  status: supabaseConfigured() ? "loading" : "unavailable",
  email: null,
  name: null,
  userId: null,
  profile: null,
  display: { textSize: "normal", reduceMotion: false },
  recovering: false,
  googleEnabled: false,
};
const serverSnapshot = state;
const listeners = new Set<() => void>();
let started = false;

function set(patch: Partial<AccountState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function applyDisplay(display: AccountState["display"]) {
  const root = document.documentElement;
  if (display.textSize !== "normal") root.dataset.textSize = display.textSize;
  else delete root.dataset.textSize;
  if (display.reduceMotion) root.dataset.motion = "reduce";
  else delete root.dataset.motion;
}

function readDisplay(): AccountState["display"] {
  try {
    const raw = JSON.parse(window.localStorage.getItem(DISPLAY_KEY) ?? "null") as { reduceMotion?: unknown } | null;
    return { textSize: parseTextSize(raw), reduceMotion: raw?.reduceMotion === true };
  } catch {
    return { textSize: "normal", reduceMotion: false };
  }
}

function setDisplayLocal(display: AccountState["display"]) {
  try {
    window.localStorage.setItem(DISPLAY_KEY, JSON.stringify(display));
  } catch {
    // Storage blocked: the choice still applies for this visit.
  }
  applyDisplay(display);
  set({ display });
}

/* ---------- Supabase rows ---------- */

export interface ProfileRow {
  id: string;
  visitor_profile: VisitorProfile;
  transport: TransportMode;
  interests: string[] | null;
  pace: TravelPace | null;
  travel_group: TravelGroup | null;
  accessibility: Partial<AccessibilityAnswers> | null;
  accessibility_consent_at: string | null;
}

const PROFILE_COLUMNS = "id, visitor_profile, transport, interests, pace, travel_group, accessibility, accessibility_consent_at";

/** Accessibility answers are read back only while consent is recorded. */
export function profileFromRow(row: ProfileRow): AccountProfile {
  const consent = row.accessibility_consent_at !== null;
  const a = row.accessibility ?? {};
  return {
    visitorProfile: row.visitor_profile,
    transport: row.transport,
    interests: row.interests ?? [],
    pace: row.pace,
    group: row.travel_group,
    accessibilityConsent: consent,
    accessibility: consent
      ? {
          needs: Array.isArray(a.needs) ? a.needs.filter((n): n is AccessNeed => (ACCESS_NEEDS as readonly string[]).includes(n)) : [],
          largerText: a.largerText === true,
          reduceMotion: a.reduceMotion === true,
        }
      : NO_ACCESSIBILITY,
  };
}

/** Put the account's answers to work on this device. Needs kept only here survive without consent. */
function applyProfile(profile: AccountProfile) {
  appActions.setContext({ profile: profile.visitorProfile, transport: profile.transport });
  const device = getAppState().preferences;
  appActions.setPreferences({
    interests: profile.interests,
    pace: profile.pace,
    group: profile.group,
    accessNeeds: profile.accessibilityConsent ? profile.accessibility.needs : device.accessNeeds,
  });
  if (profile.accessibilityConsent) {
    setDisplayLocal({
      textSize: textSizeFor(profile.accessibility.largerText, state.display.textSize),
      reduceMotion: profile.accessibility.reduceMotion,
    });
  }
}

function hasPreferences(p: VisitorPreferences): boolean {
  return p.interests.length > 0 || p.pace !== null || p.group !== null;
}

/* ---------- Errors in plain Spanish ---------- */

/** Supabase error codes we explain, and the message key for each (namespace "account"). */
const AUTH_MESSAGES = {
  invalid_credentials: "error.invalid_credentials",
  user_already_exists: "error.user_already_exists",
  email_exists: "error.user_already_exists",
  email_not_confirmed: "error.email_not_confirmed",
  weak_password: "error.weak_password",
  over_request_rate_limit: "error.over_request_rate_limit",
  over_email_send_rate_limit: "error.over_email_send_rate_limit",
  validation_failed: "error.validation_failed",
  signup_disabled: "error.signup_disabled",
} as const;

function isKnownAuthCode(code: string | undefined): code is keyof typeof AUTH_MESSAGES {
  return code !== undefined && Object.hasOwn(AUTH_MESSAGES, code);
}

export function authMessage(error: AuthError | null | undefined): string {
  const t = activeT("account");
  if (!error) return t("error.generic");
  return isKnownAuthCode(error.code) ? t(AUTH_MESSAGES[error.code]) : t("error.generic");
}

function dbMessage(error: PostgrestError): string {
  // Table missing: the migration in supabase/migrations has not been applied yet.
  if (error.code === "PGRST205" || error.code === "42P01") {
    return activeT("account")("error.noMigration");
  }
  return activeT("account")("error.savePrefs");
}

export type Result = { ok: true; message?: string } | { ok: false; message: string };

/* ---------- Session ---------- */

async function loadProfile(userId: string) {
  const db = supabase();
  if (!db) return;
  const { data, error } = await db
    .from("profiles")
    .select(PROFILE_COLUMNS)
    .eq("id", userId)
    .maybeSingle<ProfileRow>();
  if (error || state.userId !== userId) return;
  if (!data) {
    // New account: keep what the visitor chose before signing up (interests, pace, group).
    // Access needs stay on this device until the visitor consents on /cuenta.
    const { context, preferences } = getAppState();
    if (hasPreferences(preferences)) {
      await accountActions.saveProfile({
        visitorProfile: context.profile,
        transport: context.transport,
        interests: preferences.interests,
        pace: preferences.pace,
        group: preferences.group,
        accessibility: NO_ACCESSIBILITY,
        accessibilityConsent: false,
      });
    }
    return;
  }
  const profile = profileFromRow(data);
  set({ profile });
  applyProfile(profile);
}

function displayName(session: Session | null): string | null {
  const meta = session?.user.user_metadata as { full_name?: unknown; name?: unknown } | undefined;
  const name = typeof meta?.full_name === "string" ? meta.full_name : typeof meta?.name === "string" ? meta.name : null;
  return name?.trim() || null;
}

/** What the sign-up form asks besides email and password (kept in the auth user's metadata). */
export interface SignUpDetails {
  fullName: string;
  /** ISO 3166-1 alpha-2, or null when not given. */
  country: string | null;
  /** When the visitor accepted the privacy information. */
  privacyAcceptedAt: string;
}

function onSession(session: Session | null) {
  const userId = session?.user.id ?? null;
  const changed = userId !== state.userId;
  set({
    status: session ? "signed-in" : "signed-out",
    email: session?.user.email ?? null,
    name: displayName(session),
    userId,
    ...(changed ? { profile: null } : {}),
  });
  if (session && changed) void loadProfile(session.user.id);
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  const display = readDisplay();
  applyDisplay(display);
  state = { ...state, display };
  const db = supabase();
  if (!db) return;
  void enabledProviders().then((p) => set({ googleEnabled: p.google }));
  void db.auth.getSession().then(({ data }) => onSession(data.session));
  db.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") set({ recovering: true });
    // Supabase advises against awaiting other calls inside this callback.
    setTimeout(() => onSession(session), 0);
  });
}

function subscribe(listener: () => void) {
  start();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useAccount<T>(selector: (s: AccountState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => {
      start();
      return selector(state);
    },
    () => selector(serverSnapshot),
  );
}

/* ---------- Actions ---------- */

export const accountActions = {
  /** Start listening for the session (the shell calls this so display choices apply everywhere). */
  start,

  async signUp(email: string, password: string, details: SignUpDetails): Promise<Result> {
    const db = supabase();
    if (!db) return { ok: false, message: activeT("account")("error.unavailable") };
    const { data, error } = await db.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/cuenta`,
        data: { full_name: details.fullName, country: details.country, privacy_accepted_at: details.privacyAcceptedAt },
      },
    });
    if (error) return { ok: false, message: authMessage(error) };
    if (!data.session) {
      return { ok: true, message: activeT("account")("result.confirmEmail") };
    }
    return { ok: true };
  },

  async signIn(email: string, password: string): Promise<Result> {
    const db = supabase();
    if (!db) return { ok: false, message: activeT("account")("error.unavailable") };
    const { error } = await db.auth.signInWithPassword({ email, password });
    return error ? { ok: false, message: authMessage(error) } : { ok: true };
  },

  /**
   * Google sign-in (Supabase OAuth). Leaves the page for Google and comes back to /cuenta.
   * Needs the Google provider enabled in the Supabase project (see docs/ACCOUNTS.md).
   */
  async signInWithGoogle(): Promise<Result> {
    const db = supabase();
    if (!db) return { ok: false, message: activeT("account")("error.unavailable") };
    // Check first: with the provider off, Supabase would show visitors a raw error page.
    if (!(await enabledProviders()).google) return { ok: false, message: activeT("account")("error.googleOff") };
    const { data, error } = await db.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/cuenta`, skipBrowserRedirect: true },
    });
    if (error || !data.url) return { ok: false, message: authMessage(error) };
    window.location.assign(data.url);
    return { ok: true };
  },

  async sendPasswordReset(email: string): Promise<Result> {
    const db = supabase();
    if (!db) return { ok: false, message: activeT("account")("error.unavailable") };
    const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/cuenta` });
    if (error) return { ok: false, message: authMessage(error) };
    return { ok: true, message: activeT("account")("result.resetSent") };
  },

  async updatePassword(password: string): Promise<Result> {
    const db = supabase();
    if (!db) return { ok: false, message: activeT("account")("error.unavailable") };
    const { error } = await db.auth.updateUser({ password });
    if (error) return { ok: false, message: authMessage(error) };
    set({ recovering: false });
    return { ok: true, message: activeT("account")("result.passwordUpdated") };
  },

  async signOut(): Promise<void> {
    await supabase()?.auth.signOut();
  },

  /**
   * Save preferences to the account and apply them here. Without consent the accessibility answers
   * are not sent at all (and any stored ones are cleared); display choices still apply locally.
   */
  async saveProfile(profile: AccountProfile): Promise<Result> {
    const db = supabase();
    const userId = state.userId;
    if (!db || !userId) return { ok: false, message: activeT("account")("error.signInToSave") };
    const { data, error } = await db
      .from("profiles")
      .upsert({
        id: userId,
        visitor_profile: profile.visitorProfile,
        transport: profile.transport,
        interests: profile.interests,
        pace: profile.pace,
        travel_group: profile.group,
        accessibility: profile.accessibilityConsent ? profile.accessibility : {},
        accessibility_consent_at: profile.accessibilityConsent ? new Date().toISOString() : null,
      })
      .select(PROFILE_COLUMNS)
      .single<ProfileRow>();
    if (error) return { ok: false, message: dbMessage(error) };
    const saved = profileFromRow(data);
    set({ profile: saved });
    applyProfile(saved);
    return { ok: true, message: activeT("account")("result.prefsSaved") };
  },

  /** Remove everything the account stores about the visitor's preferences. */
  async deleteProfile(): Promise<Result> {
    const db = supabase();
    const userId = state.userId;
    if (!db || !userId) return { ok: false, message: activeT("account")("error.signInToDelete") };
    const { error } = await db.from("profiles").delete().eq("id", userId);
    if (error) return { ok: false, message: dbMessage(error) };
    set({ profile: null });
    return { ok: true, message: activeT("account")("result.deleted") };
  },

  /** Display choices on this device (guests included): the account screen and the menu's text size. */
  setDisplay(display: DisplayAnswers) {
    setDisplayLocal(display);
  },
};
