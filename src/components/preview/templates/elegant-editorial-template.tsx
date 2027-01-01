import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function ElegantEditorialTemplate({ resume }: ResumeTemplateProps) {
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
          className="border-y py-6"
          style={{ borderColor: `${appearance.accentColor}70` }}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6">
            <div className="min-w-0">
              <p
                className="resume-small-text mb-3 font-semibold uppercase tracking-[0.24em]"
                style={{ color: appearance.accentColor }}
              >
                Curriculum Vitae
              </p>
              <h1
                className="resume-large-text font-normal leading-tight tracking-wide"
                style={{ color: appearance.headingColor }}
              >
                {personalInfo.fullName || "Your Name"}
              </h1>
              {personalInfo.jobTitle && (
                <p className="resume-body-text mt-2 italic">
                  {personalInfo.jobTitle}
                </p>
              )}
            </div>
            <ResumeProfilePicture
              personalInfo={personalInfo}
              appearance={appearance}
            />
          </div>
          {contactItems.length > 0 && (
            <div
              className="resume-small-text resume-muted-text mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t pt-3"
              style={{ borderColor: `${appearance.accentColor}50` }}
            >
              {contactItems.map((item, index) => (
                <span key={`${item}-${index}`} className="break-words">
                  {item}
                </span>
              ))}
            </div>
          )}
        </header>
      )}
      <div className="resume-sections">
        <TemplateSections resume={resume} />
      </div>
    </div>
  );
}
