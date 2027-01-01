import type { ResumeTemplateProps } from "./template-types";
import { ResumeHeader } from "../resume-header";
import { TemplateSections } from "./template-sections";

export function TimelineTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;

  return (
    <div className="flex flex-col gap-7">
      {!hiddenSections.includes("personal") && (
        <div className="space-y-3">
          <p
            className="text-[0.68em] font-semibold uppercase tracking-[0.22em]"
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
      <div
        className="resume-sections"
        data-layout={appearance.columnLayout}
      >
        <TemplateSections resume={resume} variant="timeline" />
      </div>
    </div>
  );
}
