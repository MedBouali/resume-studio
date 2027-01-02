import type { ResumeTemplateProps } from "./template-types";
import { ResumeHeader } from "../resume-header";
import { TemplateSections } from "./template-sections";

export function TimelineTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;

  return (
    <div className="flex flex-col gap-[var(--resume-section-spacing)]">
      {!hiddenSections.includes("personal") && (
        <div className="space-y-3" data-resume-profile-header="">
          <p
            className="resume-small-text font-semibold uppercase tracking-[0.22em]"
            style={{ color: appearance.accentColor }}
          >
            Career journey
          </p>
          <ResumeHeader
            personalInfo={data.personalInfo}
            headingColor={appearance.headingColor}
            accentColor={appearance.accentColor}
            appearance={appearance}
          />
        </div>
      )}
      <div className="resume-sections">
        <TemplateSections resume={resume} variant="timeline" />
      </div>
    </div>
  );
}
