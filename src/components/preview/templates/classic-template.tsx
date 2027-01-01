import type { ResumeTemplateProps } from "./template-types";
import { TemplateSections } from "./template-sections";
import { ResumeProfilePicture } from "../resume-profile-picture";

export function ClassicTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;

  return (
    <div className="flex flex-col gap-[var(--resume-section-spacing)]">
      {!hiddenSections.includes("personal") && (
        <header
          className="flex flex-col border-b-2 pb-4 text-center"
          style={{ borderColor: appearance.headingColor }}
        >
          <ResumeProfilePicture
            personalInfo={data.personalInfo}
            appearance={appearance}
          />

          <h1
            className="resume-large-text font-bold uppercase tracking-wide"
            style={{ color: appearance.headingColor }}
          >
            {data.personalInfo.fullName || "Your Name"}
          </h1>

          {data.personalInfo.jobTitle && (
            <p className="resume-body-text mt-2 italic">
              {data.personalInfo.jobTitle}
            </p>
          )}

          <div className="resume-small-text mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1">
            {[
              data.personalInfo.email,
              data.personalInfo.phone,
              data.personalInfo.location,
              data.personalInfo.website,
              data.personalInfo.linkedIn,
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
