import type { Point } from "@/core/domain/entities";
import { Tag } from "@/presentation/components/atoms/Tag";
import styles from "./CapabilityApproach.module.css";

export interface CapabilityApproachProps {
  readonly title: string;
  readonly stackTitle: string;
  readonly items: readonly Point[];
  readonly stack: readonly string[];
}

/** How the work is done, step by step, with the technologies it uses. */
export function CapabilityApproach({ title, stackTitle, items, stack }: CapabilityApproachProps) {
  return (
    <section className={styles.section} id="approach" aria-labelledby="approach-title">
      <div className={styles.head}>
        <h2 id="approach-title" className={styles.title}>
          {title}
        </h2>
        <h3 className={styles.stackTitle}>{stackTitle}</h3>
        <ul className={styles.stack}>
          {stack.map((item) => (
            <Tag key={item}>{item}</Tag>
          ))}
        </ul>
      </div>

      <ol className={styles.steps}>
        {items.map((step, i) => (
          <li key={step.title} className={`${styles.step} reveal`}>
            <span className={styles.index} aria-hidden="true">
              {i + 1}
            </span>
            <h3 className={styles.name}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
