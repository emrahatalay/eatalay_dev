import type { FaqItem } from "./faq";
import type { ContactContent, SectionIntro, SeoContent } from "./page-content";
import type { Point } from "./project";

/** The six capability pages, in the order they are listed. */
export const CAPABILITY_IDS = ["web", "mobile", "game", "desktop", "automation", "ai-dev"] as const;

export type CapabilityId = (typeof CAPABILITY_IDS)[number];

/** What the hero shows: screens of the first proof project, or the agent delivery log. */
export type CapabilityHeroVisual = { readonly kind: "project" } | { readonly kind: "log" };

/** A shipped project that shows the capability, with what was done in it for this capability. */
export interface CapabilityProof {
  readonly projectSlug: string;
  readonly note: string;
}

/** One capability page: what is built in a discipline, proved with shipped projects. */
export interface Capability {
  readonly id: CapabilityId;
  /** URL slug in this locale. */
  readonly slug: string;
  /** Label for footer and link lists. */
  readonly shortTitle: string;
  readonly title: { readonly lead: string; readonly accent: string };
  readonly hero: {
    readonly eyebrow: string;
    readonly title: string;
    readonly slogan: string;
    readonly summary: string;
    readonly visual: CapabilityHeroVisual;
  };
  /** "Scope": what is delivered, 4-6 items. */
  readonly deliverables: readonly Point[];
  readonly proof: readonly CapabilityProof[];
  /** "Approach": how the work is done, 4-5 steps. */
  readonly approach: readonly Point[];
  readonly stack: readonly string[];
  readonly faqs: readonly FaqItem[];
  /** Text on the listing page card. */
  readonly card: { readonly text: string };
  readonly seo: SeoContent;
}

/** Copy shared by the capability listing and every capability page. */
export interface CapabilitiesPageContent {
  readonly hero: { readonly eyebrow: string; readonly title: string; readonly intro: string };
  readonly labels: {
    readonly deliverables: string;
    readonly proof: string;
    readonly approach: string;
    readonly stack: string;
    readonly faq: string;
    readonly others: string;
    readonly viewProject: string;
    readonly details: string;
    readonly all: string;
  };
  readonly faqIntro: SectionIntro;
  readonly contact: ContactContent;
  readonly seo: SeoContent;
}
