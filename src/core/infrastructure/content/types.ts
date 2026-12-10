import type {
  CapabilitiesPageContent,
  Capability,
  FaqItem,
  PageContent,
  Profile,
  Project,
  Service,
  Testimonial,
} from "../../domain/entities";

/** Shape of one locale's static content file. */
export interface LocaleDictionary {
  readonly profile: Profile;
  readonly page: PageContent;
  readonly services: readonly Service[];
  readonly faqs: readonly FaqItem[];
  readonly testimonials: readonly Testimonial[];
  readonly projects: readonly Project[];
  readonly capabilities: readonly Capability[];
  readonly capabilitiesPage: CapabilitiesPageContent;
}
