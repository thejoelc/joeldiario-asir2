import type { MetadataRoute } from "next";

// Bloquea a todos los rastreadores en todo el sitio
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
