import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function CorporateTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;
  const personalInfo = data.personalInfo;

  return (
    <div className="flex flex-col gap-[var(--resume-section-spacing)]">
      {!hiddenSections.includes("personal") && (
        <header
          className="flex flex-col gap-1 p-6"
          style={{
            backgroundColor: appearance.headingColor,
            color: appearance.backgroundColor,
            borderRadius: appearance.personalInfoBorderRadius,
          }}
        >
          <ResumeProfilePicture
            personalInfo={personalInfo}
            appearance={appearance}
          />
          <p className="resume-small-text font-semibold uppercase tracking-[0.22em] opacity-70">
            Professional Profile
          </p>
          <h1 className="resume-large-text mt-1 font-bold tracking-tight">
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
          <div className="resume-small-text mt-3 flex flex-wrap gap-x-4 gap-y-1 opacity-80">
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
      <div className="resume-sections">
        <TemplateSections resume={resume} />
      </div>
    </div>
  );
}
