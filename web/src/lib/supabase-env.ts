/**
 * Public Supabase settings, read in one place for the browser and the server.
 *
 * The key is the project's public key: the publishable key (`sb_publishable_…`) or, when the
 * project was connected through the Vercel Marketplace integration, the anon key it sets as
 * NEXT_PUBLIC_SUPABASE_ANON_KEY. Both are safe in the browser; row-level security protects the data.
 * Never read a secret (`sb_secret_…` / service-role) key here.
 *
 * Each variable is read literally (process.env.NEXT_PUBLIC_…) so Next.js can inline it at build time.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || undefined;
export const SUPABASE_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || undefined;
