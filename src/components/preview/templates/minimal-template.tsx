import type { ResumeTemplateProps } from "./template-types";
import { TemplateSections } from "./template-sections";
import { ResumeProfilePicture } from "../resume-profile-picture";

export function MinimalTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;

  return (
    <div className="flex flex-col gap-7">
      {!hiddenSections.includes("personal") && (
        <header className="flex flex-col pb-3">
          <ResumeProfilePicture
            personalInfo={data.personalInfo}
            appearance={appearance}
          />

          <h1
            className="text-3xl font-light tracking-tight"
            style={{ color: appearance.headingColor }}
          >
            {data.personalInfo.fullName || "Your Name"}
          </h1>

          {data.personalInfo.jobTitle && (
            <p className="mt-1 text-sm">{data.personalInfo.jobTitle}</p>
          )}

          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            {[
              data.personalInfo.email,
              data.personalInfo.phone,
              data.personalInfo.location,
              data.personalInfo.website,
              data.personalInfo.linkedIn,
              data.personalInfo.github,
            ]
              .filter(Boolean)
              .join("  /  ")}
          </p>
        </header>
      )}

      <div className="resume-sections" data-layout={appearance.columnLayout}>
        <TemplateSections resume={resume} />
      </div>
    </div>
  );
}
