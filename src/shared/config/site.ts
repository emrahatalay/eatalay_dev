import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/core/domain/locale";

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://eatalay.dev";

/** An unset or blank environment variable counts as missing. */
function env(value: string | undefined): string | undefined {
  return value?.trim() || undefined;
}

export const siteConfig = {
  url: rawUrl.replace(/\/$/, ""),
  name: "eatalay.dev",
  /** Page backgrounds per theme (globals.css --page). */
  themeColor: { light: "#ECEBE8", dark: "#0E0E0F" },
  /** Brand colours (globals.css): the accent and the dark header/hero surface. */
  brand: { accent: "#F05A1A", night: "#0E0E0F" },
  ogLocale: { tr: "tr_TR", en: "en_US" } satisfies Record<Locale, string>,
  /** Cloudflare Web Analytics site token (public, ends up in the page). Counted only in production builds. */
  analyticsToken: process.env.NODE_ENV === "production" ? env(process.env.NEXT_PUBLIC_CF_BEACON_TOKEN) : undefined,
  /** Ownership meta tags for search consoles; each is optional. */
  verification: {
    google: env(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
    bing: env(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION),
    yandex: env(process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION),
  },
} as const;

/** Public path of a locale's home page ("as-needed" prefix: default locale has none). */
export function localePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
}

export function absoluteUrl(path = "/"): string {
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}

/** Public path of a project page, e.g. "/projects/out-of-office" or "/en/projects/out-of-office". */
export function projectPath(locale: Locale, slug: string): string {
  const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  return `${prefix}/projects/${slug}`;
}

/** Public path of the portfolio listing, e.g. "/portfolio" or "/en/portfolio". */
export function portfolioPath(locale: Locale): string {
  const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  return `${prefix}/portfolio`;
}

/** Link to a section of the home page, e.g. "/#services" or "/en#services". */
export function homeSection(locale: Locale, id: string): string {
  return `${localePath(locale)}#${id}`;
}

/** hreflang map used by metadata and the sitemap. Defaults to the home page. */
export function languageAlternates(pathFor: (locale: Locale) => string = localePath): Record<string, string> {
  const entries = LOCALES.map((l) => [l, absoluteUrl(pathFor(l))] as const);
  return { ...Object.fromEntries(entries), "x-default": absoluteUrl(pathFor(DEFAULT_LOCALE)) };
}

/** Folder of the capability pages per locale. */
const CAPABILITIES_SEGMENT: Record<Locale, string> = { tr: "yetkinlikler", en: "capabilities" };

/** Public path of the capability listing, e.g. "/yetkinlikler" or "/en/capabilities". */
export function capabilitiesPath(locale: Locale): string {
  const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  return `${prefix}/${CAPABILITIES_SEGMENT[locale]}`;
}

/** Public path of a capability page; the slug is the one in that locale. */
export function capabilityPath(locale: Locale, slug: string): string {
  return `${capabilitiesPath(locale)}/${slug}`;
}

/** hreflang map for a capability page, whose slug differs per locale. */
export function capabilityAlternates(slugs: Readonly<Record<Locale, string>>): Record<string, string> {
  return languageAlternates((l) => capabilityPath(l, slugs[l]));
}
