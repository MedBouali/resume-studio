"use client";

import { useEffect, useRef } from "react";
import type {
  FieldValues,
  UseFormGetValues,
  UseFormReset,
} from "react-hook-form";

import { areValuesEqual } from "@/lib/utils";
import { useResumeStore } from "@/store/resume-store";

export function useResumeFormSync<T extends FieldValues>(
  reset: UseFormReset<T>,
  getValues: UseFormGetValues<T>,
  values: T,
) {
  const formSyncVersion = useResumeStore((state) => state.formSyncVersion);
  const valuesRef = useRef(values);
  const previousVersion = useRef(formSyncVersion);

  useEffect(() => {
    valuesRef.current = values;
  }, [values]);

  useEffect(() => {
    if (previousVersion.current === formSyncVersion) {
      return;
    }

    previousVersion.current = formSyncVersion;
    if (!areValuesEqual(getValues(), valuesRef.current)) {
      reset(valuesRef.current);
    }
  }, [formSyncVersion, getValues, reset]);
}
