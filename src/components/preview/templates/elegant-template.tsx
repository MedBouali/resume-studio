import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function ElegantTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;
  const personalInfo = data.personalInfo;

  return (
    <div className="flex flex-col gap-7 font-serif">
      {!hiddenSections.includes("personal") && (
        <header className="relative flex flex-col items-center pb-6 text-center">
          <ResumeProfilePicture
            personalInfo={personalInfo}
            appearance={appearance}
          />
          <p
            className="resume-small-text mb-2 uppercase tracking-[0.3em]"
            style={{ color: appearance.accentColor }}
          >
            Curriculum Vitae
          </p>
          <h1
            className="resume-large-text font-normal tracking-wide"
            style={{ color: appearance.headingColor }}
          >
            {personalInfo.fullName || "Your Name"}
          </h1>
          {personalInfo.jobTitle && (
            <p className="resume-body-text mt-2 italic">
              {personalInfo.jobTitle}
            </p>
          )}
          <div className="resume-small-text resume-muted-text mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1">
            {[
              personalInfo.email,
              personalInfo.phone,
              personalInfo.location,
              personalInfo.website,
              personalInfo.linkedIn,
            ]
              .filter(Boolean)
              .map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
          </div>
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 h-px w-16 -translate-x-1/2"
            style={{ backgroundColor: appearance.accentColor }}
          />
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
