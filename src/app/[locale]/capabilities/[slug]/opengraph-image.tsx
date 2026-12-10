import { loadCapabilitySlugs } from "@/core/di/container";
import { capabilityImage } from "../../_capabilities/og";

export const alt = "eatalay.dev capabilities";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await loadCapabilitySlugs("en")).map((slug) => ({ locale: "en", slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return capabilityImage("en", (await params).slug);
}
