import type { ComponentType } from "react";
import type { ResumeTemplate } from "@/types/resume";
import type { ResumeTemplateProps } from "./template-types";

import { ModernTemplate } from "./modern-template";
import { ClassicTemplate } from "./classic-template";
import { MinimalTemplate } from "./minimal-template";
import { CreativeTemplate } from "./creative-template";
import { ExecutiveTemplate } from "./executive-template";
import { TwoColumnTemplate } from "./two-column-template";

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
};
