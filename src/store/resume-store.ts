"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { areValuesEqual } from "@/lib/utils";
import type {
  AdditionalInfo,
  AppearanceSettings,
  Certification,
  Education,
  PersonalInfo,
  ResumeDocument,
  ResumeLanguage,
  ResumeProject,
  ResumeSectionId,
  ResumeTemplate,
  WorkExperience,
} from "@/types/resume";

const defaultPersonalInfo: PersonalInfo = {
  fullName: "",
  jobTitle: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  linkedIn: "",
  github: "",
  profilePicture: null,
};

export const defaultAppearance: AppearanceSettings = {
  fontFamily: "geist",
  fontWeight: "normal",
  lineHeight: 1.4,
  letterSpacing: 0,
  textTransform: "none",
  headingFontFamily: "geist",
  headingFontSize: 13,
  bodyFontSize: 10,

  primaryColor: "#2563eb",
  secondaryColor: "#64748b",
  textColor: "#0f172a",
  headingColor: "#0f172a",
  backgroundColor: "#ffffff",
  accentColor: "#2563eb",
  linkColor: "#2563eb",

  pageMargin: 18,
  sectionSpacing: 16,
  contentWidth: 100,
  headingStyle: "default",
  dividerStyle: "line",
  dividerThickness: 1,
  headingSpacing: 6,

  profilePictureSize: 96,
  profilePictureShape: "circle",
  profilePicturePosition: "top-right",
  profilePictureBorderWidth: 0,
  profilePictureBorderColor: "#2563eb",
};

const defaultSectionOrder: ResumeSectionId[] = [
  "personal",
  "summary",
  "experience",
  "education",
  "skills",
  "languages",
  "projects",
  "certifications",
  "additional",
];

const HISTORY_LIMIT = 50;

function createEmptyResume(id = "resume-default"): ResumeDocument {
  return {
    id,
    name: "Untitled Resume",
    data: {
      personalInfo: { ...defaultPersonalInfo },
      summary: "",
      experience: [],
      education: [],
      skills: [],
      languages: [],
      projects: [],
      certifications: [],
      additionalInfo: [],
    },
    template: "modern",
    appearance: { ...defaultAppearance },
    sectionOrder: [...defaultSectionOrder],
    hiddenSections: [],
  };
}

type NewEntry<T extends { id: string }> = Omit<T, "id">;

type SaveStatus = "saved" | "saving" | "unsaved" | "error";

interface ResumeStore {
  resume: ResumeDocument;
  past: ResumeDocument[];
  future: ResumeDocument[];
  canUndo: boolean;
  canRedo: boolean;
  formSyncVersion: number;
  undo: () => void;
  redo: () => void;
  notifyResumeRestored: () => void;

  saveStatus: SaveStatus;
  setSaveStatus: (status: SaveStatus) => void;

  // Resume metadata
  setResumeName: (name: string) => void;
  setTemplate: (template: ResumeTemplate) => void;

