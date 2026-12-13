import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
   * Static export — required for GitHub Pages.
   * Generates an `out/` directory that can be served from any static host.
   */
  output: "export",
  trailingSlash: true,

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
