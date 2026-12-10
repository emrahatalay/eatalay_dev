import type { Capability } from "../../../../domain/entities";

const mobile: Capability = {
  id: "mobile",
  slug: "mobile-app-development",
  shortTitle: "Mobile apps",
  title: { lead: "Mobile", accent: "Apps" },
  hero: {
    eyebrow: "iOS, Android and web",
    title: "Mobile app development",
    slogan: "iOS, Android and web from one core.",
    summary:
      "I build iOS and Android apps, and the same core powers the web version. AI agents build screens and business rules in parallel, while architecture and the approval of every release stay with me. Rules are written once, so all three platforms behave the same.",
    visual: { kind: "project" },
  },
  deliverables: [
    {
      title: "Three platforms, one codebase",
      text: "iOS, Android and the web version share the same business rules; a fix reaches every platform together.",
    },
    {
      title: "Screens that update live",
      text: "A change one person makes shows up on everyone's screen in the group at once, and simultaneous taps never collide.",
    },
    {
      title: "Notifications",
      text: "FCM, Web Push and scheduled daily reminders, with notification flows tested on real devices.",
    },
    {
      title: "An interface anyone can use",
      text: "Large touch targets, adjustable text size, plain language and light and dark themes.",
    },
    {
      title: "Store release and over-the-air updates",
      text: "EAS builds, Google Play and App Store processes, and quick updates that skip the store review.",
    },
  ],
  proof: [
    {
      projectSlug: "hatim-app",
      note: "A group app for completing the Quran together: live juz sharing, a reader that turns pages like a book, translation and recitation. The web version is live at hatim.app; the Android app is in Google Play closed testing.",
    },
  ],
  approach: [
    {
      title: "Rules first, screens second",
      text: "Business rules are pure functions in a shared package; mobile, web and server all use the same rule.",
    },
    {
      title: "A server that survives double taps",
      text: "Row locks, conditional updates and idempotency keys keep data intact even when the same action arrives twice.",
    },
    {
      title: "Agents build, I approve the screen",
      text: "Agents work from each package's rules document; every screen is verified with screenshots in the simulator, notifications are tried on real devices, and the merge call is mine.",
    },
    {
      title: "Release with a single push",
      text: "Tests, builds, server deploy and health check run automatically; if something fails, the previous version comes back.",
    },
  ],
  stack: ["Expo", "React Native", "Reanimated", "Next.js", "TypeScript", "Hono", "PostgreSQL", "Swift · Kotlin · Flutter"],
  faqs: [
    {
      id: "native",
      question: "Will the app feel native?",
      answer:
        "Yes. Expo and React Native render native components, and Reanimated runs animations on the device's own thread. Native modules in Swift or Kotlin are written when needed.",
    },
    {
      id: "web-version",
      question: "Can the same app have a web version?",
      answer:
        "Yes. Because the business rules live in a shared package, the Next.js web version uses the same core, so you do not run two separate products.",
    },
    {
      id: "stores",
      question: "Do you handle the store release too?",
      answer:
        "Yes, including builds, store listings, screenshots, closed testing and review. Developer accounts are opened in your name.",
    },
    {
      id: "offline",
      question: "Does the app work without a connection?",
      answer:
        "As far as it needs to. Reading and frequently used data are stored on the device, and changes sync with the server once the connection returns.",
    },
    {
      id: "maintenance",
      question: "How do updates arrive after launch?",
      answer:
        "Code changes arrive as over-the-air updates without waiting for review; native changes ship as a new store version. Monthly maintenance is available.",
    },
  ],
  card: {
    text: "iOS and Android with Expo and React Native, a web version from the same core, notifications and store release.",
  },
  seo: {
    title: "Mobile App Development: iOS, Android, Web · Emrah Atalay",
    description:
      "iOS and Android app development with Expo and React Native, plus a web version from the same core. Notifications, store release, human-approved code.",
    keywords: [
      "mobile app development",
      "mobile app developer",
      "React Native developer",
      "Expo app development",
      "iOS Android app",
      "freelance mobile developer",
    ],
  },
};

export default mobile;
