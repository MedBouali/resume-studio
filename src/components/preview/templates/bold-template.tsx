import type { ResumeTemplateProps } from "./template-types";
import { ResumeProfilePicture } from "../resume-profile-picture";
import { TemplateSections } from "./template-sections";

export function BoldTemplate({ resume }: ResumeTemplateProps) {
  const { data, appearance, hiddenSections } = resume;
  const personalInfo = data.personalInfo;

  return (
    <div className="flex flex-col gap-[var(--resume-section-spacing)]">
      {!hiddenSections.includes("personal") && (
        <header
          className="relative overflow-hidden p-7"
          style={{
            backgroundColor: appearance.primaryColor,
            color: appearance.backgroundColor,
            borderRadius: appearance.personalInfoBorderRadius,
          }}
        >
          <span
            aria-hidden="true"
            className="absolute -right-5 -top-10 size-40 rounded-full border-[18px] opacity-15"
            style={{ borderColor: appearance.accentColor }}
          />
          <ResumeProfilePicture
            personalInfo={personalInfo}
            appearance={appearance}
          />
          <p className="resume-small-text mb-2 font-semibold uppercase tracking-[0.2em] opacity-75">
            {personalInfo.jobTitle || "Professional"}
          </p>
          <h1 className="resume-large-text max-w-[80%] font-black uppercase leading-none tracking-tight">
            {personalInfo.fullName || "Your Name"}
          </h1>
          <div className="resume-small-text mt-5 flex flex-wrap gap-x-4 gap-y-1 opacity-85">
            {[
              personalInfo.email,
              personalInfo.phone,
              personalInfo.location,
              personalInfo.website,
              personalInfo.linkedIn,
              personalInfo.github,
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
