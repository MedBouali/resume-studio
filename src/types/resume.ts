export type ResumeTemplate =
  | "modern"
  | "classic"
  | "minimal"
  | "creative"
  | "executive"
  | "two-column"
  | "nordic"
  | "corporate"
  | "tech-pro"
  | "elegant"
  | "elegant-editorial"
  | "bold"
  | "academic"
  | "timeline"
  | "professional-sidebar"
  | "professional"
  | "modern-sidebar"
  | "creative-portfolio"
  | "compact"
  | "contemporary";

export type FontFamily =
  | "geist"
  | "arial"
  | "times-new-roman"
  | "inter"
  | "roboto"
  | "blinker"
  | "saira"
  | "carlito"
  | "courier-prime"
  | "open-sans";

export type FontWeight = "normal" | "medium" | "semibold" | "bold";

export type TextTransform = "none" | "uppercase" | "lowercase" | "capitalize";

export type HeadingStyle = "default" | "none" | "uppercase" | "underline";

export type DividerStyle = "none" | "line" | "dashed";

export type ProfilePictureShape = "circle" | "square" | "rounded-square";

export type ProfilePicturePosition = "top-left" | "top-center" | "top-right";

export type ResumeSectionId =
  | "personal"
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "languages"
  | "projects"
  | "certifications"
  | "additional";

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedIn: string;
  github: string;
  profilePicture: string | null;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface ResumeLanguage {
  id: string;
  name: string;
  proficiency: string;
}

export interface ResumeProject {
  id: string;
  name: string;
  role: string;
  url: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expirationDate: string;
  credentialUrl: string;
}

export interface AdditionalInfo {
  id: string;
  title: string;
  content: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: WorkExperience[];
  education: Education[];
  skills: string[];
  languages: ResumeLanguage[];
  projects: ResumeProject[];
  certifications: Certification[];
  additionalInfo: AdditionalInfo[];
}

export interface AppearanceSettings {
  fontFamily: FontFamily;
  fontWeight: FontWeight;
  lineHeight: number;
  letterSpacing: number;
  textTransform: TextTransform;
  headingFontFamily: FontFamily;
  headingFontSize: number;
  bodyFontSize: number;

  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  headingColor: string;
  backgroundColor: string;
  accentColor: string;
  linkColor: string;

  pageMargin: number;
  sectionSpacing: number;
  contentWidth: number;
  headingStyle: HeadingStyle;
  dividerStyle: DividerStyle;
  dividerThickness: number;
  headingSpacing: number;
  personalInfoBorderRadius?: number;

  profilePictureSize: number;
  profilePictureShape: ProfilePictureShape;
  profilePicturePosition: ProfilePicturePosition;
  profilePictureBorderWidth: number;
  profilePictureBorderColor: string;
}

export interface ResumeDocument {
  id: string;
  name: string;
  data: ResumeData;
  template: ResumeTemplate;
  appearance: AppearanceSettings;
  sectionOrder: ResumeSectionId[];
  hiddenSections: ResumeSectionId[];
}
