import type { ResumeTemplateProps } from "./template-types";
import { ResumeHeader } from "../resume-header";
import { TemplateSections } from "./template-sections";

export function ModernTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;

  return (
    <div className="flex flex-col gap-[var(--resume-section-spacing)]">
      {!hiddenSections.includes("personal") && (
        <ResumeHeader
          personalInfo={data.personalInfo}
          headingColor={appearance.headingColor}
          accentColor={appearance.accentColor}
          appearance={appearance}
        />
      )}

      <div className="resume-sections">
        <TemplateSections resume={resume} />
      </div>
    </div>
  );
}
