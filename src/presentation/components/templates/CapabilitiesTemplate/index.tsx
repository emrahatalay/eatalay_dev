import { useTranslations } from "next-intl";
import type { CapabilitiesPage } from "@/core/application/use-cases/get-capability-page";
import type { NavItem } from "@/presentation/components/molecules/NavLinks";
import { CapabilityGrid } from "@/presentation/components/organisms/CapabilityGrid";
import { Contact } from "@/presentation/components/organisms/Contact";
import { PortfolioHero } from "@/presentation/components/organisms/PortfolioHero";
import { SiteFooter } from "@/presentation/components/organisms/SiteFooter";
import { SiteHeader } from "@/presentation/components/organisms/SiteHeader";
import { capabilitiesPath, homeSection, localePath, portfolioPath } from "@/shared/config/site";
import { toCapabilityGridItems } from "../CapabilityTemplate";
import { toCapabilityLinks } from "@/presentation/view-models/capability-links";
import { PageShell } from "../PageShell";
import styles from "./CapabilitiesTemplate.module.css";

/** Lays out the capability listing from the read model. No data fetching here. */
export function CapabilitiesTemplate({ page }: { readonly page: CapabilitiesPage }) {
  const t = useTranslations();
  const { profile, content, capabilities, projects, locale, page: shared } = page;
  const home = localePath(locale);

  const navItems: NavItem[] = [
    { href: "#top", label: t("Nav.capabilities") },
    { href: home, label: t("Nav.home") },
    { href: portfolioPath(locale), label: t("Nav.portfolio") },
    { href: homeSection(locale, "faq"), label: t("Nav.faq") },
  ];
  const cta: NavItem = { href: "#contact", label: t("Nav.cta") };
  const footerLinks: NavItem[] = [
    { href: home, label: t("Nav.home") },
    { href: homeSection(locale, "about"), label: t("Nav.about") },
    { href: capabilitiesPath(locale), label: t("Nav.capabilities") },
    { href: portfolioPath(locale), label: t("Nav.portfolio") },
    { href: homeSection(locale, "faq"), label: t("Nav.faq") },
  ];

  return (
    <PageShell skipLabel={t("Nav.skip")}>
      <PortfolioHero
        eyebrow={shared.hero.eyebrow}
        title={shared.hero.title}
        intro={shared.hero.intro}
        total={capabilities.length}
        countLabel={t("Capabilities.count", { areas: capabilities.length, products: projects.length })}
        header={
          <SiteHeader
            brand={profile.brand}
            locale={locale}
            items={navItems}
            cta={cta}
            logoHref={home}
            localeHref={capabilitiesPath}
          />
        }
      />
      <main id="main" tabIndex={-1}>
        <div className={styles.grid}>
          <CapabilityGrid items={toCapabilityGridItems(capabilities, locale)} detailsLabel={shared.labels.details} />
        </div>
        <Contact content={shared.contact} profile={profile} />
      </main>
      <SiteFooter
        profile={profile}
        blurb={content.footerBlurb}
        links={footerLinks}
        capabilities={toCapabilityLinks(capabilities, locale)}
        capabilitiesHref={capabilitiesPath(locale)}
        logoHref={home}
      />
    </PageShell>
  );
}
