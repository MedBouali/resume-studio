import type { ResumeTemplateProps } from "./template-types";
import { TemplateSections } from "./template-sections";
import { ResumeProfilePicture } from "../resume-profile-picture";

export function ExecutiveTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;

  return (
    <div className="flex flex-col gap-[var(--resume-section-spacing)]">
      {!hiddenSections.includes("personal") && (
        <header
          className="flex flex-col border-l-4 py-2 pl-5"
          style={{ borderColor: appearance.accentColor }}
        >
          <ResumeProfilePicture
            personalInfo={data.personalInfo}
            appearance={appearance}
          />

          <h1
            className="resume-large-text font-bold tracking-tight"
            style={{ color: appearance.headingColor }}
          >
            {data.personalInfo.fullName || "Your Name"}
          </h1>

          {data.personalInfo.jobTitle && (
            <p
              className="resume-body-text mt-1 font-medium"
              style={{ color: appearance.accentColor }}
            >
              {data.personalInfo.jobTitle}
            </p>
          )}

          <div className="resume-small-text resume-muted-text mt-3 flex flex-wrap gap-x-3 gap-y-1">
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
