import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
   * Static export — required for GitHub Pages.
   * Generates an `out/` directory that can be served from any static host.
   */
  output: "export",
  trailingSlash: true,

  /*
   * basePath is required when the site is served from a sub-path on GitHub Pages
   * (e.g. https://jawadahmad9938.github.io/Corps-Website/)
   */
  basePath: "/Corps-Website",
  assetPrefix: "/Corps-Website",

  /*
   * Expose the basePath to client components via an env var so image paths
   * can be prefixed correctly with unoptimized: true.
   */
  env: {
    NEXT_PUBLIC_BASE_PATH: "/Corps-Website",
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
