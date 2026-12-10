import type { Capability } from "../../../domain/entities";
import aiDev from "./ai-dev/tr";
import automation from "./automation/tr";
import desktop from "./desktop/tr";
import game from "./game/tr";
import mobile from "./mobile/tr";
import web from "./web/tr";

/** Listed in CAPABILITY_IDS order. */
export const capabilities: readonly Capability[] = [web, mobile, game, desktop, automation, aiDev];
export { default as capabilitiesPage } from "./page/tr";
