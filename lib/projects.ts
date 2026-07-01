export type Project = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  color: string;
  metric: string;
  metricLabel: string;
  icon: "receipt" | "bot" | "boxes" | "mail" | "chat";
};

// One source of truth powers both the portfolio cards and every project route.
export const projects: Project[] = [
  {
    slug: "invoiceflow-saas",
    name: "InvoiceFlow SaaS",
    category: "Fintech SaaS Platform",
    shortDescription: "A streamlined invoicing platform that helps growing teams create, track, and collect payments without operational friction.",
    problem: "Small businesses were losing time to scattered spreadsheets, manual payment reminders, and poor visibility into outstanding invoices.",
    solution: "We designed a focused financial workspace that brings invoice creation, automated reminders, payment status, and revenue reporting into one clear system.",
    features: ["Custom invoice builder", "Automated payment reminders", "Revenue and cash-flow analytics", "Role-based team access", "Recurring billing workflows", "Client payment portal"],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS", "Docker"],
    color: "from-[#5b45f5] to-[#8d7aff]",
    metric: "3.2×",
    metricLabel: "faster payments",
    icon: "receipt",
  },
  {
    slug: "leadscout-ai",
    name: "LeadScout AI",
    category: "AI Sales Automation",
    shortDescription: "An AI-powered prospecting engine that researches, qualifies, and organizes high-fit leads for modern sales teams.",
    problem: "Sales representatives were spending more time researching prospects and cleaning data than building valuable customer relationships.",
    solution: "We built an intelligent lead pipeline that enriches company data, scores opportunities, and generates contextual outreach insights automatically.",
    features: ["AI lead qualification", "Business data enrichment", "Smart prospect scoring", "CRM synchronization", "Personalized outreach insights", "Campaign performance dashboard"],
    techStack: ["Next.js", "Python", "OpenAI API", "FastAPI", "PostgreSQL", "Docker"],
    color: "from-[#b9ee45] to-[#6cae1f]",
    metric: "42h",
    metricLabel: "saved every week",
    icon: "bot",
  },
  {
    slug: "shoe-customizer",
    name: "Shoe Customizer",
    category: "Interactive 3D Commerce",
    shortDescription: "An immersive product customizer that lets shoppers personalize footwear and preview every choice in real time.",
    problem: "Customers struggled to visualize custom products before ordering, causing lower confidence, weaker engagement, and avoidable returns.",
    solution: "We created a responsive 3D commerce experience with instant material, color, and component updates alongside a frictionless purchase flow.",
    features: ["Real-time 3D preview", "Color and material controls", "Dynamic product pricing", "Saved configurations", "Mobile-optimized interactions", "Commerce checkout integration"],
    techStack: ["React", "Three.js", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
    color: "from-[#f05b3f] to-[#ff9a52]",
    metric: "+68%",
    metricLabel: "engagement",
    icon: "boxes",
  },
  {
    slug: "email-verification-platform",
    name: "Email Verification Platform",
    category: "Data Quality SaaS",
    shortDescription: "A high-volume verification platform that helps marketing teams protect sender reputation and improve campaign delivery.",
    problem: "Invalid and risky email data was increasing bounce rates, wasting campaign budget, and damaging sender reputation.",
    solution: "We engineered a scalable verification pipeline with bulk processing, risk classification, usage controls, and actionable delivery reports.",
    features: ["Single and bulk verification", "Disposable email detection", "Risk and deliverability scoring", "CSV import and export", "Usage and billing dashboard", "Developer-friendly API"],
    techStack: ["Next.js", "Express", "PostgreSQL", "Redis", "Stripe", "Docker"],
    color: "from-[#19a4ad] to-[#63dfd0]",
    metric: "99.7%",
    metricLabel: "delivery accuracy",
    icon: "mail",
  },
  {
    slug: "university-ai-chatbot",
    name: "University AI Chatbot",
    category: "AI Student Assistant",
    shortDescription: "A responsive campus assistant that gives students accurate answers about admissions, programs, deadlines, and university services.",
    problem: "Support teams were overwhelmed by repetitive questions while students waited too long for important, time-sensitive information.",
    solution: "We developed a university-trained AI assistant with source-aware responses, guided journeys, escalation paths, and insight reporting for administrators.",
    features: ["University knowledge integration", "Context-aware conversations", "Admissions guidance", "Human support escalation", "Conversation analytics", "Multilingual-ready architecture"],
    techStack: ["Next.js", "Python", "OpenAI API", "Firebase", "PostgreSQL", "Tailwind CSS"],
    color: "from-[#ba42d4] to-[#6d4ef5]",
    metric: "24/7",
    metricLabel: "student support",
    icon: "chat",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
