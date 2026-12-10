import type { Metadata } from "next";
import type { CapabilitiesPage, CapabilityPage } from "@/core/application/use-cases/get-capability-page";
import type { SiteMetadata } from "@/core/application/use-cases/get-site-metadata";
import type { Profile, Project } from "@/core/domain/entities";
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
  siteConfig,
} from "@/shared/config/site";

/** Maps the SEO read model to Next's Metadata object. Pure function. */
export function buildMetadata({ locale, seo, profile }: SiteMetadata): Metadata {
  const url = absoluteUrl(localePath(locale));

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: seo.title, template: `%s · ${profile.name}` },
    description: seo.description,
    keywords: [...seo.keywords],
    applicationName: siteConfig.name,
    authors: [{ name: profile.name, url: siteConfig.url }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    alternates: { canonical: url, languages: languageAlternates() },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: seo.title,
      description: seo.description,
      locale: siteConfig.ogLocale[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => siteConfig.ogLocale[l]),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

export interface ProjectMetadataInput {
  readonly locale: Locale;
  readonly project: Project;
  readonly profile: Profile;
}

/** Metadata for a project case study. The share image comes from the route's opengraph-image. */
/** Metadata category per product kind. */
const PROJECT_CATEGORY: Record<Project["kind"], string> = {
  game: "games",
  app: "lifestyle",
  web: "technology",
  automation: "technology",
};

export function buildProjectMetadata({ locale, project, profile }: ProjectMetadataInput): Metadata {
  const url = absoluteUrl(projectPath(locale, project.slug));
  const { seo } = project;

  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: seo.title },
    description: seo.description,
    keywords: [...seo.keywords],
    applicationName: siteConfig.name,
    authors: [{ name: profile.name, url: siteConfig.url }],
    creator: profile.name,
    publisher: profile.name,
    category: PROJECT_CATEGORY[project.kind],
    alternates: { canonical: url, languages: languageAlternates((l) => projectPath(l, project.slug)) },
    openGraph: {
      type: "article",
      url,
      siteName: siteConfig.name,
      title: seo.title,
      description: seo.description,
      locale: siteConfig.ogLocale[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => siteConfig.ogLocale[l]),
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

export interface PortfolioMetadataInput {
  readonly locale: Locale;
  readonly profile: Profile;
  readonly title: string;
  readonly description: string;
}

/** Metadata for the portfolio listing. The share image is inherited from the locale's opengraph-image. */
export function buildPortfolioMetadata({ locale, profile, title, description }: PortfolioMetadataInput): Metadata {
  const url = absoluteUrl(portfolioPath(locale));
  const fullTitle = `${title} · ${profile.name}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: fullTitle },
    description,
    applicationName: siteConfig.name,
    authors: [{ name: profile.name, url: siteConfig.url }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    alternates: { canonical: url, languages: languageAlternates(portfolioPath) },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      locale: siteConfig.ogLocale[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => siteConfig.ogLocale[l]),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

interface PageMetaInput {
  readonly locale: Locale;
  readonly profile: Profile;
  readonly url: string;
  readonly languages: Record<string, string>;
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
}

/** Shared metadata for the capability listing and its pages. The share image comes from the route's opengraph-image. */
function pageMetadata({ locale, profile, url, languages, title, description, keywords }: PageMetaInput): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: title },
    description,
    keywords: [...keywords],
    applicationName: siteConfig.name,
    authors: [{ name: profile.name, url: siteConfig.url }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title,
      description,
      locale: siteConfig.ogLocale[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => siteConfig.ogLocale[l]),
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

export function buildCapabilityMetadata({ locale, profile, capability, slugs }: CapabilityPage): Metadata {
  return pageMetadata({
    locale,
    profile,
    url: absoluteUrl(capabilityPath(locale, capability.slug)),
    languages: capabilityAlternates(slugs),
    ...capability.seo,
  });
}

export function buildCapabilitiesMetadata({ locale, profile, page }: CapabilitiesPage): Metadata {
  return pageMetadata({
    locale,
    profile,
    url: absoluteUrl(capabilitiesPath(locale)),
    languages: languageAlternates(capabilitiesPath),
    ...page.seo,
  });
}
