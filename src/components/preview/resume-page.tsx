import type { CSSProperties } from "react";

import type { ResumeDocument, FontFamily } from "@/types/resume";
import { ResumeHeader } from "./resume-header";
import { ResumeSection } from "./resume-section";

interface ResumePageProps {
  resume: ResumeDocument;
}

const FONT_FAMILIES: Record<FontFamily, string> = {
  geist: "var(--font-geist-sans), sans-serif",
  arial: "Arial, sans-serif",
  "times-new-roman": "'Times New Roman', serif",
  inter: "Inter, sans-serif",
  roboto: "Roboto, sans-serif",
};

const FONT_WEIGHTS = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export function ResumePage({ resume }: ResumePageProps) {
  const { data, appearance } = resume;

  const pageStyle: CSSProperties = {
    fontFamily: FONT_FAMILIES[appearance.fontFamily],
    fontSize: `${appearance.fontSize}px`,
    fontWeight: FONT_WEIGHTS[appearance.fontWeight],
    lineHeight: appearance.lineHeight,
    letterSpacing: `${appearance.letterSpacing}px`,
    color: appearance.textColor,
    backgroundColor: appearance.backgroundColor,
    padding: `${appearance.pageMargin}mm`,
    gap: `${appearance.sectionSpacing}px`,
  };

  const isPersonalInfoVisible = !resume.hiddenSections.includes("personal");

  return (
    <article
      className="mx-auto min-h-[297mm] w-full max-w-[210mm] shadow-xl print:min-h-0 print:max-w-none print:shadow-none"
      style={pageStyle}
    >
      {isPersonalInfoVisible && (
        <ResumeHeader
          personalInfo={data.personalInfo}
          headingColor={appearance.headingColor}
          accentColor={appearance.accentColor}
        />
      )}

      <div
        className="flex flex-col"
        style={{ gap: `${appearance.sectionSpacing}px` }}
      >
        {resume.sectionOrder
          .filter((sectionId) => sectionId !== "personal")
          .filter((sectionId) => !resume.hiddenSections.includes(sectionId))
          .map((sectionId) => (
            <ResumeSection
              key={sectionId}
              sectionId={sectionId}
              data={data}
              headingColor={appearance.headingColor}
              accentColor={appearance.accentColor}
            />
          ))}
      </div>
    </article>
  );
}
