import type { CSSProperties } from "react";
import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function CompactTemplate({ resume }: ResumeTemplateProps) {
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
    <div
      className="flex flex-col gap-[var(--resume-section-spacing)]"
      style={
        {
          "--resume-section-spacing": `${appearance.sectionSpacing * 0.78}px`,
          "--resume-heading-spacing": `${appearance.headingSpacing * 0.8}px`,
        } as CSSProperties
      }
    >
      {!hiddenSections.includes("personal") && (
        <header
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-b-2 pb-4"
          style={{ borderColor: appearance.accentColor }}
        >
          <div className="min-w-0">
            <h1
              className="resume-large-text break-words font-bold leading-tight"
              style={{ color: appearance.headingColor }}
            >
              {personalInfo.fullName || "Your Name"}
            </h1>
            {personalInfo.jobTitle && (
              <p
                className="resume-body-text mt-1 font-medium"
                style={{ color: appearance.accentColor }}
              >
                {personalInfo.jobTitle}
              </p>
            )}
          </div>
          <ResumeProfilePicture
            personalInfo={personalInfo}
            appearance={appearance}
          />
          {contactItems.length > 0 && (
            <div className="resume-small-text resume-muted-text col-span-2 mt-3 grid grid-cols-2 gap-x-4 gap-y-1 border-t pt-2">
              {contactItems.map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="min-w-0 break-words"
                >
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
