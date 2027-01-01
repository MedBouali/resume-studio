"use client";

import { memo, useEffect, useRef, useState } from "react";
import type {
  AppearanceSettings,
  ResumeDocument,
  ResumeTemplate,
} from "@/types/resume";
import { defaultAppearance } from "@/store/resume-store";
import { getResumeAppearanceStyles } from "@/lib/utils/resume-appearance";
import { TEMPLATE_REGISTRY } from "@/components/preview/templates/template-registry";

interface TemplateThumbnailProps {
  template: ResumeTemplate;
}

const thumbnailAppearance: Record<
  ResumeTemplate,
  Partial<AppearanceSettings>
> = {
  modern: { primaryColor: "#2563eb", accentColor: "#2563eb" },
  classic: { headingColor: "#292524", accentColor: "#78716c" },
  minimal: { headingColor: "#334155", accentColor: "#94a3b8" },
  creative: { primaryColor: "#4f46e5", accentColor: "#a78bfa" },
  executive: { headingColor: "#1e293b", accentColor: "#b77935" },
  "two-column": { headingColor: "#334155", accentColor: "#0f766e" },
  nordic: { headingColor: "#334155", accentColor: "#668477" },
  corporate: { headingColor: "#172a45", accentColor: "#b08a50" },
  "tech-pro": { headingColor: "#152536", accentColor: "#0e9f8a" },
  elegant: { headingColor: "#3d3432", accentColor: "#a77e68" },
  bold: { primaryColor: "#273f72", accentColor: "#f1b34b" },
  academic: { headingColor: "#312f2b", accentColor: "#6d7d68" },
  timeline: { headingColor: "#283d47", accentColor: "#3b8990" },
  "professional-sidebar": { headingColor: "#26384b", accentColor: "#377c78" },
  "elegant-editorial": { headingColor: "#3d3432", accentColor: "#a77e68" },
  professional: { headingColor: "#21364f", accentColor: "#b08a50" },
  "modern-sidebar": {
    primaryColor: "#223345",
    headingColor: "#25384b",
    accentColor: "#6cb8ad",
  },
  "creative-portfolio": {
    primaryColor: "#542e71",
    headingColor: "#382443",
    accentColor: "#f08a5d",
  },
  compact: { headingColor: "#22313d", accentColor: "#247a78" },
  contemporary: {
    primaryColor: "#26415b",
    headingColor: "#20364c",
    accentColor: "#db795d",
  },
};

const SAMPLE_RESUME: ResumeDocument = {
  id: "template-gallery-sample",
  name: "Template preview",
  template: "modern",
  appearance: defaultAppearance,
  sectionOrder: [
    "personal",
    "summary",
    "experience",
    "education",
    "skills",
    "languages",
    "projects",
    "certifications",
    "additional",
  ],
  hiddenSections: [],
  data: {
    personalInfo: {
      fullName: "Alex Morgan",
      jobTitle: "Product Designer",
      email: "alex.morgan@email.com",
      phone: "+1 (415) 555-0182",
      location: "San Francisco, CA",
      website: "",
      linkedIn: "",
      github: "",
      profilePicture: null,
    },
    summary:
      "Product designer shaping clear, human-centered experiences. I bring research, systems thinking, and craft together to help teams solve meaningful problems.",
    experience: [
      {
        id: "sample-experience-1",
        company: "Northstar Studio",
        position: "Senior Product Designer",
        location: "San Francisco, CA",
        startDate: "2022-03",
        endDate: "",
        isCurrent: true,
        description:
          "Led product design across a suite of collaboration tools, improving activation by 28%. Built a shared design system adopted by four product teams.",
      },
      {
        id: "sample-experience-2",
        company: "Fieldwork",
        position: "Product Designer",
        location: "Oakland, CA",
        startDate: "2019-06",
        endDate: "2022-02",
        isCurrent: false,
        description:
          "Partnered with product and engineering to ship accessible customer experiences from discovery through launch.",
      },
    ],
    education: [
      {
        id: "sample-education-1",
        institution: "California College of the Arts",
        degree: "BFA",
        fieldOfStudy: "Interaction Design",
        location: "San Francisco, CA",
        startDate: "2015-08",
        endDate: "2019-05",
        isCurrent: false,
        description: "",
      },
    ],
    skills: [
      "Product strategy",
      "Prototyping",
      "Design systems",
      "Figma",
      "User research",
      "Accessibility",
    ],
    languages: [
      { id: "sample-language-1", name: "English", proficiency: "Native" },
      { id: "sample-language-2", name: "Spanish", proficiency: "Fluent" },
    ],
    projects: [
      {
        id: "sample-project-1",
        name: "Open City",
        role: "Design lead",
        url: "",
        startDate: "2023-01",
        endDate: "2023-09",
        description:
          "A community-led map helping residents discover local public spaces.",
      },
    ],
    certifications: [
      {
        id: "sample-certification-1",
        name: "Certified Accessibility Specialist",
        issuer: "IAAP",
        issueDate: "2023-04",
        expirationDate: "",
        credentialUrl: "",
      },
    ],
    additionalInfo: [
      {
        id: "sample-additional-1",
        title: "Community",
        content: "Design mentor · AIGA San Francisco",
      },
    ],
  },
};

const A4_WIDTH_PX = (210 * 96) / 25.4;

export const TemplateThumbnail = memo(function TemplateThumbnail({
  template,
}: TemplateThumbnailProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.2);
  const TemplateComponent = TEMPLATE_REGISTRY[template];
  const appearance = {
    ...defaultAppearance,
    ...thumbnailAppearance[template],
  };
  const resume: ResumeDocument = {
    ...SAMPLE_RESUME,
    template,
    appearance,
  };

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const resizeObserver = new ResizeObserver(([entry]) => {
      const nextScale = entry.contentRect.width / A4_WIDTH_PX;
      setScale((currentScale) =>
        Math.abs(currentScale - nextScale) < 0.001
          ? currentScale
          : nextScale,
      );
    });

    resizeObserver.observe(frame);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      aria-hidden="true"
      className="relative isolate aspect-[210/297] w-full overflow-hidden bg-muted"
    >
      <div
        className="template-thumbnail-page absolute left-0 top-0 min-h-[297mm] w-[210mm] max-w-none origin-top-left shadow-md"
        style={{
          ...getResumeAppearanceStyles(appearance),
          transform: `scale(${scale})`,
        }}
      >
        <TemplateComponent resume={resume} />
      </div>
    </div>
  );
});
