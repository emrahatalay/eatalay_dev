import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { loadCapabilitiesPage, loadCapabilityPage, loadCapabilitySlugs } from "@/core/di/container";
import type { Locale } from "@/core/domain/locale";
import { CapabilitiesTemplate } from "@/presentation/components/templates/CapabilitiesTemplate";
import { CapabilityTemplate } from "@/presentation/components/templates/CapabilityTemplate";
import { buildCapabilitiesMetadata, buildCapabilityMetadata } from "@/presentation/seo/metadata";
import {
  buildCapabilitiesStructuredData,
  buildCapabilityStructuredData,
  serializeJsonLd,
} from "@/presentation/seo/structured-data";

/*
 * The capability pages live under a localized segment ("yetkinlikler" in Turkish,
 * "capabilities" in English). Each locale has its own route folder; both build
 * their exports here, so the folders only differ by the locale they pass in.
 */

interface ListingProps {
  readonly params: Promise<{ locale: string }>;
}

interface DetailProps {
  readonly params: Promise<{ locale: string; slug: string }>;
}

function JsonLd({ data }: { readonly data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/** The listing route for one locale; any other locale is a 404. */
export function capabilitiesRoute(locale: Locale) {
  async function resolve(params: ListingProps["params"]) {
    const { locale: requested } = await params;
    return requested === locale ? loadCapabilitiesPage(locale) : null;
  }

  return {
    async generateStaticParams() {
      return [{ locale }];
    },

    async generateMetadata({ params }: ListingProps): Promise<Metadata> {
      const page = await resolve(params);
      return page ? buildCapabilitiesMetadata(page) : {};
    },

    async Page({ params }: ListingProps) {
      const page = await resolve(params);
      if (!page) notFound();
      setRequestLocale(locale);
      return (
        <>
          <JsonLd data={buildCapabilitiesStructuredData(page)} />
          <CapabilitiesTemplate page={page} />
        </>
      );
    },
  };
}

/** The capability page route for one locale; unknown slugs and other locales are a 404. */
export function capabilityRoute(locale: Locale) {
  async function resolve(params: DetailProps["params"]) {
    const { locale: requested, slug } = await params;
    return requested === locale ? loadCapabilityPage(locale, slug) : null;
  }

  return {
    async generateStaticParams() {
      return (await loadCapabilitySlugs(locale)).map((slug) => ({ locale, slug }));
    },

    async generateMetadata({ params }: DetailProps): Promise<Metadata> {
      const page = await resolve(params);
      return page ? buildCapabilityMetadata(page) : {};
    },

    async Page({ params }: DetailProps) {
      const page = await resolve(params);
      if (!page) notFound();
      setRequestLocale(locale);
      return (
        <>
          <JsonLd data={buildCapabilityStructuredData(page)} />
          <CapabilityTemplate page={page} />
        </>
      );
    },
  };
}
