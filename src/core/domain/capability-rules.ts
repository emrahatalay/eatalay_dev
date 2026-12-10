import type { Capability } from "./entities";

/**
 * The capability a project page links to: the first capability that lists the
 * project as its lead proof. AI-assisted development proves every project, so
 * it never counts as a project's primary capability.
 */
export function primaryCapabilityFor(projectSlug: string, capabilities: readonly Capability[]): Capability | null {
  return capabilities.find((c) => c.id !== "ai-dev" && c.proof[0]?.projectSlug === projectSlug) ?? null;
}
