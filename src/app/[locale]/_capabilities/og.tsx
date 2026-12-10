/* eslint-disable @next/next/no-img-element -- the OG renderer (Satori) draws plain <img>; next/image does not apply here. */
import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import sharp from "sharp";
import { loadCapabilitiesPage, loadCapabilityPage } from "@/core/di/container";
import type { Locale } from "@/core/domain/locale";

/* Share cards for the capability pages, in the same style as the project cards. */

export const OG_SIZE = { width: 1200, height: 630 };

const NIGHT = "#161514";
const ACCENT = "#f05a1a";

/** "#rrggbb" + alpha → rgba(); Satori does not support color-mix. */
function glow(hex: string, alpha: number): string {
  const n = Number.parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

/** Reads a bundled screenshot back from src/assets (WebP) as JPEG, which the OG renderer can draw. */
async function screenshot(projectSlug: string, src: string, width: number): Promise<string | null> {
  const name = basename(src).split(".")[0];
  try {
    const webp = await readFile(join(process.cwd(), "src/assets/images", projectSlug, `${name}.webp`));
    const jpeg = await sharp(webp).resize({ width }).jpeg({ quality: 82 }).toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null;
  }
}

async function font() {
  return readFile(join(process.cwd(), "src/assets/fonts/ArchivoBlack-Regular.ttf"));
}

interface CardProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly slogan: string;
  readonly footer: string;
  readonly hot: string;
  readonly soft: string;
  readonly night: string;
  readonly side: ReactNode;
}

function Card({ eyebrow, title, slogan, footer, hot, soft, night, side }: CardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        color: "#fff",
        fontFamily: "Archivo",
        backgroundColor: night,
        backgroundImage: `radial-gradient(700px 500px at 85% 40%, ${glow(hot, 0.4)}, transparent 70%)`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: 720 }}>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            fontSize: 24,
            padding: "6px 20px",
            borderRadius: 999,
            border: "2px solid rgba(255,255,255,.25)",
            color: "rgba(255,255,255,.85)",
          }}
        >
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 30, color: soft }}>{slogan}</div>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "rgba(255,255,255,.7)" }}>{footer}</div>
      </div>
      <div style={{ display: "flex", position: "relative", flex: 1 }}>{side}</div>
    </div>
  );
}

function Pills({ items }: { readonly items: readonly string[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 90, marginLeft: 10 }}>
      {items.map((item) => (
        <div
          key={item}
          style={{
            display: "flex",
            alignSelf: "flex-start",
            fontSize: 26,
            padding: "12px 22px",
            borderRadius: 18,
            background: "rgba(255,255,255,.08)",
            border: "2px solid rgba(255,255,255,.16)",
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}

/** One capability: title, slogan and the lead product's screen (or the four products, for AI-assisted development). */
export async function capabilityImage(locale: Locale, slug: string) {
  const page = await loadCapabilityPage(locale, slug);
  const fonts = [{ name: "Archivo", data: await font(), style: "normal" as const, weight: 900 as const }];
  if (!page) return new ImageResponse(<div style={{ display: "flex", width: "100%", height: "100%", background: NIGHT }} />, OG_SIZE);

  const { capability, proof } = page;
  const lead = proof[0]!.project;
  const wide = lead.device === "desktop" || lead.device === "browser";
  const shot =
    capability.hero.visual.kind === "project"
      ? await screenshot(lead.slug, lead.hero.phones[0].image.src, wide ? 1120 : 428)
      : null;

  const side =
    capability.hero.visual.kind === "log" ? (
      <Pills items={proof.map(({ project }) => project.name)} />
    ) : shot && wide ? (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          position: "absolute",
          top: 150,
          left: 0,
          width: 600,
          borderRadius: 16,
          overflow: "hidden",
          background: "#1b1925",
          border: "2px solid rgba(255,255,255,.18)",
          transform: "rotate(-3deg)",
        }}
      >
        <div style={{ display: "flex", gap: 8, padding: "10px 14px" }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <div key={c} style={{ display: "flex", width: 12, height: 12, borderRadius: 6, background: c }} />
          ))}
        </div>
        <img src={shot} width={600} height={375} style={{ objectFit: "cover", objectPosition: "left top" }} alt="" />
      </div>
    ) : shot ? (
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 60,
          left: 120,
          width: 230,
          height: 511,
          padding: 8,
          borderRadius: 36,
          background: "#16141f",
          border: "2px solid rgba(255,255,255,.18)",
          transform: "rotate(5deg)",
        }}
      >
        <img src={shot} width={214} height={495} style={{ borderRadius: 28, objectFit: "cover" }} alt="" />
      </div>
    ) : null;

  return new ImageResponse(
    (
      <Card
        eyebrow={capability.hero.eyebrow}
        title={capability.hero.title}
        slogan={capability.hero.slogan}
        footer={`eatalay.dev · ${page.page.hero.eyebrow}`}
        hot={lead.palette.hot}
        soft={lead.palette.soft}
        night={lead.palette.night}
        side={side}
      />
    ),
    { ...OG_SIZE, fonts },
  );
}

/** The listing: its title and the six capabilities. */
export async function capabilitiesImage(locale: Locale) {
  const page = await loadCapabilitiesPage(locale);
  const fonts = [{ name: "Archivo", data: await font(), style: "normal" as const, weight: 900 as const }];

  return new ImageResponse(
    (
      <Card
        eyebrow={page.page.hero.eyebrow}
        title={page.page.hero.title}
        slogan=""
        footer="eatalay.dev"
        hot={ACCENT}
        soft="#ffb08a"
        night={NIGHT}
        side={<Pills items={page.capabilities.map((c) => c.shortTitle)} />}
      />
    ),
    { ...OG_SIZE, fonts },
  );
}
