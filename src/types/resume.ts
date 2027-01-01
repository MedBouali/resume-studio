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
  | "bold"
  | "academic"
  | "timeline"
  | "professional-sidebar";

export type FontFamily =
  | "geist"
  | "arial"
  | "times-new-roman"
  | "inter"
  | "roboto";

export type FontWeight = "normal" | "medium" | "semibold" | "bold";

export type TextTransform = "none" | "uppercase" | "lowercase" | "capitalize";

export type ColumnLayout = "single" | "two-column";

export type HeadingStyle = "default" | "uppercase" | "underline";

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
  fontSize: number;
  fontWeight: FontWeight;
  lineHeight: number;
  letterSpacing: number;
  textTransform: TextTransform;

  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  headingColor: string;
  backgroundColor: string;
  accentColor: string;

  pageMargin: number;
  sectionSpacing: number;
  columnLayout: ColumnLayout;
  headingStyle: HeadingStyle;
  dividerStyle: DividerStyle;

  profilePictureSize: number;
  profilePictureShape: ProfilePictureShape;
  profilePicturePosition: ProfilePicturePosition;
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
