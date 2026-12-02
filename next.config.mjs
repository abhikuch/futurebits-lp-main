import { MARKDOWN_ACCEPT } from "./src/lib/accept-negotiation.js";
import { buildContentSecurityPolicy } from "./src/lib/csp.js";

const isDev = process.env.NODE_ENV !== "production";

/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Content-Security-Policy", value: buildContentSecurityPolicy({ dev: isDev }) },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "67uizwknbuzxqhet.public.blob.vercel-storage.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/market", destination: "/markets", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/index.md", destination: "/api/markdown" },
        { source: "/:path([^.]*)\\.md", destination: "/api/markdown/:path" },
        {
          // Accept: text/markdown, unless text/html is listed first or markdown has q=0.
          source: "/:path((?!_next/|api/)[^.]*)",
          has: [{ type: "header", key: "accept", value: MARKDOWN_ACCEPT }],
          destination: "/api/markdown/:path",
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
