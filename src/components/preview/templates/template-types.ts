import type { ResumeDocument, ResumeSectionId } from "@/types/resume";

export interface ResumeTemplateProps {
  resume: ResumeDocument;
}

export const MAIN_SECTIONS: ResumeSectionId[] = [
  "summary",
  "experience",
  "education",
  "projects",
  "certifications",
];

export const SIDEBAR_SECTIONS: ResumeSectionId[] = [
  "skills",
  "languages",
  "additional",
];
