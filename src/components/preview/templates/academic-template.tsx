import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function AcademicTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;
  const personalInfo = data.personalInfo;

  return (
    <div className="flex flex-col gap-6 font-serif">
      {!hiddenSections.includes("personal") && (
        <header
          className="grid grid-cols-[1fr_auto] gap-x-4 border-b pb-5"
          style={{ borderColor: appearance.headingColor }}
        >
          <div>
            <p
              className="resume-small-text mb-2 font-semibold uppercase tracking-[0.16em]"
              style={{ color: appearance.accentColor }}
            >
              Curriculum vitae
            </p>
            <h1
              className="resume-large-text font-bold"
              style={{ color: appearance.headingColor }}
            >
              {personalInfo.fullName || "Your Name"}
            </h1>
            {personalInfo.jobTitle && (
              <p className="resume-body-text mt-1 italic">
                {personalInfo.jobTitle}
              </p>
            )}
          </div>
          <ResumeProfilePicture
            personalInfo={personalInfo}
            appearance={appearance}
          />
          <div className="resume-small-text resume-muted-text col-span-2 mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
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
        <TemplateSections resume={resume} />
      </div>
    </div>
  );
}
