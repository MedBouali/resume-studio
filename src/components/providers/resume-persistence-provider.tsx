"use client";

import { useEffect } from "react";

import { useResumeStore } from "@/store/resume-store";
import type { ResumeDocument } from "@/types/resume";

function hasResumeContent(resume: ResumeDocument): boolean {
  const { data } = resume;

  return Boolean(
    data.personalInfo.fullName.trim() ||
    data.personalInfo.jobTitle.trim() ||
    data.personalInfo.email.trim() ||
    data.personalInfo.phone.trim() ||
    data.personalInfo.location.trim() ||
    data.personalInfo.website.trim() ||
    data.personalInfo.linkedIn.trim() ||
    data.personalInfo.github.trim() ||
    data.personalInfo.profilePicture ||
    data.summary.trim() ||
    data.experience.length ||
    data.education.length ||
    data.skills.length ||
    data.languages.length ||
    data.projects.length ||
    data.certifications.length ||
    data.additionalInfo.length,
  );
}

interface ResumePersistenceProviderProps {
  children: React.ReactNode;
}

export function ResumePersistenceProvider({
  children,
}: ResumePersistenceProviderProps) {
  useEffect(() => {
    let saveStatusTimeout: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    async function hydrate() {
      await useResumeStore.persist.rehydrate();

      if (cancelled) {
        return;
      }

      useResumeStore.getState().notifyResumeRestored();

      const resume = useResumeStore.getState().resume;

      useResumeStore
        .getState()
        .setSaveStatus(hasResumeContent(resume) ? "saved" : "unsaved");

      const unsubscribe = useResumeStore.subscribe((state, previousState) => {
        if (state.resume === previousState.resume) {
          return;
        }

        if (saveStatusTimeout) {
          clearTimeout(saveStatusTimeout);
        }

        useResumeStore.getState().setSaveStatus("saving");

        saveStatusTimeout = setTimeout(() => {
          const latestResume = useResumeStore.getState().resume;

          useResumeStore
            .getState()
            .setSaveStatus(
              hasResumeContent(latestResume) ? "saved" : "unsaved",
            );
        }, 500);
      });

      return unsubscribe;
    }

    let unsubscribe: (() => void) | undefined;

    void hydrate().then((unsubscribeFromStore) => {
      if (cancelled) {
        unsubscribeFromStore?.();
        return;
      }

      unsubscribe = unsubscribeFromStore;
    });

    return () => {
      cancelled = true;
      if (saveStatusTimeout) {
        clearTimeout(saveStatusTimeout);
      }
      unsubscribe?.();
    };
  }, []);

  return children;
}
