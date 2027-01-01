import type { CSSProperties } from "react";
import type { AppearanceSettings, FontFamily } from "@/types/resume";

const FONT_FAMILIES: Record<FontFamily, string> = {
  geist: "var(--font-geist-sans), sans-serif",
  arial: "Arial, Helvetica, sans-serif",
  "times-new-roman": "'Times New Roman', serif",
  inter: "var(--font-inter), sans-serif",
  roboto: "var(--font-roboto), sans-serif",
  blinker: "var(--font-blinker), sans-serif",
  saira: "var(--font-saira), sans-serif",
  carlito: "var(--font-carlito), Arial, sans-serif",
  "courier-prime": "var(--font-courier-prime), Courier, monospace",
  "open-sans": "var(--font-open-sans), Arial, sans-serif",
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
  const headingFontWeight = appearance.headingStyle === "none" ? 400 : 700;

  return {
    "--resume-font-family": FONT_FAMILIES[appearance.fontFamily],
    "--resume-font-weight": FONT_WEIGHTS[appearance.fontWeight],
    "--resume-line-height": appearance.lineHeight,
    "--resume-letter-spacing": `${appearance.letterSpacing}px`,
    "--resume-heading-font-family": FONT_FAMILIES[appearance.headingFontFamily],
    "--resume-heading-font-size": `${appearance.headingFontSize}pt`,
    "--resume-large-font-size": `${appearance.headingFontSize * 1.5}pt`,
    "--resume-body-font-size": `${appearance.bodyFontSize}pt`,
    "--resume-small-font-size": `${appearance.bodyFontSize * 0.85}pt`,

    "--resume-primary-color": appearance.primaryColor,
    "--resume-secondary-color": appearance.secondaryColor,
    "--resume-text-color": appearance.textColor,
    "--resume-heading-color": appearance.headingColor,
    "--resume-accent-color": appearance.accentColor,
    "--resume-background-color": appearance.backgroundColor,
    "--resume-link-color": appearance.linkColor,

    "--resume-page-margin": `${appearance.pageMargin}mm`,
    "--resume-section-spacing": `${appearance.sectionSpacing}px`,
    "--resume-content-width": `${appearance.contentWidth}%`,
    "--resume-heading-spacing": `${appearance.headingSpacing}px`,
    "--resume-divider-thickness": `${appearance.dividerThickness}px`,

    "--resume-text-transform": appearance.textTransform,
    "--resume-heading-style": appearance.headingStyle,
    "--resume-heading-font-weight": headingFontWeight,
    "--resume-divider-style":
      appearance.dividerStyle === "line" ? "solid" : appearance.dividerStyle,

    "--resume-profile-picture-size": `${appearance.profilePictureSize}px`,
    "--resume-profile-picture-radius":
      appearance.profilePictureShape === "circle"
        ? "50%"
        : appearance.profilePictureShape === "rounded-square"
          ? "0.5rem"
          : "0",
    "--resume-profile-picture-border-width": `${appearance.profilePictureBorderWidth}px`,
    "--resume-profile-picture-border-color":
      appearance.profilePictureBorderColor,

    "--resume-heading-transform":
      appearance.headingStyle === "uppercase" ? "uppercase" : "none",

    "--resume-heading-decoration":
      appearance.headingStyle === "underline" ? "underline" : "none",
  } as CSSProperties;
}
