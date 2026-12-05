import type { Project } from "../../../../domain/entities";
import { LISTING, PALETTE, PUBLISH_DUE_SOURCE, SCHEMA, SHOTS, SLUG, STACK, WEBSITE_URL } from "./shared";

const izlyAppEn: Project = {
  slug: SLUG,
  name: "izly app",
  ...LISTING,
  badges: ["Next.js · TypeScript", "Instagram · YouTube", "MCP · AI agents", "English · Türkçe"],
  link: { kind: "website", label: "Open app.izly.com.tr", short: "izly app", url: WEBSITE_URL },
  labels: {
    nav: "Panel",
    galleryTitle: "Straight from the panel",
    galleryHint: "Captured in a demo workspace with sample accounts and posts. Scroll to browse.",
    mechanicsEyebrow: "Two things that set it apart",
    rosterTitle: "What's inside, and what it's for",
  },
  palette: PALETTE,
  schema: SCHEMA,

  hero: {
    eyebrow: "Web app · SaaS · Live, early access",
    title: "izly app",
    accent: "app.izly.com.tr",
    slogan: "Your content gets published. You stay in control.",
    summary:
      "One panel to plan, publish and analyse Instagram and YouTube content. Upload once and schedule it to every account; let AI draft replies and automations handle the busywork. Your AI agent can join through MCP, and nothing goes live until you approve it.",
    phones: [
      { image: { ...SHOTS.en.landing, alt: "izly app home page: Your content gets published, you stay in control" }, caption: "izly app" },
      { image: { ...SHOTS.en.home, alt: "izly app dashboard: audience growth, views, engagement and a performance chart" }, caption: "Dashboard" },
    ],
  },

  facts: [
    { value: "94", label: "MCP tools: an AI agent can plan, draft and report, always behind approval" },
    { value: "14", label: "Domain modules, from publishing to Meta ads, each in clean layers" },
    { value: "4", label: "AI providers to choose from per task: Claude, ChatGPT, Gemini or your own" },
    { value: "126K+", label: "Lines of TypeScript, built in one month with an agent team" },
  ],

  story: {
    headline: [
      { text: "Instagram, YouTube, comments, ads:", tone: "accent" },
      { text: "one panel instead of six tabs." },
      { text: "And an approval before anything goes live.", tone: "muted" },
    ],
    paragraphs: [
      "Running social media for a few brands means the same video uploaded to every account by hand, a calendar in a spreadsheet, comments answered in one app and DMs in another, and ad reports in yet another tab.",
      "izly app puts it in one place. You upload a video once and choose the accounts, the day and the hour; the panel publishes it on time, even while you sleep. Comments and DMs land in one inbox with AI reply drafts. Repetitive work is drawn once as a flow and runs on its own.",
      "AI does the busywork but never has the last word. An AI agent connected over MCP can prepare a week of posts, yet every one waits in the approval queue. Teams, roles and an audit log keep track of who did what.",
    ],
    punchline: { text: "Nothing goes live until you approve it.", caption: "The rule behind every post, whether a teammate, an automation or an AI agent prepared it." },
    screenshot: { image: { ...SHOTS.en.schedule, alt: "Posts week view: scheduled posts per day across accounts" }, caption: "This week's posts, across every account" },
  },

  gallery: [
    { image: { ...SHOTS.en.landing, alt: "izly app public home page" }, caption: "The product's own site, in Turkish and English." },
    { image: { ...SHOTS.en.home, alt: "Dashboard with metrics and a performance chart" }, caption: "A home page made of widgets you arrange." },
    { image: { ...SHOTS.en.newPost, alt: "New post: type, target accounts, scheduling and caption" }, caption: "Upload once, publish to many accounts." },
    { image: { ...SHOTS.en.schedule, alt: "Weekly view of queued posts" }, caption: "The week at a glance: queued, awaiting approval, failed." },
    { image: { ...SHOTS.en.calendar, alt: "Posting calendar with a reach heatmap by hour" }, caption: "When your audience is online, hour by hour." },
    { image: { ...SHOTS.en.flow, alt: "Automation editor: trigger, condition and notify nodes" }, caption: "Automations drawn as flows, with dry runs." },
    { image: { ...SHOTS.en.messages, alt: "Messages inbox with Instagram conversations" }, caption: "Instagram DMs and comments in one inbox." },
  ],

  mechanics: [
    {
      tag: "Approval first",
      title: "Your AI agent joins the team, you keep the final say",
      text: "izly app has its own MCP server. Claude Code, claude.ai or the Claude desktop app connect over OAuth or a scoped token and can read insights, draft posts, upload media and answer comments. Whatever they prepare lands in the approval queue first.",
      bullets: [
        "94 tools, each behind a scope: posts, insights, comments, automations, ads, account memory.",
        "Uploads go through a one-time link valid for 15 minutes; the agent never sees storage keys.",
        "Every call is written to the audit log with the member and the token that made it.",
      ],
      codeName: "/api/mcp",
      screenshot: { image: { ...SHOTS.en.schedule, alt: "Posts awaiting approval in the week view" }, caption: "Approval queue" },
    },
    {
      tag: "Publishing on time",
      title: "Posts at the right hour, even while you sleep",
      text: "A worker picks up posts that are due and publishes them in parallel. Postgres row locks make sure two workers never claim the same post, and a post interrupted halfway is marked failed instead of being published twice.",
      bullets: [
        "One upload, several Instagram accounts and YouTube channels; 1080p for Instagram, up to 4K for YouTube.",
        "Resumable chunked uploads, cover frames, first comment, daily limits and best-time suggestions.",
        "Automation runs use the same queue: no extra queue service, just Postgres.",
      ],
      codeName: "PublishDuePosts.ts",
      screenshot: { image: { ...SHOTS.en.newPost, alt: "New post screen" }, caption: "New post" },
    },
  ],

  roster: [
    {
      id: "publishing",
      title: "Plan and publish",
      items: [
        { name: "Multi-account publishing", detail: "Reels, posts, stories and YouTube videos from one upload.", hint: "IG · YT" },
        { name: "Approval queue", detail: "Drafts from teammates, automations and agents wait for a yes.", hint: "Approval" },
        { name: "Posting calendar", detail: "A plan per account and the hours your audience is online." },
        { name: "Templates and signatures", detail: "Captions, hashtags and a signature per account." },
      ],
    },
    {
      id: "engagement",
      title: "Engage and analyse",
      items: [
        { name: "Comment inbox", detail: "Instagram and YouTube comments with AI reply drafts.", hint: "AI" },
        { name: "Instagram DMs", detail: "Live conversations through the Meta webhook, with quick replies." },
        { name: "Reports", detail: "AI reports over 7, 30 or 90 days, plus YouTube Analytics.", hint: "AI" },
        { name: "Reel analysis", detail: "Hook, script and content review of any reel by link or username." },
        { name: "Meta ads", detail: "Campaigns, budgets and ad reports in the same panel." },
      ],
    },
    {
      id: "automation",
      title: "Automate",
      items: [
        { name: "Flow editor", detail: "Triggers, conditions, AI steps, comments and DMs, HTTP calls.", hint: "Nodes" },
        { name: "Dry run", detail: "Run a flow without side effects and see each step's result." },
        { name: "Telegram bot", detail: "Notifications, one-tap approvals and an assistant." },
        { name: "MCP server", detail: "Claude Code, claude.ai and Claude desktop over OAuth or a token.", hint: "MCP" },
        { name: "Teams", detail: "Workspaces, roles, 2FA, invites and an audit log." },
      ],
    },
  ],

  architecture: {
    headline: [
      { text: "Fourteen modules,", tone: "accent" },
      { text: "one rule for every layer." },
    ],
    intro:
      "izly app is a single Next.js app plus a worker, split into domain modules: publishing, engagement, analytics, automation, advertising, AI and more. Each module has its own domain, application and infrastructure layers; wiring happens in one composition root and ESLint guards the boundaries.",
    layers: [
      { name: "domain", role: "Rules of each module: post states, limits, plans, permissions. No framework, no database.", dependsOn: [] },
      { name: "application", role: "Use cases and ports: publish, approve, run a flow, draft a reply.", dependsOn: ["domain"] },
      { name: "infrastructure", role: "Instagram, YouTube and Meta APIs, PostgreSQL with Drizzle, R2 storage, AI providers.", dependsOn: ["application"] },
      { name: "composition", role: "The only place that knows concrete classes; every route and the worker get their use cases from here.", dependsOn: ["infrastructure"] },
      { name: "web", role: "Next.js 16 panel and marketing site; routes only validate and call a use case.", dependsOn: ["composition"] },
      { name: "worker", role: "Bun worker: due posts, automation runs and scheduled jobs from Postgres.", dependsOn: ["composition"] },
    ],
    principles: [
      { title: "Approval is a rule, not a button", text: "Posts from agents and automations can't skip the queue; the rule lives in the domain, not in the UI." },
      { title: "Postgres as the queue", text: "FOR UPDATE SKIP LOCKED lets several workers share the work without a separate queue service." },
      { title: "AI behind a port", text: "Claude, ChatGPT, Gemini or any OpenAI-compatible service, chosen per task and per account; a credit system tracks usage." },
      { title: "Tenants apart", text: "Every read and write carries the workspace; one team never sees another's accounts or data." },
      { title: "Two languages from day one", text: "Panel, emails and the marketing site in Turkish and English; a check fails the build on a missing message." },
      { title: "One-push release", text: "A push to main deploys, runs a health check and rolls back automatically if it fails." },
    ],
    sample: {
      filename: "src/modules/publishing/application/system/publish-due-posts.ts",
      caption:
        "The worker step that publishes posts that are due (shortened, comments translated). Claiming with row locks means a post is never published twice.",
      code: PUBLISH_DUE_SOURCE,
    },
    stack: STACK,
  },

  workflow: {
    headline: [
      { text: "Built with AI agents,", tone: "accent" },
      { text: "under human review." },
    ],
    intro:
      "izly app is the largest product from my setup where I run AI agents like a team: 334 commits in a month. Product decisions, architecture and every release stay with me; the agents build module by module in parallel.",
    steps: [
      { title: "A rule book for the agents", text: "Architecture, module duties, naming and brand rules are written in the repository. An agent reads the relevant part instead of guessing." },
      { title: "Seen with real-looking data", text: "A separate demo database with sample accounts and posts; every screen is checked in a real browser before it ships." },
      { title: "Built for agents, by agents", text: "The MCP server was designed with the same agents that use it, so the tools say exactly what they do." },
      { title: "Safe releases", text: "Type checks, lint, message checks and a migration test on every branch; deploys roll back on a failed health check." },
    ],
  },

  roadmap: {
    done: [
      "app.izly.com.tr is live, with early-access sign-up",
      "Multi-account publishing to Instagram and YouTube",
      "Approval queue, comment inbox, Instagram DMs",
      "Flow-based automations and a Telegram bot",
      "MCP server with 94 tools for AI agents",
      "AI reports, reel analysis and Meta ads",
    ],
    next: [
      "Online payments for the monthly plans",
      "TikTok support",
      "An automated test suite for the critical flows",
      "Open sign-up after early access",
    ],
    note: "izly app is a closed-source SaaS; the code lives in a private repository. It is live at app.izly.com.tr with a 7-day trial and early access by invitation. Plans are billed monthly; online payment is not connected yet. The screenshots come from a demo workspace with sample data.",
  },

  cta: {
    title: "Got a SaaS idea?",
    text: "I build multi-tenant web apps with AI features, integrations and automation, from the idea to a live product. Let's talk about your idea in 15 minutes.",
  },

  teaser: {
    kicker: "Featured web app",
    text: "A social media panel for Instagram and YouTube: plan, publish, answer and report in one place, with AI agents that always wait for your approval. Live at app.izly.com.tr.",
    ctaLabel: "Explore the panel",
    phones: [
      { image: { ...SHOTS.en.home, alt: "izly app dashboard" }, caption: "Dashboard" },
      { image: { ...SHOTS.en.flow, alt: "izly app automation editor" }, caption: "Automations" },
      { image: { ...SHOTS.en.schedule, alt: "izly app posts week view" }, caption: "Posts" },
    ],
  },

  seo: {
    title: "izly app: Instagram and YouTube panel with approved publishing for AI agents",
    description:
      "A social media panel for Instagram and YouTube: multi-account publishing, approval queue, comment and DM inbox, flow automations, Meta ads and AI reports. Its MCP server lets AI agents work in the panel, always behind your approval.",
    keywords: [
      "izly app",
      "social media panel",
      "Instagram scheduling",
      "YouTube scheduling",
      "MCP server",
      "AI agent social media",
      "SaaS development",
      "Next.js SaaS",
    ],
  },
};

export default izlyAppEn;
