export const LANGUAGE_PROFICIENCY_LEVELS = [
  { value: "native", label: "Native" },
  { value: "fluent", label: "Fluent" },
  { value: "advanced", label: "Advanced" },
  { value: "intermediate", label: "Intermediate" },
  { value: "basic", label: "Basic" },
] as const;

export type LanguageProficiency =
  (typeof LANGUAGE_PROFICIENCY_LEVELS)[number]["value"];
