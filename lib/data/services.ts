import {
  BarChart3,
  Bot,
  BrainCircuit,
  Megaphone,
  Rocket,
  SearchCheck,
  Share2,
  Workflow
} from "lucide-react";

export const expertise = [
  { title: "AI Marketing Strategy", description: "Position AI as a practical growth engine across acquisition, conversion, and retention.", icon: BrainCircuit },
  { title: "Marketing Automation", description: "Design smarter journeys that nurture leads and reduce repetitive campaign work.", icon: Workflow },
  { title: "AI Content Marketing", description: "Build scalable content systems powered by research, prompts, and editorial quality.", icon: Bot },
  { title: "AI SEO", description: "Use AI-assisted research and optimization to improve organic visibility.", icon: SearchCheck },
  { title: "Growth Marketing", description: "Test channels, offers, and funnels with data-driven decision making.", icon: Rocket },
  { title: "Digital Transformation", description: "Help teams adopt modern AI workflows without losing brand clarity.", icon: BarChart3 }
];

export const services = [
  {
    slug: "ai-marketing-consulting",
    title: "AI Marketing Consulting",
    description: "Create practical AI-powered marketing strategies for smarter campaigns and measurable business growth.",
    icon: BrainCircuit,
    benefits: ["AI growth roadmap", "Campaign intelligence", "Team workflow guidance"],
    problems: ["Unclear AI adoption path", "Manual marketing decisions", "Disconnected campaign planning"],
    tools: ["ChatGPT", "Claude", "Google Analytics", "CRM systems", "Prompt libraries"],
    process: ["Audit goals and current marketing", "Map AI use cases", "Build strategy and workflows", "Review metrics and optimize"],
    faqs: [
      { question: "Is this suitable for small businesses?", answer: "Yes. The strategy is sized around your goals, budget, and team capacity." },
      { question: "Do I need existing AI tools?", answer: "No. The engagement can recommend the right starting stack." }
    ]
  },
  {
    slug: "ai-content-marketing",
    title: "AI Content Marketing",
    description: "Develop scalable AI-assisted content systems for blogs, social content, campaigns, and brand storytelling.",
    icon: Bot,
    benefits: ["Content calendar", "Prompt systems", "Faster publishing workflow"],
    problems: ["Slow content production", "Inconsistent messaging", "Weak topic research"],
    tools: ["ChatGPT", "Notion", "Canva", "SEO tools", "Content briefs"],
    process: ["Define audience and topics", "Create editorial prompts", "Build content workflow", "Measure reach and engagement"],
    faqs: [
      { question: "Will the content sound human?", answer: "Yes. AI supports research and drafting while editorial review keeps the voice authentic." },
      { question: "Can this support SEO?", answer: "Yes. Content plans can include keyword mapping and search intent." }
    ]
  },
  {
    slug: "marketing-automation",
    title: "Marketing Automation",
    description: "Automate customer journeys, lead nurturing, follow-ups, and campaign workflows with smart systems.",
    icon: Workflow,
    benefits: ["Lead nurturing", "Reduced manual work", "Better response timing"],
    problems: ["Missed follow-ups", "Manual lead tracking", "Low conversion consistency"],
    tools: ["HubSpot", "Mailchimp", "Zapier", "CRM systems", "Forms"],
    process: ["Map customer journey", "Design automation logic", "Connect tools", "Test and refine"],
    faqs: [
      { question: "Can existing tools be used?", answer: "Usually yes. The first step is reviewing your current stack." },
      { question: "Will automation feel robotic?", answer: "No. Good automation uses segmentation, timing, and personalized messaging." }
    ]
  },
  {
    slug: "ai-seo-strategy",
    title: "AI SEO Strategy",
    description: "Improve search visibility with AI-assisted research, technical planning, content optimization, and reporting.",
    icon: SearchCheck,
    benefits: ["Keyword strategy", "Content optimization", "Search visibility roadmap"],
    problems: ["Low organic traffic", "Weak content structure", "Unclear ranking opportunities"],
    tools: ["Google Search Console", "Analytics", "AI research tools", "SEO crawlers", "Keyword planners"],
    process: ["Audit visibility", "Research opportunities", "Optimize pages", "Track ranking and traffic"],
    faqs: [
      { question: "Is AI SEO safe?", answer: "Yes when it supports quality research, structure, and human-edited content." },
      { question: "How soon can results appear?", answer: "Some improvements are quick, while meaningful organic growth usually compounds over months." }
    ]
  },
  {
    slug: "social-media-ai-marketing",
    title: "Social Media AI Marketing",
    description: "Create intelligent social media growth strategies using AI-assisted planning, content, and performance learning.",
    icon: Share2,
    benefits: ["Campaign ideas", "Posting systems", "Audience insights"],
    problems: ["Inconsistent posting", "Low engagement", "No repeatable content process"],
    tools: ["AI content tools", "Canva", "Meta tools", "LinkedIn", "Scheduling platforms"],
    process: ["Clarify positioning", "Create content pillars", "Build posting workflow", "Review analytics"],
    faqs: [
      { question: "Which platforms are supported?", answer: "The strategy can cover LinkedIn, Facebook, Instagram, YouTube, or the channels most relevant to you." },
      { question: "Can this include paid ads?", answer: "Yes. Paid and organic strategies can work together." }
    ]
  },
  {
    slug: "business-growth-consulting",
    title: "Business Growth Consulting",
    description: "Develop data-driven growth plans that connect offers, funnels, channels, and AI-enabled operations.",
    icon: Rocket,
    benefits: ["Growth roadmap", "Funnel improvements", "Better decision systems"],
    problems: ["Flat revenue", "Unclear priorities", "Poor funnel visibility"],
    tools: ["Analytics dashboards", "CRM", "Automation tools", "AI assistants", "Ad platforms"],
    process: ["Assess business model", "Find growth constraints", "Prioritize experiments", "Optimize winning systems"],
    faqs: [
      { question: "Is this marketing or business strategy?", answer: "It connects both, focusing on the growth levers that marketing can influence." },
      { question: "Do you work with teams?", answer: "Yes. The work can include leadership guidance and team enablement." }
    ]
  }
];

export type Service = (typeof services)[number];

export const serviceIconMap = {
  ai: BrainCircuit,
  content: Bot,
  automation: Workflow,
  seo: SearchCheck,
  social: Megaphone,
  growth: Rocket
};
