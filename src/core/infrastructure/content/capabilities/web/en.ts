import type { Capability } from "../../../../domain/entities";

const web: Capability = {
  id: "web",
  slug: "web-development",
  shortTitle: "Web development",
  title: { lead: "Web", accent: "Development" },
  hero: {
    eyebrow: "Web app and SaaS development",
    title: "Web app and SaaS development",
    slogan: "From idea to live product, end to end.",
    summary:
      "I build company websites, admin panels and multi-tenant SaaS products. AI agents work in parallel; architecture, security and the release call stay with me. The result loads fast, is easy to find in search and stays easy to maintain.",
    visual: { kind: "project" },
  },
  deliverables: [
    {
      title: "SaaS and web applications",
      text: "Multi-tenant apps with teams, roles, permissions and an audit log, including payments, email and third-party integrations.",
    },
    {
      title: "Admin panels",
      text: "Internal tools that bring data onto one screen, run work in background queues and record who did what.",
    },
    {
      title: "Company and product websites",
      text: "Pre-rendered, bilingual sites with light and dark themes. This website is built the same way.",
    },
    {
      title: "Search engine readiness",
      text: "Sitemap, language alternates, structured data and share images are part of the product from the first release.",
    },
    {
      title: "AI features",
      text: "AI layers that work with human approval, such as reply drafts, reports and an MCP server that lets agents connect to the product.",
    },
  ],
  proof: [
    {
      projectSlug: "izly-app",
      note: "A multi-tenant social media panel for Instagram and YouTube: approval queue, scheduled publishing, comment and DM inbox, flow automations and Meta ads. One Next.js app and a worker, live at app.izly.com.tr.",
    },
  ],
  approach: [
    {
      title: "Architecture split into domain modules",
      text: "Each module has its own domain, application and infrastructure layer, so a new feature lands without breaking the others.",
    },
    {
      title: "Background jobs without a separate queue service",
      text: "Scheduled jobs are claimed with database row locks, so a post is never published twice.",
    },
    {
      title: "Agents build, a person approves",
      text: "Agents build modules in parallel from the project's rules document and test them; every screen is tried in a real browser with sample data and nothing merges without my approval.",
    },
    {
      title: "Releases that can roll back",
      text: "Type checks, lint and migration tests run on every branch; if the health check fails, the previous version comes back.",
    },
  ],
  stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Drizzle", "Tailwind", "Bun", "MCP"],
  faqs: [
    {
      id: "scope",
      question: "What kind of web projects do you take on?",
      answer:
        "Company websites, admin panels and SaaS products. I am most effective on applications with user accounts, roles, integrations and automations.",
    },
    {
      id: "mvp",
      question: "How long does a first SaaS release take?",
      answer:
        "It depends on scope. With a clear idea, a first release that covers the core flows and can open to real users ships within weeks; later features build on the same architecture.",
    },
    {
      id: "seo",
      question: "Will the site be found in search engines?",
      answer:
        "Yes. Pages are pre-rendered and load fast; sitemap, language alternates, structured data and share images are ready in the first release.",
    },
    {
      id: "hosting",
      question: "Where does the app run, and whose accounts are they?",
      answer:
        "On your server or the cloud provider you prefer. Source code, domain and infrastructure accounts are set up in your name and handed over with documentation.",
    },
    {
      id: "existing",
      question: "Do you take over existing projects?",
      answer:
        "Yes. I first review the code and infrastructure and share the risks and priorities in writing; development starts after that.",
    },
  ],
  card: {
    text: "SaaS products, admin panels and company websites, with teams, roles, integrations and search engine readiness.",
  },
  seo: {
    title: "Web App and SaaS Development · Emrah Atalay",
    description:
      "SaaS, admin panel and company website development with Next.js and TypeScript. AI-assisted production, human-approved code, live example: izly app.",
    keywords: [
      "web app development",
      "SaaS development",
      "Next.js developer",
      "admin panel development",
      "TypeScript developer",
      "independent web developer",
    ],
  },
};

export default web;
