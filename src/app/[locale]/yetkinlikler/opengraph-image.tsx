import { capabilitiesImage } from "../_capabilities/og";

export const alt = "eatalay.dev yetkinlikleri";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return [{ locale: "tr" }];
}

export default function Image() {
  return capabilitiesImage("tr");
}
