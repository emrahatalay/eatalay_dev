import type {
  CapabilitiesPageContent,
  Capability,
  PageContent,
  Profile,
  Project,
  Service,
} from "../../domain/entities";
import { LOCALES, type Locale } from "../../domain/locale";
import type {
  CapabilityRepository,
  PageContentRepository,
  ProfileRepository,
  ProjectRepository,
  ServiceRepository,
} from "../../domain/repositories";

/** Everything a capability page needs, including the shared site chrome. */
export interface CapabilityPage {
  readonly locale: Locale;
  readonly profile: Profile;
  readonly content: PageContent;
  readonly services: readonly Service[];
  readonly capabilities: readonly Capability[];
  readonly page: CapabilitiesPageContent;
  readonly capability: Capability;
  readonly proof: readonly { readonly project: Project; readonly note: string }[];
  /** The other capabilities, in listing order. */
  readonly others: readonly Capability[];
  /** This capability's slug in every locale, for hreflang and the language switcher. */
  readonly slugs: Readonly<Record<Locale, string>>;
}

/** Everything the capability listing needs. */
export interface CapabilitiesPage {
  readonly locale: Locale;
  readonly profile: Profile;
  readonly content: PageContent;
  readonly services: readonly Service[];
  readonly capabilities: readonly Capability[];
  readonly page: CapabilitiesPageContent;
  readonly projects: readonly Project[];
}

export interface GetCapabilityPageDeps {
  readonly profiles: ProfileRepository;
  readonly pages: PageContentRepository;
  readonly services: ServiceRepository;
  readonly projects: ProjectRepository;
  readonly capabilities: CapabilityRepository;
}

/** Compose the listing for a locale. */
export class GetCapabilitiesPage {
  constructor(private readonly deps: GetCapabilityPageDeps) {}

  async execute(locale: Locale): Promise<CapabilitiesPage> {
    const { profiles, pages, services, projects, capabilities } = this.deps;
    const [profile, content, serviceList, projectList, capabilityList, page] = await Promise.all([
      profiles.getProfile(locale),
      pages.getPageContent(locale),
      services.getServices(locale),
      projects.getProjects(locale),
      capabilities.getCapabilities(locale),
      capabilities.getCapabilitiesPage(locale),
    ]);
    return { locale, profile, content, services: serviceList, capabilities: capabilityList, page, projects: projectList };
  }
}

/** Compose one capability page. Returns null for a slug unknown in this locale. */
export class GetCapabilityPage {
  constructor(private readonly deps: GetCapabilityPageDeps) {}

  async execute(locale: Locale, slug: string): Promise<CapabilityPage | null> {
    const [listing, perLocale] = await Promise.all([
      new GetCapabilitiesPage(this.deps).execute(locale),
      Promise.all(LOCALES.map((l) => this.deps.capabilities.getCapabilities(l))),
    ]);

    const capability = listing.capabilities.find((c) => c.slug === slug);
    if (!capability) return null;

    const proof = capability.proof.flatMap(({ projectSlug, note }) => {
      const project = listing.projects.find((p) => p.slug === projectSlug);
      return project ? [{ project, note }] : [];
    });

    const slugs = Object.fromEntries(
      LOCALES.map((l, i) => [l, perLocale[i]!.find((c) => c.id === capability.id)?.slug ?? capability.slug]),
    ) as Record<Locale, string>;

    return {
      locale,
      profile: listing.profile,
      content: listing.content,
      services: listing.services,
      capabilities: listing.capabilities,
      page: listing.page,
      capability,
      proof,
      others: listing.capabilities.filter((c) => c.id !== capability.id),
      slugs,
    };
  }
}

/** Slugs of every capability in a locale, for static generation and the sitemap. */
export class ListCapabilitySlugs {
  constructor(private readonly capabilities: CapabilityRepository) {}

  async execute(locale: Locale): Promise<readonly string[]> {
    return (await this.capabilities.getCapabilities(locale)).map((c) => c.slug);
  }
}
