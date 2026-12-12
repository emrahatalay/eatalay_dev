import type { ImageAsset, ProjectDevice } from "@/core/domain/entities";
import { PhoneFrame } from "@/presentation/components/molecules/PhoneFrame";
import { WindowFrame } from "@/presentation/components/molecules/WindowFrame";

export interface DeviceFrameProps {
  readonly device: ProjectDevice;
  readonly image: ImageAsset;
  readonly sizes: string;
  readonly priority?: boolean;
  readonly className?: string;
  /** Address shown in the browser bar when `device` is "browser". */
  readonly url?: string;
}

/** Draws a screenshot in the frame of the device it was taken on: a phone (upright or sideways), an app window or a browser. */
export function DeviceFrame({ device, url, ...frame }: DeviceFrameProps) {
  if (device === "phone") return <PhoneFrame {...frame} />;
  if (device === "landscape") return <PhoneFrame {...frame} orientation="landscape" />;
  return <WindowFrame {...frame} url={device === "browser" ? url : undefined} />;
}

/** True when the device draws wide (an app window or a sideways phone) rather than tall; sections switch layout on it. */
export function isWide(device: ProjectDevice): boolean {
  return device !== "phone";
}
