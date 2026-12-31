import type { ResumeTemplate } from "@/types/resume";

export interface ResumeTemplateConfig {
  id: ResumeTemplate;
  name: string;
  description: string;
  category: "Professional" | "Creative" | "Traditional";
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
    id: "classic",
    name: "Classic",
    description: "Traditional formatting for established industries.",
    category: "Traditional",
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
    id: "executive",
    name: "Executive",
    description: "Refined presentation for senior professionals.",
    category: "Professional",
  },
  {
    id: "two-column",
    name: "Two Column",
    description: "Compact sidebar alongside career history.",
    category: "Professional",
  },
] satisfies ResumeTemplateConfig[];
