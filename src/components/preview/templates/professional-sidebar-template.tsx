import type { ResumeTemplateProps } from "./template-types";
import { SIDEBAR_SECTIONS, MAIN_SECTIONS } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function ProfessionalSidebarTemplate({
  resume,
}: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;
  const personalInfo = data.personalInfo;

  return (
    <div className="grid grid-cols-[minmax(0,0.78fr)_minmax(0,1.55fr)] gap-6">
      <aside
        className="flex min-w-0 flex-col gap-6 border-r pr-4"
        style={{ borderColor: appearance.accentColor }}
      >
        {!hiddenSections.includes("personal") && (
          <header className="flex flex-col gap-2">
            <ResumeProfilePicture
              personalInfo={personalInfo}
              appearance={appearance}
            />
            <h1
              className="resume-large-text font-bold leading-tight"
              style={{ color: appearance.headingColor }}
            >
              {personalInfo.fullName || "Your Name"}
            </h1>
            {personalInfo.jobTitle && (
              <p
                className="resume-body-text font-medium"
                style={{ color: appearance.accentColor }}
              >
                {personalInfo.jobTitle}
              </p>
            )}
            <div className="resume-small-text resume-muted-text mt-2 flex flex-col gap-1 break-words">
              {[
                personalInfo.email,
                personalInfo.phone,
                personalInfo.location,
                personalInfo.website,
                personalInfo.linkedIn,
                personalInfo.github,
              ]
                .filter(Boolean)
                .map((item, index) => (
                  <span key={`${item}-${index}`}>{item}</span>
                ))}
            </div>
          </header>
        )}
        <div
          className="resume-sections"
          data-layout={appearance.columnLayout}
        >
          <TemplateSections resume={resume} sections={SIDEBAR_SECTIONS} />
        </div>
      </aside>
      <main
        className="resume-sections min-w-0"
        data-layout={appearance.columnLayout}
      >
        <TemplateSections resume={resume} sections={MAIN_SECTIONS} />
      </main>
    </div>
  );
}
