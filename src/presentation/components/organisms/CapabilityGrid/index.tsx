import { SerifAccent } from "@/presentation/components/atoms/SerifAccent";
import styles from "./CapabilityGrid.module.css";

export interface CapabilityGridItem {
  readonly id: string;
  readonly href: string;
  readonly lead: string;
  readonly accent: string;
  readonly text: string;
}

export interface CapabilityGridProps {
  readonly items: readonly CapabilityGridItem[];
  readonly detailsLabel: string;
  /** h2 on the listing, h3 under the "other capabilities" heading. */
  readonly headingLevel?: "h2" | "h3";
}

/** Capability cards that each link to their page. */
export function CapabilityGrid({ items, detailsLabel, headingLevel: Heading = "h2" }: CapabilityGridProps) {
  return (
    <ul className={styles.grid}>
      {items.map((item, i) => (
        <li key={item.id} className={`${styles.card} reveal`}>
          <span className={styles.index} aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <Heading className={styles.name}>
            <a href={item.href} className={styles.link}>
              {item.lead} <SerifAccent>{item.accent}</SerifAccent>
            </a>
          </Heading>
          <p className={styles.text}>{item.text}</p>
          <span className={styles.more} aria-hidden="true">
            {detailsLabel} →
          </span>
        </li>
      ))}
    </ul>
  );
}
