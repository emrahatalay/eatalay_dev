import type { CapabilitiesPageContent } from "../../../../domain/entities";

const page: CapabilitiesPageContent = {
  hero: {
    eyebrow: "Capabilities",
    title: "Six capabilities, proven by my own products",
    intro:
      "As an independent developer I build products across web, mobile, games, desktop and AI. The method is the same in every area: AI agents work in parallel, while architecture and the final call stay with me. Each page below shows the work in that area through my own products.",
  },
  labels: {
    deliverables: "Scope",
    proof: "Product examples",
    approach: "Approach",
    stack: "Technologies",
    faq: "Frequently asked questions",
    others: "Other capabilities",
    viewProject: "Read the case study",
    details: "Details",
    all: "All capabilities",
  },
  faqIntro: {
    headline: [{ text: "Questions about", tone: "accent" }, { text: "this area, answered." }],
  },
  contact: {
    title: "Have an idea or a project offer?",
    text: "Let's talk about your project and goals in a 15-minute call; if it is a fit, I will come back with a scope and a roadmap.",
    ctaLabel: "Book a call",
    steps: [
      "I listen to your idea and your goal",
      "We clarify the scope and first steps together",
      "If it is a fit, I come back with a roadmap and an offer",
    ],
    inbox: {
      title: "inbox",
      received: "New message received",
      summarized: "Agent summarized and prioritized",
      replying: "Emrah is replying",
    },
  },
  seo: {
    title: "Capabilities: Web, Mobile, Games, Desktop and AI · Emrah Atalay",
    description:
      "Emrah Atalay's capabilities: web and SaaS, mobile apps, mobile games with Unity, desktop software and AI automation, each one shown through products I built.",
    keywords: ["independent software developer", "freelance software developer", "AI-assisted development", "web mobile game development", "Emrah Atalay"],
  },
};

export default page;
