import type { ProjectPalette, ProjectSchema } from "../../../../domain/entities";
import day from "@/assets/images/yildizlarin-kervani/day.webp";
import end from "@/assets/images/yildizlarin-kervani/end.webp";
import map from "@/assets/images/yildizlarin-kervani/map.webp";
import mecca from "@/assets/images/yildizlarin-kervani/mecca.webp";
import night from "@/assets/images/yildizlarin-kervani/night.webp";
import night2 from "@/assets/images/yildizlarin-kervani/night2.webp";
import play from "@/assets/images/yildizlarin-kervani/play.webp";
import pause from "@/assets/images/yildizlarin-kervani/pause.webp";
import quit from "@/assets/images/yildizlarin-kervani/quit.webp";
import settings from "@/assets/images/yildizlarin-kervani/settings.webp";
import title from "@/assets/images/yildizlarin-kervani/title.webp";

/**
 * In-game screenshots, taken from the running game at 1600×720 (20:9 landscape phone).
 * The game is Turkish only for now, so both languages show the same shots.
 */
export const SHOTS = { day, end, map, mecca, night, night2, pause, quit, settings, title } as const;

/** 16:9 title screen, the poster of the playable web build. */
export const PLAY_POSTER = play;

export const SLUG = "yildizlarin-kervani";

/** Portfolio listing facts, the same in every language. */
export const LISTING = { kind: "game", status: "in-development", publishedAt: "2026-12", device: "landscape" } as const;

/** Web export of the game on GitHub Pages (tools/publish_web.sh in the game repo). */
export const PLAY_URL = "https://emrahatalay.github.io/yildizlarin-kervani/";

export const ITCH_URL = "https://emrahatalay.itch.io/yildizlarin-kervani";
export const REPOSITORY_URL = "https://github.com/emrahatalay/yildizlarin-kervani";

/** The game's own night: indigo sky, lantern gold, warm sand. */
export const PALETTE: ProjectPalette = {
  hot: "#c4801c",
  warm: "#e8a33d",
  gold: "#f7dc8a",
  cool: "#9fb4e8",
  deep: "#2a3170",
  magenta: "#c9733a",
  soft: "#f5ecd7",
  night: "#0f1226",
  nightSoft: "#1b2042",
  done: "#8cc152",
  gradients: {
    text: "linear-gradient(90deg, #f2c94c, #e8a33d)",
    button: "linear-gradient(90deg, #e8a33d, #c9733a)",
  },
};

export const SCHEMA: ProjectSchema = {
  type: "VideoGame",
  category: "GameApplication",
  genre: ["Casual", "Arcade"],
  platforms: ["Android"],
  free: true,
  language: "GDScript",
  runtime: "Godot 4.8",
};

/** Real code from scripts/game/caravan.gd, unchanged: the cargo camels walk in the lead camel's footsteps. */
export const FOLLOW_SOURCE = `func _update_followers(delta: float) -> void:
	_history.push_front(position.y)
	var frames_per_follower := maxi(1, int(follower_delay / maxf(delta, 0.001)))
	_history.resize(mini(_history.size(), frames_per_follower * (followers.size() + 1) + 1))
	for i in followers.size():
		var f := followers[i]
		var idx := mini((i + 1) * frames_per_follower, _history.size() - 1)
		f.position = Vector2(position.x - follower_spacing * (i + 1), _history[idx])
		f.scale = Vector2.ONE * depth_scale(f.position.y)`;

export const STACK = [
  "Godot 4.8",
  "GDScript",
  "Mobile renderer · Vulkan",
  "Parallax2D",
  "AnimatedSprite2D",
  "CPUParticles2D",
  "Theme · 9-slice UI",
  "Android · arm64",
  "Nano Banana",
  "ElevenLabs",
  "Python · Pillow",
] as const;
