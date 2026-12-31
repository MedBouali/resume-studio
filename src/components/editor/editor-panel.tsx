import { PersonalInfoForm } from "@/components/forms/personal-info-form";
import { SummaryForm } from "@/components/forms/summary-form";
import { ExperienceForm } from "@/components/forms/experience-form";
import { EducationForm } from "@/components/forms/education-form";
import { SkillsForm } from "@/components/forms/skills-form";
import { LanguagesForm } from "@/components/forms/languages-form";
import { ProjectsForm } from "@/components/forms/projects-form";
import { CertificationsForm } from "@/components/forms/certifications-form";
import { AdditionalInfoForm } from "@/components/forms/additional-info-form";
import { TemplateGallery } from "@/components/appearance/template-gallery";
import { AppearancePanel } from "@/components/appearance/appearance-panel";
import type { EditorSection } from "@/components/editor/editor-sections";

interface EditorPanelProps {
  section: EditorSection;
}

function SectionPlaceholder({ title }: { title: string }) {
  return (
    <div className="rounded-lg border border-dashed p-8 text-center">
      <p className="text-sm font-medium">{title} form</p>
      <p className="mt-1 text-sm text-muted-foreground">
        This section will be implemented in a following step.
      </p>
    </div>
  );
}

export function EditorPanel({ section }: EditorPanelProps) {
  function renderSectionForm() {
    switch (section.id) {
      case "personal":
        return <PersonalInfoForm />;

      case "summary":
        return <SummaryForm />;

      case "experience":
        return <ExperienceForm />;

      case "education":
        return <EducationForm />;

      case "skills":
        return <SkillsForm />;

      case "languages":
        return <LanguagesForm />;

      case "projects":
        return <ProjectsForm />;

      case "certifications":
        return <CertificationsForm />;

      case "additional":
        return <AdditionalInfoForm />;

      case "appearance":
        return (
          <div className="space-y-6">
            <AppearancePanel />
            <TemplateGallery />
          </div>
        );

      default:
        return <SectionPlaceholder title={section.label} />;
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">
          {section.label}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {section.description}
        </p>
      </div>

      {renderSectionForm()}
    </div>
  );
}
