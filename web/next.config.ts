import path from "node:path";
import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  // Pin the project root: a stray lockfile in a parent directory would otherwise be picked up.
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    // The assistant's page moved to /tu-guia («Tu guía»); old links and bookmarks keep working.
    // Next passes the query (?site=, ?q=) through to the destination.
    return [
      { source: "/asistente", destination: "/tu-guia", permanent: true },
      { source: "/:lang(ca|eu|gl|en|fr|pt|de|it)/asistente", destination: "/:lang/tu-guia", permanent: true },
    ];
  },
  async headers() {
    // The service worker must always be fetched fresh, or visitors keep an old version.
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
    ];
  },
  images: {
    // Place photos uploaded from the admin live in the content store's public bucket.
    remotePatterns: supabaseUrl ? [new URL(`${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/place-images/**`)] : [],
  },
};

export default nextConfig;
