"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ImageAsset } from "@/core/domain/entities";
import styles from "./GameEmbed.module.css";

export interface GameEmbedProps {
  /** Page that runs the game. */
  readonly url: string;
  readonly poster: ImageAsset;
  readonly labels: {
    readonly frame: string;
    readonly start: string;
    readonly fullscreen: string;
    readonly newTab: string;
  };
  /** Other pages of the same build, shown beside the new-tab link. */
  readonly elsewhere?: readonly { readonly label: string; readonly url: string }[];
}

/** Screen locking is not in every DOM typing yet; this is the part used here. */
type LockableOrientation = ScreenOrientation & { lock?: (orientation: "landscape") => Promise<void> };

/**
 * A 16:9 game screen that shows a poster until the visitor starts it, so the page never downloads
 * the game on its own. Full screen also turns phones sideways where the browser allows it.
 */
export function GameEmbed({ url, poster, labels, elsewhere = [] }: GameEmbedProps) {
  const [started, setStarted] = useState(false);
  const screenRef = useRef<HTMLDivElement>(null);

  async function enterFullscreen() {
    const element = screenRef.current;
    if (!element?.requestFullscreen) return;
    try {
      await element.requestFullscreen();
      await (screen.orientation as LockableOrientation).lock?.("landscape");
    } catch {
      // Not allowed here (e.g. iOS Safari or desktop orientation): the frame stays as it is.
    }
  }

  return (
    <div className={styles.embed}>
      <div ref={screenRef} className={styles.screen}>
        {started ? (
          <iframe
            className={styles.frame}
            src={url}
            title={labels.frame}
            allow="autoplay; fullscreen; gamepad"
            allowFullScreen
          />
        ) : (
          <>
            <Image src={poster} alt={poster.alt} fill sizes="(max-width: 1100px) 92vw, 1040px" className={styles.poster} />
            {/* The whole poster starts the game, so clicks on the buttons drawn in it are not lost. */}
            <button type="button" className={styles.cover} onClick={() => setStarted(true)}>
              <span className={styles.start}>
                <span className={styles.play} aria-hidden="true">
                  ▶
                </span>
                {labels.start}
              </span>
            </button>
          </>
        )}
      </div>

      <div className={styles.controls}>
        {started && (
          <button type="button" className={styles.control} onClick={enterFullscreen}>
            {labels.fullscreen}
          </button>
        )}
        <a className={styles.control} href={url} target="_blank" rel="noopener noreferrer">
          {labels.newTab} ↗
        </a>
        {elsewhere.map((link) => (
          <a key={link.url} className={styles.control} href={link.url} target="_blank" rel="noopener noreferrer">
            {link.label} ↗
          </a>
        ))}
      </div>
    </div>
  );
}
