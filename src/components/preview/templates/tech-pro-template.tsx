import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function TechProTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;
  const personalInfo = data.personalInfo;

  return (
    <div className="flex flex-col gap-5 font-mono">
      {!hiddenSections.includes("personal") && (
        <header
          className="grid grid-cols-[1fr_auto] gap-x-4 border-y-2 py-5"
          style={{ borderColor: appearance.accentColor }}
        >
          <div className="min-w-0">
            <p
              className="resume-small-text mb-2 font-semibold uppercase tracking-widest"
              style={{ color: appearance.accentColor }}
            >
              &lt; engineer / builder &gt;
            </p>
            <h1
              className="resume-large-text font-bold tracking-tight"
              style={{ color: appearance.headingColor }}
            >
              {personalInfo.fullName || "Your Name"}
            </h1>
            {personalInfo.jobTitle && (
              <p className="resume-body-text mt-1">{personalInfo.jobTitle}</p>
            )}
          </div>
          <ResumeProfilePicture
            personalInfo={personalInfo}
            appearance={appearance}
          />
          <div className="resume-small-text col-span-2 mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
            {[
              personalInfo.email,
              personalInfo.phone,
              personalInfo.location,
              personalInfo.github || personalInfo.website,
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
        className="resume-sections text-[0.95em]"
        data-layout={appearance.columnLayout}
      >
        <TemplateSections resume={resume} />
      </div>
    </div>
  );
}
