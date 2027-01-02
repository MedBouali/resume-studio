import type { CSSProperties } from "react";
import type { ResumeTemplateProps } from "./template-types";
import { SIDEBAR_SECTIONS, MAIN_SECTIONS } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function ModernSidebarTemplate({ resume }: ResumeTemplateProps) {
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
    <div className="grid grid-cols-[minmax(0,0.78fr)_minmax(0,1.55fr)] gap-[var(--resume-section-spacing)]">
      <aside
        className="flex min-w-0 flex-col gap-[var(--resume-section-spacing)] border-t-4 p-4"
        style={
          {
            backgroundColor: appearance.primaryColor,
            borderColor: appearance.accentColor,
            color: appearance.backgroundColor,
            borderRadius: appearance.personalInfoBorderRadius,
            "--resume-secondary-color": appearance.backgroundColor,
          } as CSSProperties
        }
      >
        {!hiddenSections.includes("personal") && (
          <header className="flex min-w-0 flex-col gap-2">
            <ResumeProfilePicture
              personalInfo={personalInfo}
              appearance={appearance}
            />
            <h1 className="resume-large-text break-words font-bold leading-tight">
              {personalInfo.fullName || "Your Name"}
            </h1>
            {personalInfo.jobTitle && (
              <p
                className="resume-body-text font-medium"
                style={{ color: appearance.accentColor }}
              >
                {personalInfo.jobTitle}
              </p>
            )}
            {contactItems.length > 0 && (
              <div className="resume-small-text mt-2 flex min-w-0 flex-col gap-1 break-words opacity-90">
                {contactItems.map((item, index) => (
                  <span key={`${item}-${index}`}>{item}</span>
                ))}
              </div>
            )}
          </header>
        )}
        <div className="resume-sections">
          <TemplateSections
            resume={resume}
            sections={SIDEBAR_SECTIONS}
            headingColor={appearance.backgroundColor}
            accentColor={appearance.accentColor}
          />
        </div>
      </aside>
      <main className="resume-sections min-w-0">
        <TemplateSections resume={resume} sections={MAIN_SECTIONS} />
      </main>
    </div>
  );
}
