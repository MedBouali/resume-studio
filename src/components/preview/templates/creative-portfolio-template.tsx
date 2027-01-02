import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function CreativePortfolioTemplate({ resume }: ResumeTemplateProps) {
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
          className="relative isolate overflow-hidden p-6"
          style={{
            backgroundColor: appearance.primaryColor,
            color: appearance.backgroundColor,
            borderRadius: appearance.personalInfoBorderRadius,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-16 z-0 size-52 rotate-12 border-[24px] opacity-20"
            style={{ borderColor: appearance.accentColor }}
          />
          <div className="relative z-10 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
            <div className="min-w-0">
              <p
                className="resume-small-text mb-4 font-semibold uppercase tracking-[0.24em]"
                style={{ color: appearance.accentColor }}
              >
                Selected work &amp; profile
              </p>
              <h1 className="resume-large-text break-words font-black leading-[0.95] tracking-tight">
                {personalInfo.fullName || "Your Name"}
              </h1>
              {personalInfo.jobTitle && (
                <p className="resume-body-text mt-3 font-medium opacity-90">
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
            <div className="resume-small-text relative z-10 mt-6 flex flex-wrap gap-x-4 gap-y-1 border-t pt-3 opacity-90">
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
