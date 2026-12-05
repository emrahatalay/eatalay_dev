import type { Mechanic, ProjectDevice } from "@/core/domain/entities";
import { Chip } from "@/presentation/components/atoms/Chip";
import { DeviceFrame, isWide } from "@/presentation/components/molecules/DeviceFrame";
import { cx } from "@/shared/lib/cx";
import styles from "./ProjectMechanics.module.css";

/** The signature mechanics, each with its screenshot and the class behind it. */
export interface ProjectMechanicsProps {
  readonly mechanics: readonly Mechanic[];
  readonly eyebrow: string;
  readonly device?: ProjectDevice;
  readonly url?: string;
}

export function ProjectMechanics({ mechanics, eyebrow, device = "phone", url }: ProjectMechanicsProps) {
  const wide = isWide(device);
  return (
    <section className={cx(styles.mechanics, wide && styles.wide)} aria-labelledby="mechanics-title">
      <h2 id="mechanics-title" className={styles.eyebrowWrap}>
        <Chip>{eyebrow}</Chip>
      </h2>

      <div className={styles.list}>
        {mechanics.map((m, i) => (
          <article key={m.codeName} className={styles.card} aria-labelledby={`mechanic-${i}`}>
            <div className={styles.text}>
              <p className={styles.tag}>
                <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
                {m.tag}
              </p>
              <h3 id={`mechanic-${i}`} className={styles.title}>
                {m.title}
              </h3>
              <p className={styles.body}>{m.text}</p>
              <ul className={styles.bullets}>
                {m.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <code className={styles.code}>{m.codeName}</code>
            </div>
            <div className={styles.visual}>
              <DeviceFrame
                device={device}
                url={url}
                image={m.screenshot.image}
                sizes={wide ? "(max-width: 640px) 90vw, 560px" : "(max-width: 640px) 60vw, 260px"}
                className={styles.phone}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
