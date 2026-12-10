import type { ReactNode } from "react";
import type { AboutContent, Capability, ImageAsset, Project } from "@/core/domain/entities";
import { ButtonLink } from "@/presentation/components/atoms/ButtonLink";
import { DisplayHeading } from "@/presentation/components/atoms/DisplayHeading";
import { DeliveryLog } from "@/presentation/components/molecules/DeliveryLog";
import { DeviceFrame, isWide } from "@/presentation/components/molecules/DeviceFrame";
import { cx } from "@/shared/lib/cx";
import styles from "./CapabilityHero.module.css";

export interface CapabilityHeroProps {
  readonly capability: Capability;
  readonly header: ReactNode;
  /** The lead proof project, drawn in its device frame when the visual is "project". */
  readonly project: Project;
  readonly projectHref: string;
  readonly projectLabel: string;
  readonly contactLabel: string;
  /** Shown instead of the project when the visual is "log". */
  readonly log: AboutContent["log"];
  readonly avatar: ImageAsset;
}

/** Dark poster for a capability: what it is, the slogan, and the product that proves it. */
export function CapabilityHero({
  capability,
  header,
  project,
  projectHref,
  projectLabel,
  contactLabel,
  log,
  avatar,
}: CapabilityHeroProps) {
  const { hero } = capability;
  const device = project.device ?? "phone";
  const wide = isWide(device);
  const [front, back] = project.hero.phones;

  return (
    <header className={styles.hero} id="top">
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />

      {header}

      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <DisplayHeading as="h1" className={styles.title}>
            {hero.title}
          </DisplayHeading>
          <p className={styles.slogan}>{hero.slogan}</p>
          <p className={styles.summary}>{hero.summary}</p>
          <div className={styles.actions}>
            <ButtonLink href="#contact">{contactLabel}</ButtonLink>
            <ButtonLink href={projectHref} variant="inverse">
              {projectLabel}
            </ButtonLink>
          </div>
        </div>

        {hero.visual.kind === "log" ? (
          <div className={styles.log}>
            <DeliveryLog log={log} avatar={avatar} />
          </div>
        ) : (
          <div className={cx(styles.devices, wide && styles.wide)}>
            <DeviceFrame
              device={device}
              url={project.displayUrl}
              image={back.image}
              sizes={wide ? "(max-width: 640px) 70vw, 420px" : "(max-width: 640px) 46vw, 230px"}
              className={styles.back}
            />
            <DeviceFrame
              device={device}
              url={project.displayUrl}
              image={front.image}
              sizes={wide ? "(max-width: 640px) 88vw, 560px" : "(max-width: 640px) 56vw, 280px"}
              priority
              className={styles.front}
            />
            <span className={styles.halo} aria-hidden="true" />
          </div>
        )}
      </div>
    </header>
  );
}
