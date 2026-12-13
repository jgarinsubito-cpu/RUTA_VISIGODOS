import { afterEach, describe, expect, it, vi } from "vitest";

async function load() {
  vi.resetModules();
  return import("./supabase-env");
}

describe("supabase-env", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("uses the publishable key when it is set", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_x");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "anon_y");
    expect((await load()).SUPABASE_PUBLIC_KEY).toBe("sb_publishable_x");
  });

  it("falls back to the anon key set by the Vercel Marketplace integration", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "anon_y");
    expect((await load()).SUPABASE_PUBLIC_KEY).toBe("anon_y");
  });

  it("is undefined when neither key is set", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    expect((await load()).SUPABASE_PUBLIC_KEY).toBeUndefined();
  });
});
