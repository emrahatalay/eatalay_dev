import type { Project } from "../../../../domain/entities";
import { FOLLOW_SOURCE, ITCH_URL, LISTING, PALETTE, PLAY_POSTER, PLAY_URL, REPOSITORY_URL, SCHEMA, SHOTS, SLUG, STACK } from "./shared";

const kervanEn: Project = {
  slug: SLUG,
  name: "Caravan of the Stars",
  ...LISTING,
  badges: ["Godot 4.8", "GDScript", "Android", "Turkish UI"],
  link: { kind: "source", label: "Source on GitHub", short: "GitHub", url: REPOSITORY_URL },
  play: {
    url: PLAY_URL,
    title: "Send the caravan off now.",
    text: "The same build as on the phone, running in your browser as Godot's web export. Steer the caravan with the mouse or your finger; your progress is kept in this browser.",
    note: "Starting it downloads about 20 MB. Plays with mouse or touch; on a phone, full screen plays best. The game is Turkish only for now.",
    poster: { ...PLAY_POSTER, alt: "Title screen: the Caravan of the Stars logo over a starry desert" },
    elsewhere: [{ label: "itch.io page", url: ITCH_URL }],
  },
  labels: {
    nav: "Game",
    galleryTitle: "Straight from the game",
    galleryHint: "Captured in the running game on a 20:9 landscape phone screen. The game is in Turkish for now. Scroll to browse.",
    mechanicsEyebrow: "Two things that set it apart",
    rosterTitle: "What's on the road?",
  },
  palette: PALETTE,
  schema: SCHEMA,

  hero: {
    eyebrow: "Mobile game · Side-scroller · In development",
    title: "Caravan of the Stars",
    accent: "Yıldızların Kervanı",
    slogan: "Look to the stars, find your way.",
    summary:
      "Lead a caravan across the desert, from Damascus to the road to Mecca. Steer it with your finger; collect water, dates and stars; dodge sandstorms, snakes and bandits. Five cities and fifteen stars, under the sun by day and the moon and lanterns by night.",
    phones: [
      { image: { ...SHOTS.night, alt: "Night level: the lantern-lit caravan under a crescent moon, with dates and a sandstorm" }, caption: "Bukhara, night" },
      { image: { ...SHOTS.title, alt: "Title screen: the game's logo, a starry sky, a distant city and the caravan" }, caption: "Title screen" },
    ],
  },

  facts: [
    { value: "5", label: "Cities: Damascus, Baghdad, Bukhara, Samarkand, the road to Mecca" },
    { value: "15", label: "Stars: three score thresholds in every city" },
    { value: "35 MB", label: "Signed Android APK; large images as lossy WebP" },
    { value: "1.1K", label: "Lines of GDScript, 21 scenes, every one open to study in the editor" },
  ],

  story: {
    headline: [
      { text: "One caravan, five cities", tone: "accent" },
      { text: "and the stars that guide it." },
      { text: "Calm, warm, short sessions.", tone: "muted" },
    ],
    paragraphs: [
      "Caravan of the Stars is the story of a caravan crossing the desert. The lead camel follows your finger and the cargo camels walk in its footsteps. Every city is a ninety-second journey: what you collect raises your score, your score earns stars, and stars open new cities.",
      "The first two cities are by day, under the sun; the last three by night, under the crescent moon and the lanterns. From city to city the caravan speeds up and the hazards come thicker. Lanterns are your lives: when all three go out, the caravan is stranded.",
      "The game is landscape, played with one hand, and designed to be calm enough to play with the family. The world and characters were generated with AI; every image was chosen and adapted for the game. There are no depictions of prophets, angels or holy figures.",
    ],
    punchline: { text: "Mekke yolunu tamamladın!", caption: "\"You've completed the road to Mecca!\": the line a player sees on reaching the last city." },
    screenshot: { image: { ...SHOTS.map, alt: "Journey Map: five city cards, earned stars and the locked road to Mecca" }, caption: "Journey Map" },
  },

  gallery: [
    { image: { ...SHOTS.title, alt: "Title screen: logo, Set Out and Quit buttons" }, caption: "A living title screen: drifting stars, blowing sand, flickering lanterns." },
    { image: { ...SHOTS.map, alt: "Journey Map with five city cards" }, caption: "Journey Map: locked cities open with stars." },
    { image: { ...SHOTS.day, alt: "Day level: the road to Damascus under the sun, with water jars" }, caption: "Damascus: by day, under the sun." },
    { image: { ...SHOTS.night2, alt: "Night level: crescent moon, a line of dates and the caravan" }, caption: "Bukhara: by night, with the moon and lanterns." },
    { image: { ...SHOTS.mecca, alt: "The road to Mecca: the caravan among a sandstorm and snakes at night" }, caption: "The road to Mecca: the fastest, busiest level." },
    { image: { ...SHOTS.end, alt: "Level end: stars earned, score and a new record" }, caption: "Stars pop in one by one, each a note higher." },
    { image: { ...SHOTS.pause, alt: "Pause panel: Continue and Map buttons" }, caption: "Pause: automatic when the app goes to the background." },
    { image: { ...SHOTS.quit, alt: "Quit confirmation: are you leaving the journey?" }, caption: "Quitting asks first; Android's back key opens the same panel." },
    { image: { ...SHOTS.settings, alt: "Settings: music and effects volume" }, caption: "Music and effects have their own volume." },
  ],

  mechanics: [
    {
      tag: "Caravan",
      title: "The lead camel follows your finger, the cargo camels follow the lead",
      text: "Drag anywhere on the screen to steer. The lead camel moves toward your target at a capped speed, and each cargo camel follows where the lead was a few frames earlier. The caravan bends as one line, the way a real caravan does.",
      bullets: [
        "Higher on the road is farther away: camels shrink and grow with depth.",
        "A short grace period after a hit, shown by the caravan blinking.",
        "Movement rules are pure functions: same input, same result.",
      ],
      codeName: "caravan.gd",
      screenshot: { image: { ...SHOTS.night2, alt: "The caravan bending along the night road" }, caption: "Caravan" },
    },
    {
      tag: "Day and night",
      title: "One desert, two moods",
      text: "Every city has its hour. A layered background carrying the sun by day, or the crescent and stars by night, scrolls at different speeds; at night the camels cool in colour and the lanterns light up. The sky scales to cover any screen ratio.",
      bullets: [
        "Layered Parallax2D: sky, mountains, dunes, ground and foreground scroll at their own speeds.",
        "Every pickup sparks, pops a score bubble and plays a sound; a hit shakes the camera.",
        "Level balance in one table: speed, hazard ratio and star thresholds.",
      ],
      codeName: "background.gd",
      screenshot: { image: { ...SHOTS.day, alt: "The road to Damascus by day" }, caption: "Day" },
    },
  ],

  roster: [
    {
      id: "collect",
      title: "To collect",
      items: [
        { name: "Water", detail: "Jars lined up along the road.", hint: "+10" },
        { name: "Dates", detail: "In bunches; like water, sometimes in a straight or wavy line.", hint: "+10" },
        { name: "Star", detail: "Rarer and worth more. The guiding light.", hint: "+25" },
      ],
    },
    {
      id: "avoid",
      title: "To avoid",
      items: [
        { name: "Sandstorm", detail: "A whirlwind spinning its way down the road.", hint: "−1 lantern" },
        { name: "Snake", detail: "Coiled on the sand, waiting by the road.", hint: "−1 lantern" },
        { name: "Bandits", detail: "Highwaymen lying in wait by the roadside.", hint: "−1 lantern" },
      ],
    },
    {
      id: "cities",
      title: "Cities",
      items: [
        { name: "Damascus", detail: "By day. The calmest city, to get used to the road.", hint: "Day" },
        { name: "Baghdad", detail: "By day. The caravan speeds up, hazards grow.", hint: "Day" },
        { name: "Bukhara", detail: "The first night: crescent, stars and lanterns.", hint: "Night" },
        { name: "Samarkand", detail: "By night. A faster road, denser hazards.", hint: "Night" },
        { name: "Road to Mecca", detail: "The last and hardest journey.", hint: "Night" },
      ],
    },
  ],

  architecture: {
    headline: [
      { text: "Rules apart,", tone: "accent" },
      { text: "scenes in the editor." },
    ],
    intro:
      "The game's rules (score, stars, what falls next, lives, steering) live in small, pure GDScript classes that know nothing about scenes. No scene is built in code: every one is a .tscn file you can open and study in the Godot editor. Scene transitions, audio and saving are autoloads.",
    layers: [
      { name: "core", role: "Pure rules: Levels, ScoreRules, SpawnTable, Health, Steering, Progress, SaveStore.", dependsOn: [] },
      { name: "game", role: "Caravan, items, spawner, background, camera and HUD scenes.", dependsOn: ["core", "autoload"] },
      { name: "ui", role: "Main menu, map, level end and settings; a shared theme and lively buttons.", dependsOn: ["core", "autoload"] },
      { name: "autoload", role: "GameState, Audio and Transition: scene changes, sound and progress.", dependsOn: ["core"] },
      { name: "assets", role: "Sprite sheets, parallax layers, effect textures, music and sounds.", dependsOn: [] },
    ],
    principles: [
      { title: "Balance in one table", text: "Speed, length, hazard ratio and star thresholds for all five cities sit in one dictionary; tuning touches nothing else." },
      { title: "Scenes you can see", text: "Nothing is assembled at runtime. Every node, animation and signal connection is visible in the editor." },
      { title: "Inherited items", text: "Water, dates and stars derive from one collectible scene; hazards from one item scene." },
      { title: "Mobile first", text: "Mobile renderer, ETC2/ASTC textures, full screen, Android back key and an automatic pause when the app goes to the background." },
    ],
    sample: {
      filename: "scripts/game/caravan.gd",
      caption:
        "Each cargo camel follows the lead camel's height from a few frames earlier; the history is kept only as long as the caravan. These few lines are why the caravan bends as one line.",
      code: FOLLOW_SOURCE,
    },
    stack: STACK,
  },

  workflow: {
    headline: [
      { text: "Built with AI agents,", tone: "accent" },
      { text: "under human review." },
    ],
    intro:
      "Caravan of the Stars is the first Godot product of the way I work: I run AI agents like a team. Design, taste and every release decision are mine; the repetitive work is theirs.",
    steps: [
      { title: "Art is generated, then chosen", text: "Sprite sheets, parallax layers and UI pieces are generated with Nano Banana; a Python pipeline keys out the green screen, slices the frames and scales them." },
      { title: "Sound and music", text: "The ambient music and sound effects were made with ElevenLabs and their levels tuned by listening in the game." },
      { title: "The editor is driven by an agent", text: "The agent runs the Godot editor, plays the game, takes screenshots and reads the logs. Nothing counts as done until it is seen working." },
      { title: "Tried on a real device", text: "Every build is installed and opened on an Android emulator and a real phone; issues like the back key are caught there." },
    ],
  },

  roadmap: {
    done: [
      "Landscape side-scrolling play with a finger-steered caravan",
      "5 cities, day and night moods, 15 stars",
      "Animated main menu, Journey Map, level end and settings",
      "Music, sound effects, particles and camera shake",
      "Signed Android APK, tried on an emulator and a real phone",
    ],
    next: [
      "AAB bundle and store listing for Google Play",
      "English language support",
      "New cities and hazards",
      "Daily journeys and achievements",
    ],
    note: "The game is in development and not in a store yet. It has been tried on an Android emulator and a Galaxy A54; there is no iOS build. The interface is Turkish only for now.",
  },

  cta: {
    title: "Have a game idea?",
    text: "I build short-session, warm and carefully made mobile games from prototype to store: gameplay, art, sound and release. Let's talk about your idea in 15 minutes.",
  },

  teaser: {
    kicker: "Mobile game made with Godot",
    text: "A side-scroller about a caravan crossing the desert: steer with your finger, collect water, dates and stars, reach five cities. By day under the sun, by night under the moon and lanterns.",
    ctaLabel: "See the game",
    phones: [
      { image: { ...SHOTS.night, alt: "The caravan on a night level" }, caption: "Night" },
      { image: { ...SHOTS.title, alt: "Title screen" }, caption: "Title" },
      { image: { ...SHOTS.map, alt: "Journey Map" }, caption: "Map" },
    ],
  },

  seo: {
    title: "Caravan of the Stars: a side-scrolling mobile caravan game made with Godot",
    description:
      "An Android game about a caravan crossing the desert: steer with your finger, collect water, dates and stars; dodge sandstorms, snakes and bandits. Five cities, day and night, fifteen stars. Made with Godot 4 and GDScript, open source.",
    keywords: [
      "Caravan of the Stars",
      "Yıldızların Kervanı",
      "caravan game",
      "Godot mobile game",
      "GDScript",
      "Android game",
      "side-scroller",
      "mobile game development",
    ],
  },
};

export default kervanEn;
