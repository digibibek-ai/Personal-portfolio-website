export const categories = ["AI Marketing", "Digital Marketing", "SEO", "Automation", "AI Tools", "Business Growth"];

export const posts = [
  {
    slug: "how-ai-changes-modern-marketing-strategy",
    title: "How AI Changes Modern Marketing Strategy",
    category: "AI Marketing",
    author: "Bibek Bhandari",
    date: "2026-02-12",
    readingTime: "6 min read",
    featured: true,
    excerpt: "AI is changing how businesses research audiences, personalize campaigns, and optimize marketing decisions.",
    content: "AI marketing works best when it is connected to business goals. Teams should start with customer insight, define useful workflows, and keep human judgment in the loop for quality and trust."
  },
  {
    slug: "building-an-ai-content-engine",
    title: "Building an AI Content Engine for Your Business",
    category: "AI Tools",
    author: "Bibek Bhandari",
    date: "2026-03-04",
    readingTime: "5 min read",
    featured: true,
    excerpt: "A repeatable AI content engine helps businesses publish faster while keeping strategy and brand voice consistent.",
    content: "A strong content engine combines audience research, topic clusters, prompt libraries, editorial review, and performance measurement."
  },
  {
    slug: "automation-that-improves-lead-conversion",
    title: "Marketing Automation That Improves Lead Conversion",
    category: "Automation",
    author: "Bibek Bhandari",
    date: "2026-04-18",
    readingTime: "7 min read",
    featured: false,
    excerpt: "Smart automation ensures every lead receives timely, relevant communication without overwhelming your team.",
    content: "The best automation starts with a clear journey map. Each message should match the customer stage and move them toward a meaningful next step."
  },
  {
    slug: "ai-seo-for-sustainable-growth",
    title: "AI SEO for Sustainable Organic Growth",
    category: "SEO",
    author: "Bibek Bhandari",
    date: "2026-05-09",
    readingTime: "6 min read",
    featured: false,
    excerpt: "AI can speed up SEO research and optimization, but sustainable results still depend on helpful content and technical clarity.",
    content: "Use AI to find opportunities, structure briefs, and improve on-page relevance. Keep quality standards high and track search performance over time."
  },
  {
    slug: "data-driven-growth-plan",
    title: "What Makes a Data-Driven Growth Plan Work",
    category: "Business Growth",
    author: "Bibek Bhandari",
    date: "2026-06-02",
    readingTime: "4 min read",
    featured: false,
    excerpt: "Growth improves when experiments, analytics, offers, and customer journeys are connected in one operating rhythm.",
    content: "A practical growth plan identifies the highest-leverage bottlenecks, runs focused experiments, and turns winning insights into repeatable systems."
  }
];

export type BlogPost = (typeof posts)[number];
