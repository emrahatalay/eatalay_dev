import type { Capability } from "../../../../domain/entities";

const game: Capability = {
  id: "game",
  slug: "mobile-game-development",
  shortTitle: "Mobile games",
  title: { lead: "Mobile", accent: "Games" },
  hero: {
    eyebrow: "Mobile games with Unity",
    title: "Mobile game development with Unity",
    slogan: "From prototype to the store.",
    summary:
      "I take mobile games from prototype to the store: game loop, difficulty and economy balance, content production. AI agents produce code, content and sound, while the feel of the game and balance decisions stay with me. The architecture lets new content land without new code.",
    visual: { kind: "project" },
  },
  deliverables: [
    {
      title: "Playable prototype",
      text: "The core loop, controls and a first level, to learn early whether the idea is fun.",
    },
    {
      title: "Game loop and difficulty",
      text: "Rising difficulty, obstacle systems that learn from the player's habits but always stay fair, and missions.",
    },
    {
      title: "Economy and lasting progress",
      text: "Currency, store, unlocks, daily missions and costs balanced so that quitting never feels like the better option.",
    },
    {
      title: "Content pipeline",
      text: "Producing, cleaning up and importing 3D models; adding characters, obstacles and power-ups through definition files.",
    },
    {
      title: "Audio, interface and localization",
      text: "Menus built with UI Toolkit, synthesized sound effects, and an interface in Turkish and English.",
    },
  ],
  proof: [
    {
      projectSlug: "out-of-office",
      note: "An endless runner about the last human employee fleeing an HR robot: five worlds, an obstacle director that learns the player's habits, job automation, daily missions and an open source, layered C# architecture.",
    },
    {
      projectSlug: "yildizlarin-kervani",
      note: "A side-scrolling Android game about a caravan crossing the desert: five cities, day and night moods, animated menus and a signed APK. Made with Godot 4 and GDScript, open source.",
    },
  ],
  approach: [
    {
      title: "Dependencies flow one way",
      text: "Each folder is its own assembly; systems never reference each other and talk through a typed signal bus.",
    },
    {
      title: "Content built from code",
      text: "Editor tools regenerate prefabs, definition assets, the translation table and the scene, so no hand-built scene is left behind.",
    },
    {
      title: "Agents play it, I decide",
      text: "Agents drive Unity from the command line: build, run Play mode, take screenshots. How the game feels and how it is balanced is settled by a person.",
    },
    {
      title: "A fairness rule for difficulty",
      text: "Every obstacle pattern leaves at least one lane open; difficulty rises, but the player never hits an unavoidable wall.",
    },
  ],
  stack: ["Unity 6", "C#", "URP", "UI Toolkit", "VContainer", "Addressables", "Unity Localization", "IL2CPP · ARM64"],
  faqs: [
    {
      id: "genre",
      question: "What kind of games do you build?",
      answer:
        "Short-session mobile games: reflex-driven casual genres such as endless runners. Any idea with a clear core loop can be prototyped quickly.",
    },
    {
      id: "prototype",
      question: "Where does testing a game idea start?",
      answer:
        "With a playable prototype. Once the controls and core loop work, you can see whether the game is fun; content and economy grow after that.",
    },
    {
      id: "monetization",
      question: "Do you add ads and in-app purchases?",
      answer:
        "Yes. Rewarded and interstitial ads, in-app purchases and their balance with the game economy are set up to fit the game's design.",
    },
    {
      id: "art",
      question: "Where do the visuals and 3D models come from?",
      answer:
        "Models generated with AI tools and cleaned up with Blender scripts, or your artist's work. The import pipeline supports both.",
    },
    {
      id: "source",
      question: "Who owns the source code and project files?",
      answer: "You do, entirely. The Unity project, assets and store accounts are set up in your name and handed over with documentation.",
    },
  ],
  card: {
    text: "From prototype to the store with Unity 6 and C#: game loop, difficulty and economy balance, content pipeline.",
  },
  seo: {
    title: "Mobile Game Development with Unity · Emrah Atalay",
    description:
      "Mobile game development with Unity 6 and C#: prototype, game loop, difficulty and economy balance, content pipeline and store readiness. Example: Out of Office.",
    keywords: [
      "mobile game development",
      "Unity mobile game",
      "Unity developer",
      "Unity C# game development",
      "game prototype",
      "AI-assisted game development",
    ],
  },
};

export default game;
