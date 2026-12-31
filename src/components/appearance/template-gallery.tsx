"use client";

import { useResumeStore } from "@/store/resume-store";
import { RESUME_TEMPLATES } from "@/lib/constants/resume-templates";
import { TemplateCard } from "./template-card";

export function TemplateGallery() {
  const selectedTemplate = useResumeStore((state) => state.resume.template);

  const setTemplate = useResumeStore((state) => state.setTemplate);

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h3 className="text-sm font-semibold">Resume templates</h3>
        <p className="text-xs text-muted-foreground">
          Choose a design for your resume. Your information will remain
          unchanged when switching templates.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {RESUME_TEMPLATES.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            selected={selectedTemplate === template.id}
            onSelect={setTemplate}
          />
        ))}
      </div>
    </section>
  );
}
