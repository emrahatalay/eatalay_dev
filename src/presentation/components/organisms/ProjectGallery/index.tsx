import { useTranslations } from "next-intl";
import type { ProjectDevice, Screenshot } from "@/core/domain/entities";
import { DisplayHeading } from "@/presentation/components/atoms/DisplayHeading";
import { DeviceFrame, isWide } from "@/presentation/components/molecules/DeviceFrame";
import { cx } from "@/shared/lib/cx";
import styles from "./ProjectGallery.module.css";

/** Horizontally scrolling strip of phone screenshots (CSS scroll snap, no JavaScript). */
export interface ProjectGalleryProps {
  readonly shots: readonly Screenshot[];
  readonly title: string;
  readonly hint: string;
  readonly device?: ProjectDevice;
  readonly url?: string;
}

export function ProjectGallery({ shots, title, hint, device = "phone", url }: ProjectGalleryProps) {
  const wide = isWide(device);
  const t = useTranslations("Project");

  return (
    <section className={cx(styles.gallery, wide && styles.wide)} id="screens" aria-labelledby="screens-title">
      <div className={styles.head}>
        <p className={styles.eyebrow}>{t("galleryEyebrow")}</p>
        <DisplayHeading id="screens-title" className={styles.title}>
          {title}
        </DisplayHeading>
        <p className={styles.hint}>{hint}</p>
      </div>

      {/* Focusable so keyboard users can scroll it with the arrow keys. */}
      <ul className={styles.strip} tabIndex={0} aria-label={t("galleryLabel")}>
        {shots.map((shot, i) => (
          <li key={shot.image.src} className={styles.item}>
            <figure className={styles.figure}>
              <DeviceFrame
                device={device}
                url={url}
                image={shot.image}
                sizes={wide ? "(max-width: 640px) 84vw, 520px" : "(max-width: 640px) 62vw, 270px"}
                className={styles.phone}
              />
              <figcaption className={styles.caption}>
                <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
                {shot.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
