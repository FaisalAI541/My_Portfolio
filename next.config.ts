import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  experimental: { cpus: 3 },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: Object.entries({
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "X-Frame-Options": "SAMEORIGIN",
          "Content-Security-Policy":
            "base-uri 'self'; object-src 'self'; frame-ancestors 'self'; form-action 'self'",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
        }).map(([key, value]) => ({ key, value })),
      },
    ];
  },
};
export default config;
