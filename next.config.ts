import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // La página principal es el portafolio a lápiz (public/index.html)
  async rewrites() {
    return [
      { source: "/", destination: "/index.html" },
      { source: "/limpiador", destination: "/limpiador.html" },
      { source: "/herramientas", destination: "/herramientas.html" },
      { source: "/visor-xml", destination: "/visor-xml.html" },
      { source: "/concatenador", destination: "/concatenador.html" },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options",        value: "DENY" },
          { key: "X-Content-Type-Options",  value: "nosniff" },
          { key: "Referrer-Policy",         value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",      value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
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
};

export default nextConfig;
