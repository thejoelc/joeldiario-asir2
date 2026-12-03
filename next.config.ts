import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // CSS en el <head>: elimina la petición que bloquea el renderizado
  experimental: {
    inlineCss: true,
  },
  // Cabecera anti-indexación en todas las respuestas
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, noimageindex" }],
      },
    ];
  },
};

export default nextConfig;
