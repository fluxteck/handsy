import type { NextConfig } from "next";
import path from "node:path";
import bundleAnalyzer from '@next/bundle-analyzer';

/**
 * `outputFileTracingRoot` is only needed when the `@commercekitsdk/*` packages
 * are symlinked from a sibling `ecommerce-sdk` checkout for local debugging:
 * without a wider root the bundler will not follow a symlink that escapes the
 * project directory.
 *
 * It must NOT be set on Vercel. There the project is checked out at
 * `/vercel/path0`, so `../..` resolves to `/`, and the build then computes
 * `.next`'s location relative to that root and re-joins it onto the project
 * directory — producing `/vercel/path0/vercel/path0/.next` and failing the
 * deploy with a missing `routes-manifest-deterministic.json`, *after* a
 * successful build.
 *
 * The same happens in the VPS Docker build (project at `/app`, so `../..` is
 * `/`). The packages come from npm, so it is opt-in: set SDK_SYMLINKS=1 only
 * while debugging against a symlinked SDK checkout.
 */
const workspaceRoot = path.resolve(__dirname, "../..");
const tracingRoot = process.env.SDK_SYMLINKS === "1" ? { outputFileTracingRoot: workspaceRoot } : {};

const nextConfig: NextConfig = {
  ...tracingRoot,
  // A self-contained server for the VPS Docker image (Dockerfile). Vercel
  // ignores it and keeps its own output.
  output: "standalone",
  // The trade programme page moved; permanent so search engines carry the old
  // URL's ranking across and existing links keep working.
  async redirects() {
    return [
      { source: "/interior-solutions", destination: "/partner-with-us", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      /* Supplier sites the catalogue links product photography from.
         These are not uploads — an operator pastes a URL from the supplier's
         own listing, and `next/image` refuses any host it was not told about.
         Until now that refusal was silent: `safeImageUrl` swapped the photo
         for local placeholder art, so twenty-seven products showed generic
         imagery and nothing anywhere said why. Keep in sync with
         `ALLOWED_HOSTS` in src/lib/images.ts. */
      {
        protocol: "https",
        hostname: "allindiadecor.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "handicraftstown.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "handscarpets.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ii1.pepperfry.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ikiru.in",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "irekahomes.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "unit01labs.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.homesake.in",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.dummyjson.com",
        port: "",
        pathname: "/**",
      },
      // The shop's own image storage on the VPS (server MEDIA_PUBLIC_URL).
      // Keep in sync with ALLOWED_HOSTS in src/lib/images.ts.
      {
        protocol: "https",
        hostname: "media.handsymarket.com",
        port: "",
        pathname: "/**",
      },
      // Supabase Storage, when the server serves media via
      // @commercekitsdk/media-supabase. Keep this list in sync with
      // ALLOWED_HOSTS in src/lib/images.ts.
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/**",
      },
    ],
  },
  experimental: {
    // missingSuspenseWithCSRBailout: false,
    optimizePackageImports: [
      "lucide-react",
      "@/lib/icon",
      "@/components/ui",
      "@/components/sections",
    ],
  },
  compiler: {
    /*
     * Strip console noise in production, but KEEP `console.error` and
     * `console.warn`. The template stripped all of it, which also removed the
     * `[handsy:sdk]` / `[handsy:catalog]` diagnostics — so a failed catalogue
     * read left no trace in production logs, exactly where it matters most
     * (Next replaces RSC errors with an opaque digest, and those log lines are
     * the only thing that identifies the failing URL and status).
     */
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
};


const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

export default withBundleAnalyzer(nextConfig);