import type { Capability } from "../../../../domain/entities";

const desktop: Capability = {
  id: "desktop",
  slug: "desktop-app-development",
  shortTitle: "Desktop software",
  title: { lead: "Desktop", accent: "Software" },
  hero: {
    eyebrow: "Windows, macOS and Linux",
    title: "Desktop app development",
    slogan: "Light, fast, on three operating systems.",
    summary:
      "I build light desktop apps for Windows, macOS and Linux. AI agents write, test and measure in parallel, while architecture, performance targets and release approval stay with me. Installers stay small, memory use stays low and updates are signed.",
    visual: { kind: "project" },
  },
  deliverables: [
    {
      title: "Three operating systems, one codebase",
      text: "Windows, macOS (Intel and Apple Silicon) and Linux builds all come from a single release tag.",
    },
    {
      title: "Engines that need performance",
      text: "Network, disk and concurrency-heavy work is written in Rust and built to resume where it left off after a crash.",
    },
    {
      title: "Browser extension and system integration",
      text: "Extensions that talk to the app over a secure local bridge, a system tray presence and native notifications.",
    },
    {
      title: "Installers and automatic updates",
      text: "Small installers and signed update packages; users get the new version from inside the app.",
    },
  ],
  proof: [
    {
      projectSlug: "hizir",
      note: "An open source download manager for Windows, macOS and Linux: an adaptive multi-connection engine, crash-safe resume, Chrome and Firefox extensions, HLS and DASH video. Installers under 8 MB, 16 MB of memory in the tray.",
    },
  ],
  approach: [
    {
      title: "Ports and adapters architecture",
      text: "The engine makes every decision but never touches the network or disk directly, so it can be tested with a fake clock and a fake network.",
    },
    {
      title: "Measured claims",
      text: "Speed and memory targets are measured against a throttled local server, real downloads and values read from the operating system.",
    },
    {
      title: "Agents in parallel, decisions with a person",
      text: "Agents write, test and measure in parallel; performance targets, architecture and the release call stay with me. The reason behind every decision is recorded in the repository.",
    },
    {
      title: "Every release checked on three systems",
      text: "Installation, updates and core flows are checked on Windows, macOS and Linux before each release.",
    },
  ],
  stack: ["Rust", "Tokio", "Tauri 2", "Svelte", "TypeScript", "SQLite", "Vite", "Vitest"],
  faqs: [
    {
      id: "why-tauri",
      question: "Why Tauri instead of Electron?",
      answer:
        "Tauri uses the operating system's own web view instead of shipping a browser with the app, so the installer and memory use stay much smaller.",
    },
    {
      id: "platforms",
      question: "Does the app run on Apple Silicon Macs?",
      answer: "Yes. macOS ships separate Intel and Apple Silicon builds, produced from the same tag as the Windows and Linux versions.",
    },
    {
      id: "signing",
      question: "Are the installers signed?",
      answer:
        "Update packages are signed. For signing the Windows and macOS installers, certificates are obtained in your name and added to the build pipeline.",
    },
    {
      id: "existing-tool",
      question: "Can you turn an existing internal tool into a desktop app?",
      answer:
        "Yes. Command-line tools, scripts or web panels can move into a desktop app with an interface while keeping their engine.",
    },
  ],
  card: {
    text: "Windows, macOS and Linux with Rust and Tauri: small installers, low memory, signed automatic updates.",
  },
  seo: {
    title: "Desktop App Development with Rust and Tauri · Emrah Atalay",
    description:
      "Desktop app development for Windows, macOS and Linux with Rust and Tauri: small installers, low memory, signed updates. Open source example: Hızır.",
    keywords: [
      "desktop app development",
      "desktop software development",
      "Rust Tauri app",
      "Windows macOS Linux app",
      "Rust developer",
    ],
  },
};

export default desktop;
