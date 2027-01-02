import type { ResumeTemplateProps } from "./template-types";
import { TemplateSections } from "./template-sections";
import { ResumeProfilePicture } from "../resume-profile-picture";

export function CreativeTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;

  return (
    <div className="flex flex-col gap-[var(--resume-section-spacing)]">
      {!hiddenSections.includes("personal") && (
        <header
          className="flex flex-col rounded-xl p-6"
          style={{
            backgroundColor: appearance.primaryColor,
            color: appearance.backgroundColor,
            borderRadius: appearance.personalInfoBorderRadius,
          }}
        >
          <div
            className="mb-3 h-1 w-14 rounded-full"
            style={{ backgroundColor: appearance.accentColor }}
          />

          <ResumeProfilePicture
            personalInfo={data.personalInfo}
            appearance={appearance}
          />

          <h1 className="resume-large-text font-bold">
            {data.personalInfo.fullName || "Your Name"}
          </h1>

          {data.personalInfo.jobTitle && (
            <p className="resume-body-text mt-2 opacity-90">
              {data.personalInfo.jobTitle}
            </p>
          )}

          <div className="resume-small-text mt-4 flex flex-wrap gap-x-3 gap-y-1 opacity-90">
            {[
              data.personalInfo.email,
              data.personalInfo.phone,
              data.personalInfo.location,
              data.personalInfo.website,
              data.personalInfo.linkedIn,
              data.personalInfo.github,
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
