import type { Project } from "../../../../domain/entities";
import { ADAPTIVE_SOURCE, LISTING, PALETTE, REPOSITORY_URL, SCHEMA, SHOTS, SLUG, STACK } from "./shared";

const hizirEn: Project = {
  slug: SLUG,
  name: "Hızır",
  ...LISTING,
  badges: ["Rust · Tauri 2", "Open source · MIT", "Windows · macOS · Linux", "English · Türkçe"],
  link: { kind: "source", label: "Source on GitHub", short: "GitHub", url: REPOSITORY_URL },
  labels: {
    nav: "App",
    galleryTitle: "Straight from the app",
    galleryHint: "Captured in the app's own window, in dark and light themes. Scroll to browse.",
    mechanicsEyebrow: "Two things that set it apart",
    rosterTitle: "What it does, and how",
  },
  palette: PALETTE,
  schema: SCHEMA,

  hero: {
    eyebrow: "Desktop · Open source · Free",
    title: "Hızır",
    accent: "download manager",
    slogan: "Fast downloads, on every computer.",
    summary:
      "A free, open source download manager for Windows, macOS and Linux. It splits each file across many connections, picks up where it left off after a crash, catches downloads straight from the browser and saves HLS, DASH and YouTube videos. Light on memory: 16 MB in the tray.",
    phones: [
      { image: { ...SHOTS.en.main, alt: "Hızır main window: downloads with progress bars, speeds and categories" }, caption: "Downloads" },
      { image: { ...SHOTS.en.progress, alt: "Hızır progress window: live speed graph and 12 connections" }, caption: "Live progress" },
    ],
  },

  facts: [
    { value: "3", label: "Desktop platforms from one codebase: Windows, macOS, Linux" },
    { value: "8×", label: "Faster on a throttled server: 12.4 MiB/s on one connection, ~100 on eight" },
    { value: "16 MB", label: "Memory in the background; 39 MB with the window open" },
    { value: "14K+", label: "Lines of Rust, with 107 tests and end-to-end runs on a fault-injecting server" },
  ],

  story: {
    headline: [
      { text: "A download manager", tone: "accent" },
      { text: "that is free, open and fast." },
      { text: "On every operating system.", tone: "muted" },
    ],
    paragraphs: [
      "Download managers that really speed things up are either paid, Windows-only or long abandoned. On macOS and Linux the choice is a terminal tool or the browser's own single-connection download.",
      "Hızır fills that gap. It splits a file into parts and downloads them over several connections at once, writes each byte straight into place without a merge step, and resumes from the last checkpoint after a crash or power cut. It catches downloads from the browser with their cookies, so links behind a login work too.",
      "It is small and quiet: the Windows and macOS installers are under 8 MB, it sits in the tray using 16 MB of memory, and every release is checked on Windows, macOS and Linux before it ships. The code is open under the MIT license.",
    ],
    punchline: { text: "1 → 8 connections, 12 → 100 MiB/s", caption: "Measured on a server that caps every connection at 20 MB/s: the same file, eight times faster." },
    screenshot: { image: { ...SHOTS.en.links, alt: "Link picker: every link on a page with checkboxes, ready to download" }, caption: "Download every link on a page" },
  },

  gallery: [
    { image: { ...SHOTS.en.main, alt: "Main window in the dark theme with active downloads" }, caption: "Downloads, categories and queues in one window." },
    { image: { ...SHOTS.en.progress, alt: "Progress window with live speed graph" }, caption: "Live speed graph and connection count per file." },
    { image: { ...SHOTS.en.confirm, alt: "Download info window caught from the browser" }, caption: "Caught from the browser: name, folder, queue." },
    { image: { ...SHOTS.en.links, alt: "Link picker listing every link on a page" }, caption: "Pick the links on a page and download them all." },
    { image: { ...SHOTS.en.add, alt: "New download dialog with URL and folder" }, caption: "Paste a link, choose a folder, done." },
    { image: { ...SHOTS.en.scheduler, alt: "Scheduler with queues and time windows" }, caption: "Queues with their own limits and hours." },
    { image: { ...SHOTS.en.settings, alt: "Settings: theme, language, speed limit, quota, connections" }, caption: "Speed limit, hourly quota, adaptive connections." },
    { image: { ...SHOTS.en.mainLight, alt: "Main window in the light theme" }, caption: "Light and dark themes, English and Turkish." },
  ],

  mechanics: [
    {
      tag: "Adaptive connections",
      title: "Adds connections while speed grows, backs off when the server objects",
      text: "A download starts on 4 connections. Every two seconds the engine checks the total speed: if the new connections added at least 10%, it opens two more, up to 32. When the server answers 429 or 503, it halves the count and keeps that as the ceiling.",
      bullets: [
        "Parts are re-split on the fly: when one finishes, the slowest remaining part is cut in half.",
        "Bytes go straight to their place in a preallocated file; there is no merge step at the end.",
        "Checkpoints every 250 ms in one SQLite transaction; a crash costs at most a fraction of a second.",
      ],
      codeName: "adaptive.rs",
      screenshot: { image: { ...SHOTS.en.progress, alt: "Progress window with 12 connections" }, caption: "12 connections" },
    },
    {
      tag: "Browser to app",
      title: "Catches downloads from the browser, cookies included",
      text: "One extension works in Chrome, Edge, Brave, Firefox and Zen. When you click a download, the browser's own panel never opens; the link reaches Hızır with its cookies, referrer and user agent, so files behind a login download too.",
      bullets: [
        "The extension talks to a small native host; the host reaches the app over 127.0.0.1 with a 256-bit token.",
        "HLS and DASH streams are fetched by Hızır's own segmented engine; tracks are joined with ffmpeg without re-encoding.",
        "\"Download all links\" and a site grabber for whole folders of files.",
      ],
      codeName: "hizir-native-host",
      screenshot: { image: { ...SHOTS.en.confirm, alt: "Download caught from the browser" }, caption: "From the browser" },
    },
  ],

  roster: [
    {
      id: "engine",
      title: "Download engine",
      items: [
        { name: "Multi-connection", detail: "4 to 32 connections per file, decided by measured speed.", hint: "Adaptive" },
        { name: "Resume", detail: "Picks up after a crash, a restart or a dropped connection.", hint: "Crash-safe" },
        { name: "Checksums", detail: "SHA-256 or MD5 verified while the file downloads, not after." },
        { name: "Mirrors", detail: "Several addresses for one file; parts are shared between them." },
        { name: "Speed limit and quota", detail: "A global limit, a per-file limit and an hourly quota.", hint: "Token bucket" },
        { name: "Proxy", detail: "HTTP and SOCKS5, with per-site sign-in." },
      ],
    },
    {
      id: "media",
      title: "Browser and video",
      items: [
        { name: "Browser extension", detail: "Chromium browsers and Firefox/Zen with one extension.", hint: "MV3" },
        { name: "HLS and DASH", detail: "Stream segments are downloaded in parallel and joined without re-encoding." },
        { name: "YouTube and Instagram", detail: "yt-dlp only resolves the link; Hızır's own engine downloads it." },
        { name: "Download all links", detail: "Lists every link on a page; you tick and download.", hint: "Picker" },
        { name: "Site grabber", detail: "Crawls a site and collects files by type." },
      ],
    },
    {
      id: "app",
      title: "Desktop app",
      items: [
        { name: "Queues and scheduler", detail: "Each queue has its own parallel limit and weekday hours.", hint: "Scheduled" },
        { name: "When done", detail: "Open, show in folder, play a sound or shut the computer down." },
        { name: "Virus scan", detail: "Runs the scanner you choose after each download." },
        { name: "Tray mode", detail: "Starts at login and waits quietly in the tray.", hint: "16 MB" },
        { name: "Automatic updates", detail: "Signed update packages, installed with one click." },
        { name: "Command line", detail: "hizir-cli downloads without a window, for scripts and servers.", hint: "CLI" },
      ],
    },
  ],

  architecture: {
    headline: [
      { text: "An engine with no I/O,", tone: "accent" },
      { text: "adapters around it." },
    ],
    intro:
      "Hızır is built as ports and adapters. The download engine decides everything (how many connections, which part goes where, when to write a checkpoint) without touching the network or the disk; those come in through ports. That is why the engine can be tested with fake clocks and fake servers, and why the same engine powers the app, the CLI and the tests.",
    layers: [
      { name: "core", role: "Domain and engine: planner, adaptive connections, scheduler, quota. Pure Rust, no I/O.", dependsOn: [] },
      { name: "infra", role: "Port implementations: HTTP (reqwest + rustls), SQLite, file writes, HLS/DASH, yt-dlp, ffmpeg.", dependsOn: ["core"] },
      { name: "native-host", role: "The bridge between the browser extension and the app.", dependsOn: ["core"] },
      { name: "cli", role: "hizir-cli: the same engine without a window.", dependsOn: ["core", "infra"] },
      { name: "app", role: "Tauri 2 + Svelte 5. The only place where everything is wired together.", dependsOn: ["core", "infra"] },
      { name: "extension", role: "One MV3 extension for Chromium and Firefox/Zen.", dependsOn: ["native-host"] },
    ],
    principles: [
      { title: "The engine doesn't know the world", text: "Network, disk, clock and database come in through ports; the engine is tested with fakes in milliseconds." },
      { title: "HTTP/1.1 on purpose", text: "HTTP/2 would put every part on one TCP connection and cancel the point of splitting; Hızır asks for HTTP/1.1." },
      { title: "One writer", text: "A single task writes every part into a preallocated file with positional writes and pooled 128 KiB buffers." },
      { title: "Types from one source", text: "TypeScript types for the interface are generated from the Rust types with ts-rs; the two sides can't drift apart." },
      { title: "Tested against a hostile server", text: "End-to-end tests run against a local server that drops connections, slows down and answers 429 on purpose." },
      { title: "Checked on three systems", text: "Every change runs formatting, Clippy and tests on Ubuntu, macOS and Windows before it can be released." },
    ],
    sample: {
      filename: "crates/core/src/app/adaptive.rs",
      caption:
        "The adaptive connection count: grow while speed improves by at least 10%, halve and cap when the server throttles. No I/O, so it is tested with a fake clock.",
      code: ADAPTIVE_SOURCE,
    },
    stack: STACK,
  },

  workflow: {
    headline: [
      { text: "Built with AI agents,", tone: "accent" },
      { text: "under human review." },
    ],
    intro:
      "Hızır is another product from my setup where I run AI agents like a team. Architecture, performance targets and every release decision stay with me; the agents write, test and measure in parallel.",
    steps: [
      { title: "Decisions are written down", text: "A decision table at the root records why each choice was made, from HTTP/1.1 to the token file's permissions. An agent reads it before touching the code." },
      { title: "Measured, not assumed", text: "Speed and memory claims come from benchmarks: a throttled local server, real downloads, and memory read from the operating system." },
      { title: "Honest about gaps", text: "What was tried by hand and what was only checked in the browser preview is listed openly in the repository." },
      { title: "One tag, four builds", text: "A version tag builds Windows, macOS (Intel and Apple Silicon) and Linux, signs the update packages and publishes the release." },
    ],
  },

  roadmap: {
    done: [
      "Version 0.1.5 released for Windows, macOS and Linux",
      "Adaptive multi-connection engine with crash-safe resume",
      "Browser extension for Chromium browsers and Firefox/Zen",
      "HLS, DASH, YouTube and Instagram downloads",
      "Queues, scheduler, quota, site grabber, link picker",
      "Signed automatic updates; verified on macOS",
    ],
    next: [
      "Chrome Web Store and Firefox Add-ons listings",
      "Code-signed installers for Windows and macOS",
      "Subtitles for video downloads",
      "Site passwords in the system keychain",
      "Multi-language audio and every DASH period",
    ],
    note: "Hızır is free and open source under the MIT license; installers are on GitHub Releases. The installers are not code-signed yet, so Windows and macOS show a warning on first launch. Some features (queues, site grabber, virus scan) are covered by tests and the browser preview but have not been tried by hand in the real app yet.",
  },

  cta: {
    title: "Need a desktop app?",
    text: "I build fast, light desktop apps for Windows, macOS and Linux from a single codebase, from the engine to the installer. Let's talk about your idea in 15 minutes.",
  },

  teaser: {
    kicker: "Open source desktop app",
    text: "A free, open source download manager for Windows, macOS and Linux: adaptive multi-connection downloads, a browser extension and video support. Rust and Tauri, 16 MB in the tray.",
    ctaLabel: "Explore the app",
    phones: [
      { image: { ...SHOTS.en.main, alt: "Hızır main window" }, caption: "Downloads" },
      { image: { ...SHOTS.en.progress, alt: "Hızır progress window" }, caption: "Progress" },
      { image: { ...SHOTS.en.links, alt: "Hızır link picker" }, caption: "Links" },
    ],
  },

  seo: {
    title: "Hızır: free, open source download manager for Windows, macOS and Linux",
    description:
      "An open source download accelerator built with Rust and Tauri: adaptive multi-connection downloads, crash-safe resume, a browser extension for Chrome and Firefox, HLS/DASH/YouTube video, scheduler and site grabber. 16 MB in the tray.",
    keywords: [
      "Hızır",
      "download manager",
      "open source download manager",
      "download accelerator",
      "download manager for macOS",
      "download manager for Linux",
      "Rust Tauri app",
      "desktop app development",
    ],
  },
};

export default hizirEn;
