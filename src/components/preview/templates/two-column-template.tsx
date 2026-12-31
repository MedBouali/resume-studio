import type { ResumeTemplateProps } from "./template-types";
import { MAIN_SECTIONS, SIDEBAR_SECTIONS } from "./template-types";
import { ResumeHeader } from "../resume-header";
import { TemplateSections } from "./template-sections";

export function TwoColumnTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;

  return (
    <div className="flex flex-col gap-6">
      {!hiddenSections.includes("personal") && (
        <ResumeHeader
          personalInfo={data.personalInfo}
          headingColor={appearance.headingColor}
          accentColor={appearance.accentColor}
        />
      )}

      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-6">
        <main className="flex min-w-0 flex-col gap-5">
          <TemplateSections resume={resume} sections={MAIN_SECTIONS} />
        </main>

        <aside
          className="flex min-w-0 flex-col gap-5 border-l pl-4"
          style={{ borderColor: appearance.accentColor }}
        >
          <TemplateSections resume={resume} sections={SIDEBAR_SECTIONS} />
        </aside>
      </div>
    </div>
  );
}
