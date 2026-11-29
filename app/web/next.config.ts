import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/lib/i18n/request.ts");

const API_URL = process.env.API_URL ?? "http://127.0.0.1:5000";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    qualities: [70, 75, 85, 90, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/auth/:path*",
        destination: `${API_URL}/auth/:path*`,
      },
      {
        source: "/weatherforecast",
        destination: `${API_URL}/weatherforecast`,
      },
      {
        source: "/health",
        destination: `${API_URL}/health`,
      },
      {
        source: "/health/:path*",
        destination: `${API_URL}/health/:path*`,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
