import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ventixfachadas.com";
  return ["", "/para-constructoras", "/galeria"].map((path) => ({
    url: `${base}${path}`,
  }));
}
