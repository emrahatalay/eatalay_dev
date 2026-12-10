import type { Capability } from "../../../domain/entities";
import aiDev from "./ai-dev/en";
import automation from "./automation/en";
import desktop from "./desktop/en";
import game from "./game/en";
import mobile from "./mobile/en";
import web from "./web/en";

/** Listed in CAPABILITY_IDS order. */
export const capabilities: readonly Capability[] = [web, mobile, game, desktop, automation, aiDev];
export { default as capabilitiesPage } from "./page/en";
