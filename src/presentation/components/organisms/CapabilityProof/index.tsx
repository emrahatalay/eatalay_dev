import { ProjectCard, type ProjectCardData } from "@/presentation/components/molecules/ProjectCard";
import styles from "./CapabilityProof.module.css";

export interface CapabilityProofEntry {
  readonly card: ProjectCardData;
  /** What this product shows about the capability. */
  readonly note: string;
}

export interface CapabilityProofProps {
  readonly title: string;
  readonly entries: readonly CapabilityProofEntry[];
}

/** Live products that prove the capability, each with a note on what it shows. */
export function CapabilityProof({ title, entries }: CapabilityProofProps) {
  return (
    <section className={styles.section} id="proof" aria-labelledby="proof-title">
      <h2 id="proof-title" className={styles.title}>
        {title}
      </h2>
      <ul className={styles.list}>
        {entries.map(({ card, note }) => (
          <li key={card.slug} className={`${styles.entry} reveal`}>
            <p className={styles.note}>{note}</p>
            <ProjectCard card={card} />
          </li>
        ))}
      </ul>
    </section>
  );
}
