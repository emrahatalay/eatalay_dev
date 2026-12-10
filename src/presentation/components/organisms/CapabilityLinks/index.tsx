import { ButtonLink } from "@/presentation/components/atoms/ButtonLink";
import { CapabilityGrid, type CapabilityGridItem } from "@/presentation/components/organisms/CapabilityGrid";
import styles from "./CapabilityLinks.module.css";

export interface CapabilityLinksProps {
  readonly title: string;
  readonly items: readonly CapabilityGridItem[];
  readonly detailsLabel: string;
  readonly allHref: string;
  readonly allLabel: string;
}

/** The other capabilities, so a visitor from search can keep exploring. */
export function CapabilityLinks({ title, items, detailsLabel, allHref, allLabel }: CapabilityLinksProps) {
  return (
    <section className={styles.section} aria-labelledby="others-title">
      <div className={styles.head}>
        <h2 id="others-title" className={styles.title}>
          {title}
        </h2>
        <ButtonLink href={allHref} variant="ghost" withArrow>
          {allLabel}
        </ButtonLink>
      </div>
      <CapabilityGrid items={items} detailsLabel={detailsLabel} headingLevel="h3" />
    </section>
  );
}
