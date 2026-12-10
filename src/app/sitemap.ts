import type { MetadataRoute } from "next";
import { loadCapabilities, loadProjectSlugs } from "@/core/di/container";
import { LOCALES, type Locale } from "@/core/domain/locale";
import {
  absoluteUrl,
  capabilitiesPath,
  capabilityAlternates,
  capabilityPath,
  languageAlternates,
  localePath,
  portfolioPath,
  projectPath,
} from "@/shared/config/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const home: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: absoluteUrl(localePath(locale)),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages: languageAlternates() },
  }));

  const portfolio: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: absoluteUrl(portfolioPath(locale)),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: { languages: languageAlternates(portfolioPath) },
  }));

  const slugs = await loadProjectSlugs(LOCALES[0]);
  const projects: MetadataRoute.Sitemap = slugs.flatMap((slug) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(projectPath(locale, slug)),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: languageAlternates((l) => projectPath(l, slug)) },
    })),
  );

  const listing: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: absoluteUrl(capabilitiesPath(locale)),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: { languages: languageAlternates(capabilitiesPath) },
  }));

  const perLocale = await Promise.all(LOCALES.map((locale) => loadCapabilities(locale)));
  const capabilities: MetadataRoute.Sitemap = perLocale[0]!.flatMap((capability) => {
    const slugs = Object.fromEntries(
      LOCALES.map((l, i) => [l, perLocale[i]!.find((c) => c.id === capability.id)!.slug]),
    ) as Record<Locale, string>;
    return LOCALES.map((locale) => ({
      url: absoluteUrl(capabilityPath(locale, slugs[locale])),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85,
      alternates: { languages: capabilityAlternates(slugs) },
    }));
  });

  return [...home, ...listing, ...capabilities, ...portfolio, ...projects];
}
