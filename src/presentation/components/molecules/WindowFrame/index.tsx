import Image from "next/image";
import type { ImageAsset } from "@/core/domain/entities";
import { cx } from "@/shared/lib/cx";
import styles from "./WindowFrame.module.css";

export interface WindowFrameProps {
  readonly image: ImageAsset;
  /** `sizes` for next/image: how wide the window is drawn at each breakpoint. */
  readonly sizes: string;
  readonly priority?: boolean;
  readonly className?: string;
  /** Shown in an address bar; leave out for a desktop app window. */
  readonly url?: string;
}

/**
 * A desktop window (16:10) around an app or web screenshot. The title bar is
 * pure CSS; with a `url` it becomes a browser bar. The image is the only request.
 */
export function WindowFrame({ image, sizes, priority, className, url }: WindowFrameProps) {
  return (
    <div className={cx(styles.window, className)}>
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        {url && <span className={styles.address}>{url}</span>}
      </div>
      <div className={styles.screen}>
        <Image
          src={image}
          alt={image.alt}
          fill
          sizes={sizes}
          quality={80}
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
          placeholder={image.blurDataURL ? "blur" : "empty"}
          className={styles.image}
        />
      </div>
    </div>
  );
}
