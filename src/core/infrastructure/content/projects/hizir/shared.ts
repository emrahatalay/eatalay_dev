import type { ProjectPalette, ProjectSchema } from "../../../../domain/entities";
import enAdd from "@/assets/images/hizir/en-add.webp";
import enConfirm from "@/assets/images/hizir/en-confirm.webp";
import enLinks from "@/assets/images/hizir/en-links.webp";
import enMain from "@/assets/images/hizir/en-main.webp";
import enMainLight from "@/assets/images/hizir/en-main-light.webp";
import enProgress from "@/assets/images/hizir/en-progress.webp";
import enScheduler from "@/assets/images/hizir/en-scheduler.webp";
import enSettings from "@/assets/images/hizir/en-settings.webp";
import trAdd from "@/assets/images/hizir/tr-add.webp";
import trConfirm from "@/assets/images/hizir/tr-confirm.webp";
import trLinks from "@/assets/images/hizir/tr-links.webp";
import trMain from "@/assets/images/hizir/tr-main.webp";
import trMainLight from "@/assets/images/hizir/tr-main-light.webp";
import trProgress from "@/assets/images/hizir/tr-progress.webp";
import trScheduler from "@/assets/images/hizir/tr-scheduler.webp";
import trSettings from "@/assets/images/hizir/tr-settings.webp";

/** App screenshots (the app's browser preview with demo data, 1280×800 window, 16:10). */
export const SHOTS = {
  tr: {
    add: trAdd,
    confirm: trConfirm,
    links: trLinks,
    main: trMain,
    mainLight: trMainLight,
    progress: trProgress,
    scheduler: trScheduler,
    settings: trSettings,
  },
  en: {
    add: enAdd,
    confirm: enConfirm,
    links: enLinks,
    main: enMain,
    mainLight: enMainLight,
    progress: enProgress,
    scheduler: enScheduler,
    settings: enSettings,
  },
} as const;

export const SLUG = "hizir";

/** Portfolio listing facts, the same in every language. */
export const LISTING = { kind: "app", status: "live", publishedAt: "2026-12", device: "desktop" } as const;

export const REPOSITORY_URL = "https://github.com/emrahatalay/hizir";

/** The app's own indigo with its lightning-bolt icon; neutral dark grey around it. */
export const PALETTE: ProjectPalette = {
  hot: "#6366f1",
  warm: "#818cf8",
  gold: "#c7d2fe",
  cool: "#a5b4fc",
  deep: "#3730a3",
  magenta: "#4f46e5",
  soft: "#e0e7ff",
  night: "#131318",
  nightSoft: "#1f1f2b",
  done: "#22c55e",
  gradients: {
    text: "linear-gradient(90deg, #4f46e5, #818cf8)",
    button: "linear-gradient(90deg, #6366f1, #4338ca)",
  },
};

export const SCHEMA: ProjectSchema = {
  type: "SoftwareApplication",
  category: "UtilitiesApplication",
  platforms: ["Windows", "macOS", "Linux"],
  free: true,
  language: "Rust",
  runtime: "Tauri 2",
};

/** Real code from crates/core, unchanged: how many connections a download should use. */
export const ADAPTIVE_SOURCE = `/// Reports total speed on every tick; returns the current target connection count.
pub fn observe(&mut self, now: Instant, speed: u64) -> u16 {
    let Some(changed_at) = self.last_change else {
        self.last_change = Some(now);
        return self.target;
    };
    if now.saturating_duration_since(changed_at) < WINDOW || speed == 0 {
        return self.target;
    }
    self.last_change = Some(now);
    match self.baseline {
        None => self.grow(speed),
        Some(baseline) if speed as f64 >= baseline as f64 * MIN_GAIN => self.grow(speed),
        Some(_) => {}
    }
    self.target
}

/// 429/503 or refused connections: halve the target and keep it as this download's ceiling.
pub fn on_throttled(&mut self, now: Instant) {
    self.ceiling = (self.target / 2).max(1);
    self.target = self.ceiling;
    self.last_change = Some(now);
}`;

export const STACK = [
  "Rust 2024",
  "Tokio",
  "reqwest · rustls",
  "SQLite (WAL)",
  "Tauri 2",
  "Svelte 5",
  "TypeScript",
  "ts-rs",
  "Vite",
  "Vitest",
  "WebExtensions (MV3)",
  "yt-dlp · ffmpeg",
  "GitHub Actions",
] as const;
