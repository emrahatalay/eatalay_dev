import type { Point } from "@/core/domain/entities";
import styles from "./CapabilityDeliverables.module.css";

export interface CapabilityDeliverablesProps {
  readonly title: string;
  readonly items: readonly Point[];
}

/** What the work covers, as a grid of numbered cards. */
export function CapabilityDeliverables({ title, items }: CapabilityDeliverablesProps) {
  return (
    <section className={styles.section} id="scope" aria-labelledby="scope-title">
      <h2 id="scope-title" className={styles.title}>
        {title}
      </h2>
      <ul className={styles.grid}>
        {items.map((item, i) => (
          <li key={item.title} className={`${styles.card} reveal`}>
            <span className={styles.index} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={styles.name}>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
