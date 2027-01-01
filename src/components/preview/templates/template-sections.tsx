import type { ResumeDocument, ResumeSectionId } from "@/types/resume";
import { ResumeSection } from "../resume-section";

interface TemplateSectionsProps {
  resume: ResumeDocument;
  sections?: ResumeSectionId[];
  variant?: "timeline";
  headingColor?: string;
  accentColor?: string;
}

export function TemplateSections({
  resume,
  sections,
  variant,
  headingColor,
  accentColor,
}: TemplateSectionsProps) {
  const { data, appearance, sectionOrder, hiddenSections } = resume;

  const visibleSections = sectionOrder.filter((sectionId) => {
    if (sectionId === "personal") return false;
    if (hiddenSections.includes(sectionId)) return false;
    if (sections && !sections.includes(sectionId)) return false;

    return true;
  });

  return (
    <>
      {visibleSections.map((sectionId) => (
        <ResumeSection
          key={sectionId}
          sectionId={sectionId}
          data={data}
          headingColor={headingColor ?? appearance.headingColor}
          accentColor={accentColor ?? appearance.accentColor}
          variant={variant}
        />
      ))}
    </>
  );
}
