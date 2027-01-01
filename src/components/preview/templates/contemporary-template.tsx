import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function ContemporaryTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;
  const personalInfo = data.personalInfo;
  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.website,
    personalInfo.linkedIn,
    personalInfo.github,
  ].filter(Boolean);

  return (
    <div className="flex flex-col gap-[var(--resume-section-spacing)]">
      {!hiddenSections.includes("personal") && (
        <header
          className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,0.7fr)] gap-5 border-b pb-5"
          style={{ borderColor: `${appearance.accentColor}70` }}
        >
          <div className="min-w-0 border-l-4 pl-5">
            <p
              className="resume-small-text mb-3 font-semibold uppercase tracking-[0.2em]"
              style={{ color: appearance.accentColor }}
            >
              Profile
            </p>
            <h1
              className="resume-large-text break-words font-semibold leading-[1.05] tracking-tight"
              style={{ color: appearance.headingColor }}
            >
              {personalInfo.fullName || "Your Name"}
            </h1>
            {personalInfo.jobTitle && (
              <p className="resume-body-text mt-2">
                {personalInfo.jobTitle}
              </p>
            )}
          </div>
          <div
            className="flex min-w-0 flex-col items-start justify-between gap-3 border-l pl-4"
            style={{ borderColor: appearance.accentColor }}
          >
            <ResumeProfilePicture
              personalInfo={personalInfo}
              appearance={appearance}
            />
            {contactItems.length > 0 && (
              <div className="resume-small-text resume-muted-text flex min-w-0 flex-col gap-1 break-words">
                {contactItems.map((item, index) => (
                  <span key={`${item}-${index}`}>{item}</span>
                ))}
              </div>
            )}
          </div>
        </header>
      )}
      <div className="resume-sections">
        <TemplateSections resume={resume} />
      </div>
    </div>
  );
}