  // Personal information and summary
  updatePersonalInfo: (updates: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;

  // Work experience
  addExperience: (entry?: Partial<NewEntry<WorkExperience>>) => void;
  duplicateExperience: (id: string) => void;
  updateExperience: (id: string, updates: Partial<WorkExperience>) => void;
  removeExperience: (id: string) => void;

  // Education
  addEducation: (entry?: Partial<NewEntry<Education>>) => void;
  duplicateEducation: (id: string) => void;
  updateEducation: (id: string, updates: Partial<Education>) => void;
  removeEducation: (id: string) => void;

  // Skills
  setSkills: (skills: string[]) => void;
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;

  // Languages
  addLanguage: (entry?: Partial<NewEntry<ResumeLanguage>>) => void;
  updateLanguage: (id: string, updates: Partial<ResumeLanguage>) => void;
  removeLanguage: (id: string) => void;

  // Projects
  addProject: (entry?: Partial<NewEntry<ResumeProject>>) => void;
  duplicateProject: (id: string) => void;
  updateProject: (id: string, updates: Partial<ResumeProject>) => void;
  removeProject: (id: string) => void;

  // Certifications
  addCertification: (entry?: Partial<NewEntry<Certification>>) => void;
  updateCertification: (id: string, updates: Partial<Certification>) => void;
  removeCertification: (id: string) => void;

  // Additional information
  addAdditionalInfo: (entry?: Partial<NewEntry<AdditionalInfo>>) => void;
  updateAdditionalInfo: (id: string, updates: Partial<AdditionalInfo>) => void;
  removeAdditionalInfo: (id: string) => void;

  // Appearance
  updateAppearance: (updates: Partial<AppearanceSettings>) => void;
  resetAppearance: () => void;

  // Section visibility and ordering
  toggleSectionVisibility: (section: ResumeSectionId) => void;
  reorderSections: (sections: ResumeSectionId[]) => void;

  // General
  resetResume: () => void;
}

type ResumeSetter = (
  updater: (state: ResumeStore) => Partial<ResumeStore>,
) => void;

function createId(): string {
  return crypto.randomUUID();
}

function createEntry<T extends { id: string }>(
  defaults: Omit<T, "id">,
  overrides?: Partial<Omit<T, "id">>,
): T {
  return {
    ...defaults,
    ...overrides,
    id: createId(),
  } as T;
}

function updateEntry<T extends { id: string }>(
  entries: T[],
  id: string,
  updates: Partial<T>,
): T[] {
  return entries.map((entry) =>
    entry.id === id ? { ...entry, ...updates, id: entry.id } : entry,
  );
}

function removeEntry<T extends { id: string }>(entries: T[], id: string): T[] {
  return entries.filter((entry) => entry.id !== id);
}

function migratePersistedState(
  persistedState: unknown,
): Pick<ResumeStore, "resume"> {
  if (
    typeof persistedState !== "object" ||
    persistedState === null ||
    !("resume" in persistedState) ||
    typeof persistedState.resume !== "object" ||
    persistedState.resume === null
  ) {
    throw new Error("Cannot migrate invalid persisted resume data.");
  }

  const resume = persistedState.resume as ResumeDocument;
  const appearance = {
    ...defaultAppearance,
    ...resume.appearance,
  } as AppearanceSettings & {
    fontSize?: unknown;
    columnLayout?: unknown;
  };
  delete appearance.fontSize;
  delete appearance.columnLayout;

  return {
    resume: {
      ...resume,
      appearance,
    },
  };
}

function duplicateEntry<T extends { id: string }>(
  entries: T[],
  id: string,
): T[] {
  const index = entries.findIndex((entry) => entry.id === id);

  if (index === -1) {
    return entries;
  }

  let duplicateId = createId();
  while (entries.some((entry) => entry.id === duplicateId)) {
    duplicateId = createId();
  }

  const duplicate = structuredClone(entries[index]);
  duplicate.id = duplicateId;

  return [
    ...entries.slice(0, index + 1),
    duplicate,
    ...entries.slice(index + 1),
  ];
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (setState) => ((set: ResumeSetter): ResumeStore => ({
      resume: createEmptyResume(),
      past: [],
      future: [],
      canUndo: false,
      canRedo: false,
      formSyncVersion: 0,
      saveStatus: "unsaved",

      undo: () =>
        setState((state) => {
          if (!state.past.length) {
            return state;
          }

          const resume = state.past[state.past.length - 1];
          const past = state.past.slice(0, -1);
          const future = [state.resume, ...state.future].slice(
            0,
            HISTORY_LIMIT,
          );

          return {
            resume,
            past,
            future,
            canUndo: past.length > 0,
            canRedo: future.length > 0,
            formSyncVersion: state.formSyncVersion + 1,
          };
        }),

      redo: () =>
        setState((state) => {
          if (!state.future.length) {
            return state;
          }

          const [resume, ...future] = state.future;
          const past = [...state.past, state.resume].slice(-HISTORY_LIMIT);

          return {
            resume,
            past,
            future,
            canUndo: past.length > 0,
            canRedo: future.length > 0,
            formSyncVersion: state.formSyncVersion + 1,
          };
        }),

      notifyResumeRestored: () =>
        setState((state) => ({
          formSyncVersion: state.formSyncVersion + 1,
        })),

      setSaveStatus: (status) => setState({ saveStatus: status }),

      // Resume metadata
      setResumeName: (name) =>
        set((state) => {
          const trimmedName = name.trim();

          if (!trimmedName) {
            return state;
          }

          return {
            resume: { ...state.resume, name: trimmedName },
          };
        }),

      setTemplate: (template) =>
        set((state) => ({
          resume: { ...state.resume, template },
        })),

      // Personal information and summary
      updatePersonalInfo: (updates) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              personalInfo: {
                ...state.resume.data.personalInfo,
                ...updates,
              },
            },
          },
        })),

      updateSummary: (summary) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: { ...state.resume.data, summary },
          },
        })),

      // Work experience
      addExperience: (entry) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              experience: [
                ...state.resume.data.experience,
                createEntry<WorkExperience>(
                  {
                    company: "",
                    position: "",
                    location: "",
                    startDate: "",
                    endDate: "",
                    isCurrent: false,
                    description: "",
                  },
                  entry,
                ),
              ],
            },
          },
        })),

      duplicateExperience: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              experience: duplicateEntry(state.resume.data.experience, id),
            },
          },
        })),

      updateExperience: (id, updates) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              experience: updateEntry(
                state.resume.data.experience,
                id,
                updates,
              ),
            },
          },
        })),

      removeExperience: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              experience: removeEntry(state.resume.data.experience, id),
            },
          },
        })),

      // Education
      addEducation: (entry) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              education: [
                ...state.resume.data.education,
                createEntry<Education>(
                  {
                    institution: "",
                    degree: "",
                    fieldOfStudy: "",
                    location: "",
                    startDate: "",
                    endDate: "",
                    isCurrent: false,
                    description: "",
                  },
                  entry,
                ),
              ],
            },
          },
        })),

      duplicateEducation: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              education: duplicateEntry(state.resume.data.education, id),
            },
          },
        })),

      updateEducation: (id, updates) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              education: updateEntry(state.resume.data.education, id, updates),
            },
          },
        })),

      removeEducation: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              education: removeEntry(state.resume.data.education, id),
            },
          },
        })),

      // Skills
      setSkills: (skills) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: { ...state.resume.data, skills: [...skills] },
          },
        })),

      addSkill: (skill) =>
        set((state) => {
          const normalizedSkill = skill.trim();

          if (
            !normalizedSkill ||
            state.resume.data.skills.some(
              (existing) =>
                existing.toLowerCase() === normalizedSkill.toLowerCase(),
            )
          ) {
            return state;
          }

          return {
            resume: {
              ...state.resume,
              data: {
                ...state.resume.data,
                skills: [...state.resume.data.skills, normalizedSkill],
              },
            },
          };
        }),

      removeSkill: (skill) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              skills: state.resume.data.skills.filter(
                (existing) => existing !== skill,
              ),
            },
          },
        })),

      // Languages
      addLanguage: (entry) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              languages: [
                ...state.resume.data.languages,
                createEntry<ResumeLanguage>(
                  { name: "", proficiency: "" },
                  entry,
                ),
              ],
            },
          },
        })),

      updateLanguage: (id, updates) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              languages: updateEntry(state.resume.data.languages, id, updates),
            },
          },
        })),

      removeLanguage: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              languages: removeEntry(state.resume.data.languages, id),
            },
          },
        })),

      // Projects
      addProject: (entry) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              projects: [
                ...state.resume.data.projects,
                createEntry<ResumeProject>(
                  {
                    name: "",
                    role: "",
                    url: "",
                    startDate: "",
                    endDate: "",
                    description: "",
                  },
                  entry,
                ),
              ],
            },
          },
        })),

      duplicateProject: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              projects: duplicateEntry(state.resume.data.projects, id),
            },
          },
        })),

      updateProject: (id, updates) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              projects: updateEntry(state.resume.data.projects, id, updates),
            },
          },
        })),

      removeProject: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              projects: removeEntry(state.resume.data.projects, id),
            },
          },
        })),

      // Certifications
      addCertification: (entry) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              certifications: [
                ...state.resume.data.certifications,
                createEntry<Certification>(
                  {
                    name: "",
                    issuer: "",
                    issueDate: "",
                    expirationDate: "",
                    credentialUrl: "",
                  },
                  entry,
                ),
              ],
            },
          },
        })),

      updateCertification: (id, updates) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              certifications: updateEntry(
                state.resume.data.certifications,
                id,
                updates,
              ),
            },
          },
        })),

      removeCertification: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              certifications: removeEntry(state.resume.data.certifications, id),
            },
          },
        })),

      // Additional information
      addAdditionalInfo: (entry) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              additionalInfo: [
                ...state.resume.data.additionalInfo,
                createEntry<AdditionalInfo>({ title: "", content: "" }, entry),
              ],
            },
          },
        })),

      updateAdditionalInfo: (id, updates) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              additionalInfo: updateEntry(
                state.resume.data.additionalInfo,
                id,
                updates,
              ),
            },
          },
        })),

      removeAdditionalInfo: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              additionalInfo: removeEntry(state.resume.data.additionalInfo, id),
            },
          },
        })),

      // Appearance
      updateAppearance: (updates) =>
        set((state) => ({
          resume: {
            ...state.resume,
            appearance: {
              ...state.resume.appearance,
              ...updates,
            },
          },
        })),

      resetAppearance: () =>
        set((state) => ({
          resume: {
            ...state.resume,
            appearance: { ...defaultAppearance },
          },
        })),

      // Section visibility and ordering
      toggleSectionVisibility: (section) =>
        set((state) => {
          const isHidden = state.resume.hiddenSections.includes(section);

          return {
            resume: {
              ...state.resume,
              hiddenSections: isHidden
                ? state.resume.hiddenSections.filter((item) => item !== section)
                : [...state.resume.hiddenSections, section],
            },
          };
        }),

      reorderSections: (sections) =>
        set((state) => {
          const sectionSet = new Set(sections);
          const hasEverySection =
            sections.length === defaultSectionOrder.length &&
            sectionSet.size === defaultSectionOrder.length &&
            defaultSectionOrder.every((section) => sectionSet.has(section));

          if (!hasEverySection || sections[0] !== "personal") {
            return state;
          }

          return {
            resume: {
              ...state.resume,
              sectionOrder: [...sections],
            },
          };
        }),

      // General
      resetResume: () =>
        set(() => ({
          resume: createEmptyResume(createId()),
        })),
    }))((updater) =>
      setState((state) => {
        const updates = updater(state);

        if (!updates.resume) {
          return updates;
        }

        if (areValuesEqual(state.resume, updates.resume)) {
          return state;
        }

        return {
          ...updates,
          past: [...state.past, state.resume].slice(-HISTORY_LIMIT),
          future: [],
          canUndo: true,
          canRedo: false,
        };
      }),
    ),
    {
      name: "resume-studio-storage",
      version: 2,
      migrate: migratePersistedState,
      partialize: (state) => ({
        resume: state.resume,
      }),
      skipHydration: true,
    },
  ),
);
