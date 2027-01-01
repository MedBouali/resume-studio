"use client";

import { useResumeStore } from "@/store/resume-store";
import {
  RESUME_TEMPLATE_CATEGORIES,
  RESUME_TEMPLATES,
} from "@/lib/constants/resume-templates";
import { TemplateCard } from "./template-card";

export function TemplateGallery() {
  const selectedTemplate = useResumeStore((state) => state.resume.template);

  const setTemplate = useResumeStore((state) => state.setTemplate);

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-3">
          <h3
            id="resume-template-gallery-title"
            className="text-sm font-semibold"
          >
            Find your layout
          </h3>
          <span className="text-xs tabular-nums text-muted-foreground">
            {RESUME_TEMPLATES.length} designs
          </span>
        </div>
        <p
          id="resume-template-gallery-description"
          className="text-xs leading-relaxed text-muted-foreground"
        >
          Preview each design, then choose the one that fits your story. Your
          information and appearance settings stay unchanged.
        </p>
      </div>

      <div className="space-y-6">
        {RESUME_TEMPLATE_CATEGORIES.map((category) => {
          const templates = RESUME_TEMPLATES.filter(
            (template) => template.category === category,
          );
          const headingId = `resume-template-category-${category.toLowerCase()}`;

          return (
            <section key={category} className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h4
                  id={headingId}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  {category}
                </h4>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {templates.length} templates
                </span>
              </div>
              <div
                role="group"
                aria-labelledby={headingId}
                className="grid grid-cols-2 gap-3 xl:grid-cols-3 2xl:grid-cols-3"
              >
                {templates.map((template) => (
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
        })}
      </div>
    </section>
  );
}
