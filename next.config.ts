import type { NextConfig } from "next";

/*
 * In local dev (npm run dev) we don't want a basePath — the site is served
 * from localhost:3000/ directly. On GitHub Pages it must be /Corps-Website.
 * Set NEXT_PUBLIC_BASE_PATH="" in your .env.local to override locally.
 */
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/Corps-Website" : "";

const nextConfig: NextConfig = {
  /*
   * Static export — required for GitHub Pages.
   * Generates an `out/` directory that can be served from any static host.
   */
  output: "export",
  trailingSlash: true,

  /*
   * basePath is only applied in production builds so local dev works at
   * http://localhost:3000/ without a 404.
   */
  basePath,
  assetPrefix: basePath,

  /*
   * Expose the basePath to client components via an env var so image paths
   * can be prefixed correctly with unoptimized: true.
   */
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },

  /*
   * Disable Next.js image optimisation server (not available on static hosts).
   * Images are served as-is from the `public/` directory.
   */
  images: {
    unoptimized: true,
  },

  /*
   * cacheComponents and partialPrefetching are not compatible with
   * output: 'export' — disabled for static export compatibility.
   */
  // cacheComponents: true,
  // partialPrefetching: true,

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
