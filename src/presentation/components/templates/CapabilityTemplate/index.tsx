import { useTranslations } from "next-intl";
import type { CapabilityPage } from "@/core/application/use-cases/get-capability-page";
import type { Capability, ProjectKind, ProjectStatus } from "@/core/domain/entities";
import type { Locale } from "@/core/domain/locale";
import type { NavItem } from "@/presentation/components/molecules/NavLinks";
import { CapabilityApproach } from "@/presentation/components/organisms/CapabilityApproach";
import { CapabilityDeliverables } from "@/presentation/components/organisms/CapabilityDeliverables";
import type { CapabilityGridItem } from "@/presentation/components/organisms/CapabilityGrid";
import { CapabilityHero } from "@/presentation/components/organisms/CapabilityHero";
import { CapabilityLinks } from "@/presentation/components/organisms/CapabilityLinks";
import { CapabilityProof } from "@/presentation/components/organisms/CapabilityProof";
import { Contact } from "@/presentation/components/organisms/Contact";
import { Faq } from "@/presentation/components/organisms/Faq";
import { SiteFooter } from "@/presentation/components/organisms/SiteFooter";
import { SiteHeader } from "@/presentation/components/organisms/SiteHeader";
import { paletteStyle } from "@/presentation/theme/project-palette";
import { toProjectCard } from "@/presentation/view-models/project-card";
import { capabilitiesPath, capabilityPath, homeSection, localePath, portfolioPath, projectPath } from "@/shared/config/site";
import { toCapabilityLinks } from "@/presentation/view-models/capability-links";
import { PageShell } from "../PageShell";

/** Card data for linking to capability pages. */
export function toCapabilityGridItems(capabilities: readonly Capability[], locale: Locale): CapabilityGridItem[] {
  return capabilities.map((c) => ({
    id: c.id,
    href: capabilityPath(locale, c.slug),
    lead: c.title.lead,
    accent: c.title.accent,
    text: c.card.text,
  }));
}

/** Lays out one capability page from the read model. No data fetching here. */
export function CapabilityTemplate({ page }: { readonly page: CapabilityPage }) {
  const t = useTranslations();
  const tp = useTranslations("Portfolio");
  const { profile, content, capabilities, capability, proof, others, slugs, locale, page: shared } = page;
  const { labels } = shared;
  const home = localePath(locale);
  const lead = proof[0]!.project;

  const navItems: NavItem[] = [
    { href: "#top", label: capability.shortTitle },
    { href: "#scope", label: labels.deliverables },
    { href: "#proof", label: labels.proof },
    { href: "#faq", label: t("Nav.faq") },
    { href: capabilitiesPath(locale), label: t("Nav.capabilities") },
  ];
  const cta: NavItem = { href: "#contact", label: t("Nav.cta") };
  const footerLinks: NavItem[] = [
    { href: home, label: t("Nav.home") },
    { href: homeSection(locale, "about"), label: t("Nav.about") },
    { href: capabilitiesPath(locale), label: t("Nav.capabilities") },
    { href: portfolioPath(locale), label: t("Nav.portfolio") },
    { href: homeSection(locale, "faq"), label: t("Nav.faq") },
  ];
  const cardLabels = {
    kind: (kind: ProjectKind) => tp(`kind.${kind}`),
    status: (status: ProjectStatus) => tp(`status.${status}`),
  };

  return (
    <PageShell skipLabel={t("Nav.skip")} style={paletteStyle(lead.palette)}>
      <CapabilityHero
        capability={capability}
        project={lead}
        projectHref={projectPath(locale, lead.slug)}
        projectLabel={labels.viewProject}
        contactLabel={shared.contact.ctaLabel}
        log={content.about.log}
        avatar={profile.avatar}
        header={
          <SiteHeader
            brand={profile.brand}
            locale={locale}
            items={navItems}
            cta={cta}
            logoHref={home}
            localeHref={(l) => capabilityPath(l, slugs[l])}
          />
        }
      />
      <main id="main" tabIndex={-1}>
        <CapabilityDeliverables title={labels.deliverables} items={capability.deliverables} />
        <CapabilityProof
          title={labels.proof}
          entries={proof.map(({ project, note }) => ({ card: toProjectCard(project, locale, cardLabels), note }))}
        />
        <CapabilityApproach
          title={labels.approach}
          stackTitle={labels.stack}
          items={capability.approach}
          stack={capability.stack}
        />
        <Faq intro={shared.faqIntro} items={capability.faqs} />
        <CapabilityLinks
          title={labels.others}
          items={toCapabilityGridItems(others, locale)}
          detailsLabel={labels.details}
          allHref={capabilitiesPath(locale)}
          allLabel={labels.all}
        />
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
