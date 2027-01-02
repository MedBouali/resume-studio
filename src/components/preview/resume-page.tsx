import { TEMPLATE_REGISTRY } from "./templates/template-registry";
import { getResumeAppearanceStyles } from "@/lib/utils/resume-appearance";

import type { ResumeDocument } from "@/types/resume";

interface ResumePageProps {
  resume: ResumeDocument;
}

export function ResumePage({ resume }: ResumePageProps) {
  const TemplateComponent = TEMPLATE_REGISTRY[resume.template];

  const appearanceStyles = getResumeAppearanceStyles(resume.appearance);

  return (
    <article
      className="resume-page mx-auto h-[297mm] w-[210mm] shrink-0 shadow-lg"
      style={appearanceStyles}
    >
      <TemplateComponent resume={resume} />
    </article>
  );
}
