import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        // Backward compatibility: published versions of the extension
        // (<= 0.4.1) open the dashboard at "/?extensionId=<id>". The
        // dashboard now lives at /dashboard, so forward those visits.
        // Query parameters (including extensionId) are passed through.
        source: "/",
        has: [{ type: "query", key: "extensionId" }],
        destination: "/dashboard",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
