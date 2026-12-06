import type { NextConfig } from "next";

/**
 * GitHub Pages build.
 *
 * Pages cannot run a Node server, so the site is emitted as a static export and
 * the workflow in .github/workflows/pages.yml publishes the `out/` directory.
 *
 * `basePath` is empty for a custom domain served from the domain root, and
 * `/<repo>` for a bare project repository. `actions/configure-pages` reports
 * the correct value for either case, and the workflow passes it in.
 */
const isPagesBuild = process.env.PAGES_BUILD === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isPagesBuild
    ? {
        output: "export" as const,
        // No image optimisation server on a static host.
        images: { unoptimized: true },
        // Directory-style URLs, so every route resolves from static files.
        trailingSlash: true,
        basePath,
        // Export mode rejects these two: Next asserts
        // "PPR cannot be enabled in export mode".
        partialPrefetching: false,
        cacheComponents: false,
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;