import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { href, locales, pageKeys } from "@/lib/routes";

// Data da última alteração de conteúdo significativa. Atualizar à mão quando o texto/fotos mudam:
// o Google só confia no <lastmod> se for exato (não usar a data do build).
const CONTENT_UPDATED = "2026-12-11";

export default function sitemap(): MetadataRoute.Sitemap {
  return pageKeys.flatMap((p) => {
    const languages = {
      "pt-PT": site.url + href("pt", p),
      en: site.url + href("en", p),
      "x-default": site.url + href("pt", p),
    };
    // Cada idioma é um URL próprio no sitemap, com as alternativas recíprocas.
    return locales.map((l) => ({
      url: site.url + href(l, p),
      lastModified: CONTENT_UPDATED,
      alternates: { languages },
    }));
  });
}
