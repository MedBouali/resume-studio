import type { ResumeTemplate } from "@/types/resume";

export const RESUME_TEMPLATE_CATEGORIES = [
  "Professional",
  "Creative",
  "Specialized",
] as const;

export type ResumeTemplateCategory =
  (typeof RESUME_TEMPLATE_CATEGORIES)[number];

export interface ResumeTemplateConfig {
  id: ResumeTemplate;
  name: string;
  description: string;
  category: ResumeTemplateCategory;
  recommended?: boolean;
}

export const RESUME_TEMPLATES = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean typography with balanced spacing.",
    category: "Professional",
    recommended: true,
  },
  {
    id: "corporate",
    name: "Corporate",
    description:
      "A confident business profile with a structured executive header.",
    category: "Professional",
  },
  {
    id: "executive",
    name: "Executive",
    description: "Refined presentation for senior professionals.",
    category: "Professional",
  },
  {
    id: "nordic",
    name: "Nordic",
    description: "Airy Scandinavian typography with quiet, considered details.",
    category: "Professional",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional formatting for established industries.",
    category: "Professional",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Simple design with generous whitespace.",
    category: "Professional",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Expressive styling with stronger color accents.",
    category: "Creative",
  },
  {
    id: "bold",
    name: "Bold",
    description: "A high-impact nameplate and confident, modern hierarchy.",
    category: "Creative",
  },
  {
    id: "elegant",
    name: "Elegant Classic",
    description: "Centered serif typography and a graceful editorial touch.",
    category: "Creative",
  },
  {
    id: "elegant-editorial",
    name: "Elegant",
    description: "Editorial typography and precise, understated detail.",
    category: "Professional",
  },
  {
    id: "professional",
    name: "Professional",
    description: "A disciplined corporate layout with a confident nameplate.",
    category: "Professional",
  },
  {
    id: "modern-sidebar",
    name: "Modern Sidebar",
    description: "A deep-color profile rail balances a crisp career timeline.",
    category: "Professional",
  },
  {
    id: "creative-portfolio",
    name: "Creative Portfolio",
    description: "Expressive typography and an art-directed portfolio header.",
    category: "Creative",
  },
  {
    id: "compact",
    name: "Compact",
    description: "A tightly composed layout that makes room for more detail.",
    category: "Professional",
  },
  {
    id: "contemporary",
    name: "Contemporary",
    description: "Asymmetric composition with modern, restrained color.",
    category: "Creative",
  },
  {
    id: "timeline",
    name: "Timeline",
    description: "A visual career path that connects roles and milestones.",
    category: "Creative",
  },
  {
    id: "tech-pro",
    name: "Tech Pro",
    description: "Compact, code-inspired styling for technical careers.",
    category: "Specialized",
  },
  {
    id: "academic",
    name: "Academic",
    description: "A formal CV presentation for research and education careers.",
    category: "Specialized",
  },
  {
    id: "two-column",
    name: "Two Column",
    description: "Compact sidebar alongside career history.",
    category: "Specialized",
  },
  {
    id: "professional-sidebar",
    name: "Professional Sidebar",
    description: "A compact profile rail paired with a clear career narrative.",
    category: "Specialized",
  },
] satisfies ResumeTemplateConfig[];
