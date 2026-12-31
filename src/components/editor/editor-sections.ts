import {
  Award,
  BriefcaseBusiness,
  FileText,
  FolderKanban,
  GraduationCap,
  Languages,
  Palette,
  Settings2,
  UserRound,
  Wrench,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface EditorSection {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
}

export const editorSections: EditorSection[] = [
  {
    id: "personal",
    label: "Personal Information",
    icon: UserRound,
    description: "Add your contact details and personal information.",
  },
  {
    id: "summary",
    label: "Professional Summary",
    icon: FileText,
    description: "Introduce yourself with a compelling professional summary.",
  },
  {
    id: "experience",
    label: "Work Experience",
    icon: BriefcaseBusiness,
    description: "Showcase your professional experience and achievements.",
  },
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
    description: "Add your academic background and qualifications.",
  },
  {
    id: "skills",
    label: "Skills",
    icon: Wrench,
    description: "Highlight the skills relevant to your career.",
  },
  {
    id: "languages",
    label: "Languages",
    icon: Languages,
    description: "List the languages you speak.",
  },
  {
    id: "projects",
    label: "Projects",
    icon: FolderKanban,
    description: "Highlight projects that demonstrate your abilities.",
  },
  {
    id: "certifications",
    label: "Certifications",
    icon: Award,
    description: "Add professional certifications and licenses.",
  },
  {
    id: "additional",
    label: "Additional Information",
    icon: Settings2,
    description: "Include any other relevant information.",
  },
  {
    id: "appearance",
    label: "Design & Appearance",
    icon: Palette,
    description: "Customize your resume template and visual appearance.",
  },
];
