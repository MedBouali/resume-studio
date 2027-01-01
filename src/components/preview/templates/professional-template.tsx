import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function ProfessionalTemplate({ resume }: ResumeTemplateProps) {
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
          className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] gap-x-6 border-t-4 border-b py-5"
          style={{
            borderTopColor: appearance.primaryColor,
            borderBottomColor: `${appearance.accentColor}70`,
          }}
        >
          <div className="min-w-0">
            <ResumeProfilePicture
              personalInfo={personalInfo}
              appearance={appearance}
            />
            <h1
              className="resume-large-text font-bold leading-tight"
              style={{ color: appearance.headingColor }}
            >
              {personalInfo.fullName || "Your Name"}
            </h1>
            {personalInfo.jobTitle && (
              <p
                className="resume-body-text mt-1 font-semibold"
                style={{ color: appearance.accentColor }}
              >
                {personalInfo.jobTitle}
              </p>
            )}
          </div>
          {contactItems.length > 0 && (
            <address className="resume-small-text resume-muted-text flex min-w-0 flex-col justify-center gap-1 not-italic">
              {contactItems.map((item, index) => (
                <span key={`${item}-${index}`} className="break-words">
                  {item}
                </span>
              ))}
            </address>
          )}
        </header>
      )}
      <div className="resume-sections">
        <TemplateSections resume={resume} />
      </div>
    </div>
  );
}
