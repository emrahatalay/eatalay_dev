import { useTranslations } from "next-intl";
import type { ProjectPlay as Play } from "@/core/domain/entities";
import { DisplayHeading } from "@/presentation/components/atoms/DisplayHeading";
import { GameEmbed } from "@/presentation/components/molecules/GameEmbed";
import styles from "./ProjectPlay.module.css";

/** The product's own build, playable on the page. */
export function ProjectPlay({ play }: { readonly play: Play }) {
  const t = useTranslations("Project");

  return (
    <section className={styles.play} id="play" aria-labelledby="play-title">
      <div className={styles.head}>
        <p className={styles.eyebrow}>{t("playEyebrow")}</p>
        <DisplayHeading id="play-title" className={styles.title}>
          {play.title}
        </DisplayHeading>
        <p className={styles.text}>{play.text}</p>
      </div>

      <GameEmbed
        url={play.url}
        poster={play.poster}
        elsewhere={play.elsewhere}
        labels={{
          frame: `${t("playFrame")}: ${play.title}`,
          start: t("playStart"),
          fullscreen: t("playFullscreen"),
          newTab: t("playNewTab"),
        }}
      />

      <p className={styles.note}>{play.note}</p>
    </section>
  );
}
