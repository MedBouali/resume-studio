import type { ResumeTemplateProps } from "./template-types";
import { TemplateSections } from "./template-sections";
import { ResumeProfilePicture } from "../resume-profile-picture";

export function ExecutiveTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;

  return (
    <div className="flex flex-col gap-6">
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
            className="text-3xl font-bold tracking-tight"
            style={{ color: appearance.headingColor }}
          >
            {data.personalInfo.fullName || "Your Name"}
          </h1>

          {data.personalInfo.jobTitle && (
            <p
              className="mt-1 text-base font-medium"
              style={{ color: appearance.accentColor }}
            >
              {data.personalInfo.jobTitle}
            </p>
          )}

          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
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

      <div className="resume-sections" data-layout={appearance.columnLayout}>
        <TemplateSections resume={resume} />
      </div>
    </div>
  );
}
