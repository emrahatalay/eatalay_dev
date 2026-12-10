import { describe, expect, test } from "bun:test";
import { CAPABILITY_IDS, type CapabilityId } from "../../domain/entities/capability";
import { LOCALES, type Locale } from "../../domain/locale";
import en from "./en";
import tr from "./tr";
import type { LocaleDictionary } from "./types";

const DICTIONARIES: Record<Locale, LocaleDictionary> = { tr, en };

/** Fixed by the design: every page keeps these addresses once indexed. */
const SLUGS: Record<Locale, Record<CapabilityId, string>> = {
  tr: {
    web: "web-gelistirme",
    mobile: "mobil-uygulama-gelistirme",
    game: "mobil-oyun-gelistirme",
    desktop: "masaustu-yazilim-gelistirme",
    automation: "yapay-zeka-otomasyonu",
    "ai-dev": "yapay-zeka-ile-yazilim-gelistirme",
  },
  en: {
    web: "web-development",
    mobile: "mobile-app-development",
    game: "mobile-game-development",
    desktop: "desktop-app-development",
    automation: "ai-automation",
    "ai-dev": "ai-assisted-development",
  },
};

const PROOF: Record<CapabilityId, readonly string[]> = {
  web: ["izly-app"],
  mobile: ["hatim-app"],
  game: ["out-of-office"],
  desktop: ["hizir"],
  automation: ["izly-app"],
  "ai-dev": ["izly-app", "hizir", "out-of-office", "hatim-app"],
};

const BANNED = /yaptır|uygun fiyat|hemen teklif|neler yapıyorum/i;

for (const locale of LOCALES) {
  const dict = DICTIONARIES[locale];
  const capabilities = dict.capabilities;

  describe(`capabilities (${locale})`, () => {
    test("lists the six capabilities in order", () => {
      expect(capabilities.map((c) => c.id)).toEqual([...CAPABILITY_IDS]);
    });

    test("uses the fixed slugs", () => {
      for (const c of capabilities) expect(c.slug).toBe(SLUGS[locale][c.id]);
    });

    test("proves each capability with the agreed projects, all of which exist", () => {
      const known = new Set(dict.projects.map((p) => p.slug));
      for (const c of capabilities) {
        expect(c.proof.map((p) => p.projectSlug)).toEqual([...PROOF[c.id]]);
        for (const p of c.proof) {
          expect(known.has(p.projectSlug)).toBe(true);
          expect(p.note.length).toBeGreaterThan(40);
        }
      }
    });

    test("keeps list sizes within the design", () => {
      for (const c of capabilities) {
        expect(c.deliverables.length).toBeGreaterThanOrEqual(4);
        expect(c.deliverables.length).toBeLessThanOrEqual(6);
        expect(c.approach.length).toBeGreaterThanOrEqual(4);
        expect(c.approach.length).toBeLessThanOrEqual(5);
        expect(c.faqs.length).toBeGreaterThanOrEqual(4);
        expect(c.faqs.length).toBeLessThanOrEqual(6);
        expect(new Set(c.faqs.map((f) => f.id)).size).toBe(c.faqs.length);
        expect(c.stack.length).toBeGreaterThan(0);
      }
    });

    test("fits titles and descriptions to search result lengths", () => {
      for (const seo of [...capabilities.map((c) => c.seo), dict.capabilitiesPage.seo]) {
        expect(seo.title.length).toBeLessThanOrEqual(65);
        expect(seo.description.length).toBeGreaterThanOrEqual(120);
        expect(seo.description.length).toBeLessThanOrEqual(160);
      }
    });

    test("shows the delivery log only on the AI-assisted development page", () => {
      for (const c of capabilities) expect(c.hero.visual.kind).toBe(c.id === "ai-dev" ? "log" : "project");
    });

    test("avoids agency and casual wording", () => {
      expect(JSON.stringify(capabilities)).not.toMatch(BANNED);
      expect(JSON.stringify(dict.capabilitiesPage)).not.toMatch(BANNED);
    });

    test("never repeats a scope or approach paragraph across pages", () => {
      const texts = capabilities.flatMap((c) => [...c.deliverables, ...c.approach].map((p) => p.text));
      expect(new Set(texts).size).toBe(texts.length);
    });

    test("links every home-page service to a capability", () => {
      for (const s of dict.services) expect(s.capabilityId).toBeDefined();
    });
  });
}

describe("capabilities (en)", () => {
  /** Product names keep their own spelling in English. */
  const NAMES = ["Hızır"];

  test("is written in English, not left as the Turkish skeleton", () => {
    let text = JSON.stringify([en.capabilities, en.capabilitiesPage]);
    for (const name of NAMES) text = text.replaceAll(name, "");
    expect(text).not.toMatch(/[çğışöüÇĞİŞÖÜâî]/);
  });
});
