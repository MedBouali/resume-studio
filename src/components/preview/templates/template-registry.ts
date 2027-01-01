import type { ComponentType } from "react";
import type { ResumeTemplate } from "@/types/resume";
import type { ResumeTemplateProps } from "./template-types";

import { ModernTemplate } from "./modern-template";
import { ClassicTemplate } from "./classic-template";
import { MinimalTemplate } from "./minimal-template";
import { CreativeTemplate } from "./creative-template";
import { ExecutiveTemplate } from "./executive-template";
import { TwoColumnTemplate } from "./two-column-template";
import { NordicTemplate } from "./nordic-template";
import { CorporateTemplate } from "./corporate-template";
import { TechProTemplate } from "./tech-pro-template";
import { ElegantTemplate } from "./elegant-template";
import { BoldTemplate } from "./bold-template";
import { AcademicTemplate } from "./academic-template";
import { TimelineTemplate } from "./timeline-template";
import { ProfessionalSidebarTemplate } from "./professional-sidebar-template";
import { ElegantEditorialTemplate } from "./elegant-editorial-template";
import { ProfessionalTemplate } from "./professional-template";
import { ModernSidebarTemplate } from "./modern-sidebar-template";
import { CreativePortfolioTemplate } from "./creative-portfolio-template";
import { CompactTemplate } from "./compact-template";
import { ContemporaryTemplate } from "./contemporary-template";

export const TEMPLATE_REGISTRY: Record<
  ResumeTemplate,
  ComponentType<ResumeTemplateProps>
> = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
  "two-column": TwoColumnTemplate,
  nordic: NordicTemplate,
  corporate: CorporateTemplate,
  "tech-pro": TechProTemplate,
  elegant: ElegantTemplate,
  bold: BoldTemplate,
  academic: AcademicTemplate,
  timeline: TimelineTemplate,
  "professional-sidebar": ProfessionalSidebarTemplate,
  "elegant-editorial": ElegantEditorialTemplate,
  professional: ProfessionalTemplate,
  "modern-sidebar": ModernSidebarTemplate,
  "creative-portfolio": CreativePortfolioTemplate,
  compact: CompactTemplate,
  contemporary: ContemporaryTemplate,
};
