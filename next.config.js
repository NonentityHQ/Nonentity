/** @type {import('next').NextConfig} */
const security = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];
const cache30d = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];

const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  experimental: { optimizePackageImports: ["lucide-react", "framer-motion"] },
  async headers() {
    return [
      { source: "/:path*", headers: security },
      { source: "/projects/:file*", headers: cache30d },
      { source: "/team/:file*", headers: cache30d },
      { source: "/tech/:file*", headers: cache30d },
      { source: "/icon-192.png", headers: cache30d },
      { source: "/icon-512.png", headers: cache30d },
      { source: "/icon-maskable-512.png", headers: cache30d },
    ];
  },
};

module.exports = nextConfig;
