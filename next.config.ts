import type { NextConfig } from "next";

const projectRoot = process.cwd();

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  outputFileTracingRoot: projectRoot,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  async redirects() {
    return [
      // Pre-Clerk magic-link pages. Old bookmarks and emails still land here.
      { source: "/login", destination: "/sign-in", permanent: true },
      { source: "/callback", destination: "/sign-in", permanent: false },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.mywillbuddy.com" }],
        destination: "https://mywillbuddy.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
