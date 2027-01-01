import type { CSSProperties } from "react";
import type { AppearanceSettings, FontFamily } from "@/types/resume";

const FONT_FAMILIES: Record<FontFamily, string> = {
  geist: "var(--font-geist-sans), sans-serif",
  arial: "Arial, Helvetica, sans-serif",
  "times-new-roman": "'Times New Roman', serif",
  inter: "var(--font-inter), sans-serif",
  roboto: "var(--font-roboto), sans-serif",
};

const FONT_WEIGHTS = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export function getResumeAppearanceStyles(
  appearance: AppearanceSettings,
): CSSProperties {
  return {
    "--resume-font-family": FONT_FAMILIES[appearance.fontFamily],
    "--resume-font-size": `${appearance.fontSize}pt`,
    "--resume-font-weight": FONT_WEIGHTS[appearance.fontWeight],
    "--resume-line-height": appearance.lineHeight,
    "--resume-letter-spacing": `${appearance.letterSpacing}px`,

    "--resume-primary-color": appearance.primaryColor,
    "--resume-secondary-color": appearance.secondaryColor,
    "--resume-text-color": appearance.textColor,
    "--resume-heading-color": appearance.headingColor,
    "--resume-accent-color": appearance.accentColor,
    "--resume-background-color": appearance.backgroundColor,

    "--resume-page-margin": `${appearance.pageMargin}mm`,
    "--resume-section-spacing": `${appearance.sectionSpacing}px`,

    "--resume-text-transform": appearance.textTransform,
    "--resume-heading-style": appearance.headingStyle,
    "--resume-divider-style":
      appearance.dividerStyle === "line" ? "solid" : appearance.dividerStyle,

    "--resume-column-layout": appearance.columnLayout,
    "--resume-profile-picture-size": `${appearance.profilePictureSize}px`,
    "--resume-profile-picture-radius":
      appearance.profilePictureShape === "circle"
        ? "50%"
        : appearance.profilePictureShape === "rounded-square"
          ? "0.5rem"
          : "0",

    "--resume-heading-transform":
      appearance.headingStyle === "uppercase" ? "uppercase" : "none",

    "--resume-heading-decoration":
      appearance.headingStyle === "underline" ? "underline" : "none",
  } as CSSProperties;
}
