import type { ProjectPalette, ProjectSchema } from "../../../../domain/entities";
import enCalendar from "@/assets/images/izly-app/en-calendar.webp";
import enFlow from "@/assets/images/izly-app/en-flow.webp";
import enHome from "@/assets/images/izly-app/en-home.webp";
import enLanding from "@/assets/images/izly-app/en-landing.webp";
import enMessages from "@/assets/images/izly-app/en-messages.webp";
import enNew from "@/assets/images/izly-app/en-new.webp";
import enSchedule from "@/assets/images/izly-app/en-schedule.webp";
import trCalendar from "@/assets/images/izly-app/tr-calendar.webp";
import trFlow from "@/assets/images/izly-app/tr-flow.webp";
import trHome from "@/assets/images/izly-app/tr-home.webp";
import trLanding from "@/assets/images/izly-app/tr-landing.webp";
import trMessages from "@/assets/images/izly-app/tr-messages.webp";
import trNew from "@/assets/images/izly-app/tr-new.webp";
import trSchedule from "@/assets/images/izly-app/tr-schedule.webp";

/** Panel screenshots (local demo workspace with sample data, 1440×900 browser, 16:10). */
export const SHOTS = {
  tr: {
    calendar: trCalendar,
    flow: trFlow,
    home: trHome,
    landing: trLanding,
    messages: trMessages,
    newPost: trNew,
    schedule: trSchedule,
  },
  en: {
    calendar: enCalendar,
    flow: enFlow,
    home: enHome,
    landing: enLanding,
    messages: enMessages,
    newPost: enNew,
    schedule: enSchedule,
  },
} as const;

export const SLUG = "izly-app";

/** Portfolio listing facts, the same in every language. */
export const LISTING = {
  kind: "web",
  status: "live",
  publishedAt: "2026-12",
  device: "browser",
  displayUrl: "app.izly.com.tr",
} as const;

export const WEBSITE_URL = "https://app.izly.com.tr";

/** The product's own lime on near-black; everything else neutral grey. */
export const PALETTE: ProjectPalette = {
  hot: "#9ad83a",
  warm: "#b6f259",
  gold: "#dff7b8",
  cool: "#b6f259",
  deep: "#3f6b00",
  magenta: "#548600",
  soft: "#e6fbc6",
  night: "#0e0e0e",
  nightSoft: "#1a1c16",
  done: "#7cc22a",
  gradients: {
    text: "linear-gradient(90deg, #4a7a00, #78b51f)",
    button: "linear-gradient(90deg, #5f9a00, #3f6b00)",
  },
};

export const SCHEMA: ProjectSchema = {
  type: "WebApplication",
  category: "BusinessApplication",
  platforms: ["Web"],
  free: false,
};

/** Real code from the publishing module, shortened: the worker step that publishes posts that are due. */
export const PUBLISH_DUE_SOURCE = `async execute(batchSize = PUBLISH_BATCH_SIZE): Promise<number> {
  await this.failStale.execute();
  // FOR UPDATE SKIP LOCKED: two workers never claim the same post
  const due = await this.access.system.publishing.claimDuePosts(this.clock.now(), batchSize);
  let started = 0;
  for (const ref of due) {
    if (this.inFlight.has(ref.id)) continue;
    started++;
    // Video processing can take minutes: it carries on in the background.
    const run = this.publish
      .publishClaimed({ workspaceId: ref.workspaceId, postId: ref.id })
      .then((r) => this.logger.info(\`Post #\${ref.number}: \${r.status}\`))
      .catch((e: unknown) => this.logger.error(\`Post #\${ref.number} failed\`, e))
      .finally(() => this.inFlight.delete(ref.id));
    this.inFlight.set(ref.id, run);
  }
  return started;
}`;

export const STACK = [
  "TypeScript",
  "Bun",
  "Next.js 16",
  "React 19",
  "Tailwind 4",
  "PostgreSQL",
  "Drizzle",
  "Better Auth",
  "MCP",
  "Claude · ChatGPT · Gemini",
  "Instagram Graph API",
  "YouTube Data API",
  "Meta Marketing API",
  "Cloudflare R2",
  "ffmpeg",
] as const;
