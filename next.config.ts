import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
  // 서비스 종료(2026-12): 모든 주소를 홈페이지의 운영 종료 안내로 보낸다.
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://www.superbaseapp.com/work/badminton-calendar",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://badminton-calendar-api.superbaseapp.com/:path*",
      },
    ];
  },
};

export default nextConfig;
