import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function NordicTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;
  const personalInfo = data.personalInfo;

  return (
    <div className="flex flex-col gap-8">
      {!hiddenSections.includes("personal") && (
        <header
          className="border-y py-6"
          style={{ borderColor: `${appearance.accentColor}66` }}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
            <div>
              <p
                className="resume-small-text mb-3 font-semibold uppercase tracking-[0.24em]"
                style={{ color: appearance.accentColor }}
              >
                Profile / {personalInfo.location || "Based anywhere"}
              </p>
              <h1
                className="resume-large-text font-light leading-tight tracking-tight"
                style={{ color: appearance.headingColor }}
              >
                {personalInfo.fullName || "Your Name"}
              </h1>
              {personalInfo.jobTitle && (
                <p className="resume-body-text mt-2 font-medium">
                  {personalInfo.jobTitle}
                </p>
              )}
            </div>
            <ResumeProfilePicture
              personalInfo={personalInfo}
              appearance={appearance}
            />
          </div>
          <div className="resume-small-text resume-muted-text mt-5 grid grid-cols-2 gap-x-5 gap-y-1 border-t pt-3">
            {[
              personalInfo.email,
              personalInfo.phone,
              personalInfo.website,
              personalInfo.linkedIn,
              personalInfo.github,
            ]
              .filter(Boolean)
              .map((item, index) => (
                <span key={`${item}-${index}`} className="truncate">
                  {item}
                </span>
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
