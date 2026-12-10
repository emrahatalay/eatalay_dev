import type { Capability } from "../../../../domain/entities";

const automation: Capability = {
  id: "automation",
  slug: "ai-automation",
  shortTitle: "AI automation",
  title: { lead: "AI", accent: "Automation" },
  hero: {
    eyebrow: "Agents, integrations, MCP",
    title: "AI automation and agent integration",
    slogan: "Agents do the busywork, you have the final say.",
    summary:
      "I automate repetitive workflows with AI agents and integrations. The agent drafts, classifies and reports; steps that cannot be undone, such as publishing, sending or paying, always go through human approval.",
    visual: { kind: "project" },
  },
  deliverables: [
    {
      title: "Flow-based automations",
      text: "Flows that start from a trigger, branch on conditions and hand work to tools such as a CRM, email, Slack or Telegram.",
    },
    {
      title: "An MCP server for your product",
      text: "Servers that let Claude and similar agents work in your product through scoped tools, logging every call.",
    },
    {
      title: "Approval queue",
      text: "Every piece of content or action an agent prepares waits until someone on the team approves it, with a record of who approved what.",
    },
    {
      title: "Reply drafts and reports",
      text: "AI reply drafts for comments and messages, and regular reports and summaries generated from your data.",
    },
    {
      title: "Script and data jobs",
      text: "Collecting, transforming and moving data between systems with Python and n8n.",
    },
  ],
  proof: [
    {
      projectSlug: "izly-app",
      note: "Flow-based automations, a Telegram bot, AI reply drafts and reports in a social media panel. Its MCP server with 94 tools lets agents draft posts, read insights and answer comments, all waiting in the approval queue.",
    },
  ],
  approach: [
    {
      title: "Write the process down first",
      text: "Before automating, the current workflow is mapped step by step, and together we decide which steps go to an agent and which stay with people.",
    },
    {
      title: "Least privilege",
      text: "An agent only reaches the tools its job needs; it never sees storage keys, and uploads go through short-lived, single-use links.",
    },
    {
      title: "Audit log",
      text: "Every call is recorded with the person and the key behind it, so the source of a mistake can be traced later.",
    },
    {
      title: "Designed together with agents",
      text: "Tool names and descriptions are written by trying them with the agents that will use them, so the agent never has to guess.",
    },
  ],
  stack: ["LLM agents", "MCP", "Claude · ChatGPT · Gemini", "n8n", "Python", "TypeScript", "PostgreSQL"],
  faqs: [
    {
      id: "what-to-automate",
      question: "Which tasks are a good fit for automation?",
      answer:
        "Repetitive tasks with rules you can describe and results you can check: sorting requests, drafting replies, producing reports, moving data between systems.",
    },
    {
      id: "control",
      question: "What happens if the agent gets something wrong?",
      answer:
        "Steps that cannot be undone never run without human approval. The agent prepares a draft and leaves it in the approval queue, and every call goes into the audit log.",
    },
    {
      id: "mcp",
      question: "What is MCP, and why does it matter?",
      answer:
        "The Model Context Protocol gives AI agents a standard way to use a product's tools. Once your product has an MCP server, agents such as Claude can work with it directly.",
    },
    {
      id: "data",
      question: "Is our data sent to AI services?",
      answer:
        "Only as much as the job needs. Which data goes to which model is decided during design; sensitive fields are masked or handled by local models.",
    },
    {
      id: "tools",
      question: "Does it work with the tools we already use?",
      answer:
        "Usually, yes. Tools with an API or webhooks connect to the flow; for those without, a script or middleware layer is written.",
    },
  ],
  card: {
    text: "AI agents working through flow automations, MCP servers and an approval queue; steps that cannot be undone stay with people.",
  },
  seo: {
    title: "AI Automation and AI Agents · Emrah Atalay",
    description:
      "Automating repetitive work with AI agents, MCP servers and flow automations. Set up safely with an approval queue, an audit log and least-privilege access.",
    keywords: ["AI automation", "AI agents", "MCP server development", "workflow automation", "n8n automation", "LLM integration"],
  },
};

export default automation;
