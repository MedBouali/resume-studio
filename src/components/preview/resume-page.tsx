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
      className="resume-page mx-auto min-h-[297mm] w-full max-w-[210mm] shadow-xl print:min-h-0 print:max-w-none print:shadow-none"
      style={appearanceStyles}
    >
      <TemplateComponent resume={resume} />
    </article>
  );
}
