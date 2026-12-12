import type { Capability } from "../../../../domain/entities";

const aiDev: Capability = {
  id: "ai-dev",
  slug: "ai-assisted-development",
  shortTitle: "AI-assisted development",
  title: { lead: "AI-assisted", accent: "Development" },
  hero: {
    eyebrow: "An agent team, human approval",
    title: "AI-assisted software development",
    slogan: "AI speed, human quality.",
    summary:
      "I run a team of AI agents. Research, code, tests and documentation move in parallel; architecture, security, code review and the release call stay with me. That is how a one-person studio ships at the scale of a team.",
    visual: { kind: "log" },
  },
  deliverables: [
    {
      title: "Parallel production",
      text: "Several agents work on different modules at once; one feature is written while another one's tests run.",
    },
    {
      title: "Project docs written for agents",
      text: "Architecture, naming and product rules live in the repository; an agent reads the relevant document instead of guessing.",
    },
    {
      title: "Human approval on every change",
      text: "Code an agent writes is never merged without review, and architecture and security decisions are never left to an agent.",
    },
    {
      title: "Work verified on screen",
      text: "A task is not done until it is seen running in the browser, the simulator or the game engine.",
    },
  ],
  proof: [
    {
      projectSlug: "izly-app",
      note: "The largest product built with the agent team: 334 commits in a month. Product decisions, architecture and every release stayed with a person; agents built module by module in parallel.",
    },
    {
      projectSlug: "hizir",
      note: "Agents wrote, tested and measured in parallel; performance targets and release decisions stayed with a person. The reason behind every technical decision is recorded in the repository.",
    },
    {
      projectSlug: "out-of-office",
      note: "The Unity editor was driven from the command line; 3D models were generated, content was built from code and sound effects were synthesized. Claude Code and Codex worked under the same rules.",
    },
    {
      projectSlug: "hatim-app",
      note: "Every package has its own rules document covering architecture, religious and visual guidelines. The agent reads the relevant one instead of scanning the project, and every screen is verified in the simulator.",
    },
    {
      projectSlug: "yildizlarin-kervani",
      note: "Art was generated with Nano Banana and sound with ElevenLabs; the agent drove the Godot editor, played the game and checked it with screenshots. Every build was tried on a real Android phone.",
    },
  ],
  approach: [
    {
      title: "Scope and architecture first",
      text: "Before any code, the problem, data model and layers are defined; agents work inside that frame.",
    },
    {
      title: "Splitting the work",
      text: "The work is broken into small pieces that do not wait on each other, and each piece goes to its own agent.",
    },
    {
      title: "Tests and review",
      text: "Each piece comes with tests; a separate review agent and then a human review read the change.",
    },
    {
      title: "Measured release",
      text: "Releases pass automated checks and a health check; if something goes wrong, the previous version comes back.",
    },
  ],
  stack: ["Claude Code", "Codex", "MCP", "Git", "Automated tests", "CI/CD"],
  faqs: [
    {
      id: "quality",
      question: "Can code written with AI be trusted?",
      answer:
        "Code is never left to an agent alone. Every change comes with tests, passes automated checks and is not merged until a person reviews it. Architecture and security decisions always stay with a person.",
    },
    {
      id: "speed",
      question: "How much faster is development with AI?",
      answer:
        "Most of the gain is in work that does not wait on other work: research, tests, refactoring and documentation move at the same time. Setting scope, making product decisions and reviewing still take human time.",
    },
    {
      id: "ownership",
      question: "Who owns the code?",
      answer: "You do. Source code, repositories and infrastructure are set up in your name, and the rules documents the agents use are part of the handover.",
    },
    {
      id: "projects",
      question: "Which products were built this way?",
      answer:
        "The five products shown on this page: izly app (SaaS), Hızır (desktop), Out of Office (Unity game), Hatim App (mobile and web) and Caravan of the Stars (Godot game). Each case study describes its workflow in detail.",
    },
  ],
  card: {
    text: "Parallel production with an agent team; architecture, review and the release call stay with a person. The shared method behind five products.",
  },
  seo: {
    title: "AI-Assisted Software Development · Emrah Atalay",
    description:
      "Parallel software development with AI agents: research, code, tests and docs by agents, architecture and approval by a person. Proven on five products.",
    keywords: [
      "AI-assisted software development",
      "AI app development",
      "AI-assisted development",
      "Claude Code",
      "coding with AI agents",
      "AI developer",
    ],
  },
};

export default aiDev;
