import type { Capability } from "@/core/domain/entities";
import type { Locale } from "@/core/domain/locale";
import type { NavItem } from "@/presentation/components/molecules/NavLinks";
import { capabilityPath } from "@/shared/config/site";

/** One link per capability page, labelled with its short title (footer, menus). */
export function toCapabilityLinks(capabilities: readonly Capability[], locale: Locale): NavItem[] {
  return capabilities.map((c) => ({ href: capabilityPath(locale, c.slug), label: c.shortTitle }));
}
