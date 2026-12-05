import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  devIndicators: false, // the dev "N" badge sits on top of the header plate
  allowedDevOrigins: ["192.168.50.129", "192.168.50.*"],
  // /admin uploads .glb models through a Server Action (default limit 1 MB).
  experimental: { serverActions: { bodySizeLimit: "60mb" } },
  // Keep large static assets in public/ out of serverless function bundles (served directly by CDN/Edge).
  outputFileTracingExcludes: {
    "*": [
      "./public/models/**",
      "./public/images/**",
      "./public/frames/**",
      "./public/audio/**",
      "./public/character/**",
      "./public/draco/**",
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          // HTTPS only for 2 years once a browser has seen the site over HTTPS (ignored on plain http://localhost).
          ...(process.env.NODE_ENV === "production"
            ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
