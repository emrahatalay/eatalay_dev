import { expect, test } from "bun:test";
import { capabilitiesPath, capabilityAlternates, capabilityPath } from "./site";

test("capabilitiesPath per locale", () => {
  expect(capabilitiesPath("tr")).toBe("/yetkinlikler");
  expect(capabilitiesPath("en")).toBe("/en/capabilities");
});

test("capabilityPath per locale", () => {
  expect(capabilityPath("tr", "web-gelistirme")).toBe("/yetkinlikler/web-gelistirme");
  expect(capabilityPath("en", "web-development")).toBe("/en/capabilities/web-development");
});

test("capabilityAlternates maps each locale to its own slug", () => {
  expect(capabilityAlternates({ tr: "mobil-uygulama-gelistirme", en: "mobile-app-development" })).toEqual({
    tr: "https://eatalay.dev/yetkinlikler/mobil-uygulama-gelistirme",
    en: "https://eatalay.dev/en/capabilities/mobile-app-development",
    "x-default": "https://eatalay.dev/yetkinlikler/mobil-uygulama-gelistirme",
  });
});
