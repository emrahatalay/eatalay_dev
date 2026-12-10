import { capabilitiesImage } from "../_capabilities/og";

export const alt = "eatalay.dev capabilities";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return [{ locale: "en" }];
}

export default function Image() {
  return capabilitiesImage("en");
}
