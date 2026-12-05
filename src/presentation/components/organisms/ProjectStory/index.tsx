import { useTranslations } from "next-intl";
import type { ProjectDevice, ProjectStory as Story } from "@/core/domain/entities";
import { Chip } from "@/presentation/components/atoms/Chip";
import { DeviceFrame, isWide } from "@/presentation/components/molecules/DeviceFrame";
import { RichHeadline } from "@/presentation/components/molecules/RichHeadline";
import { cx } from "@/shared/lib/cx";
import styles from "./ProjectStory.module.css";

export interface ProjectStoryProps {
  readonly story: Story;
  readonly device?: ProjectDevice;
  readonly url?: string;
}

export function ProjectStory({ story, device = "phone", url }: ProjectStoryProps) {
  const t = useTranslations("Project");

  return (
    <section className={cx(styles.story, isWide(device) && styles.wide)} id="story" aria-labelledby="story-title">
      <div className={styles.text}>
        <Chip>{t("storyEyebrow")}</Chip>
        <RichHeadline id="story-title" text={story.headline} className={styles.headline} />
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className={`${styles.paragraph} reveal`}>
            {paragraph}
          </p>
        ))}
        <figure className={`${styles.punchline} reveal`}>
          <blockquote className={styles.quote}>{story.punchline.text}</blockquote>
          <figcaption className={styles.caption}>{story.punchline.caption}</figcaption>
        </figure>
      </div>

      <div className={styles.visual}>
        <div className={styles.glow} aria-hidden="true" />
        <DeviceFrame
          device={device}
          url={url}
          image={story.screenshot.image}
          sizes={isWide(device) ? "(max-width: 900px) 92vw, 560px" : "(max-width: 640px) 62vw, 300px"}
          className={styles.phone}
        />
      </div>
    </section>
  );
}
