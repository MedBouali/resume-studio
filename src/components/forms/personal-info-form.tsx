"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";

import { useResumeStore } from "@/store/resume-store";
import {
  personalInfoSchema,
  type PersonalInfoFormValues,
} from "@/lib/validation/personal-info";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "../ui/button";

interface FieldProps {
  id: string;
  label: string;
  placeholder?: string;
  type?: string;
  error?: string;
  registration: UseFormRegisterReturn;
  onValueChange: (value: string) => void;
}

function FormField({
  id,
  label,
  placeholder,
  type = "text",
  error,
  registration,
  onValueChange,
}: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        {...registration}
        onChange={(event) => {
          registration.onChange(event);
          onValueChange(event.target.value);
        }}
      />
      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

interface ProfilePictureFieldProps {
  value: string | null;
  onChange: (value: string | null) => void;
}

function ProfilePictureField({ value, onChange }: ProfilePictureFieldProps) {
  const [error, setError] = useState<string | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    const maxSize = 2 * 1024 * 1024; // 2 MB

    if (!allowedTypes.includes(file.type)) {
      setError("Please choose a JPEG, PNG, or WebP image.");
      return;
    }

    if (file.size > maxSize) {
      setError("The image must be smaller than 2 MB.");
      return;
    }

    setError(null);

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      } else {
        setError("Unable to read this image. Please try another file.");
      }
    };

    reader.onerror = () => {
      setError("Unable to read this image. Please try again.");
    };

    reader.readAsDataURL(file);
  }

  return (
    <div className="space-y-3 mb-8">
      <Label htmlFor="profile-picture-upload">Profile picture</Label>

      <div className="flex items-center gap-4">
        {value ? (
          <Image
            src={value}
            alt="Profile picture preview"
            width={72}
            height={72}
            unoptimized
            className="size-[72px] rounded-[min(var(--radius-md),10px)] border border-border object-cover"
          />
        ) : (
          <div className="flex size-[72px] items-center justify-center rounded-[min(var(--radius-md),10px)] border border-border bg-background text-xs text-muted-foreground">
            No image
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <input
            id="profile-picture-upload"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />

          <Button
            variant="outline"
            size={"sm"}
            onClick={() =>
              document.getElementById("profile-picture-upload")?.click()
            }
          >
            {value ? "Change picture" : "Upload picture"}
          </Button>

          {value && (
            <Button
              variant="destructive"
              size={"sm"}
              onClick={() => {
                onChange(null);
                setError(null);
              }}
            >
              Remove
            </Button>
          )}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        JPEG, PNG, or WebP. Maximum file size: 2 MB.
      </p>

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function PersonalInfoForm() {
  const personalInfo = useResumeStore(
    (state) => state.resume.data.personalInfo,
  );
  const updatePersonalInfo = useResumeStore(
    (state) => state.updatePersonalInfo,
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: personalInfo,
    mode: "onBlur",
  });

  useEffect(() => {
    function syncFormWithStore() {
      const latestPersonalInfo =
        useResumeStore.getState().resume.data.personalInfo;

      reset(latestPersonalInfo);
    }

    if (useResumeStore.persist.hasHydrated()) {
      syncFormWithStore();
      return;
    }

    const unsubscribe =
      useResumeStore.persist.onFinishHydration(syncFormWithStore);

    return unsubscribe;
  }, [reset]);

  return (
    <form
      className="space-y-5"
      noValidate
      onSubmit={handleSubmit(() => undefined)}
    >
      <ProfilePictureField
        value={personalInfo.profilePicture}
        onChange={(value) => updatePersonalInfo({ profilePicture: value })}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="fullName"
          label="Full name"
          placeholder="e.g. Alex Morgan"
          registration={register("fullName")}
          error={errors.fullName?.message}
          onValueChange={(value) => updatePersonalInfo({ fullName: value })}
        />

        <FormField
          id="jobTitle"
          label="Professional title"
          placeholder="e.g. Product Designer"
          registration={register("jobTitle")}
          error={errors.jobTitle?.message}
          onValueChange={(value) => updatePersonalInfo({ jobTitle: value })}
        />

        <FormField
          id="email"
          label="Email address"
          type="email"
          placeholder="alex@example.com"
          registration={register("email")}
          error={errors.email?.message}
          onValueChange={(value) => updatePersonalInfo({ email: value })}
        />

        <FormField
          id="phone"
          label="Phone number"
          type="tel"
          placeholder="+1 555 123 4567"
          registration={register("phone")}
          error={errors.phone?.message}
          onValueChange={(value) => updatePersonalInfo({ phone: value })}
        />

        <FormField
          id="location"
          label="Location"
          placeholder="Chicago, IL"
          registration={register("location")}
          error={errors.location?.message}
          onValueChange={(value) => updatePersonalInfo({ location: value })}
        />

        <FormField
          id="website"
          label="Personal website"
          type="url"
          placeholder="https://example.com"
          registration={register("website")}
          error={errors.website?.message}
          onValueChange={(value) => updatePersonalInfo({ website: value })}
        />

        <FormField
          id="linkedIn"
          label="LinkedIn URL"
          type="url"
          placeholder="https://linkedin.com/in/username"
          registration={register("linkedIn")}
          error={errors.linkedIn?.message}
          onValueChange={(value) => updatePersonalInfo({ linkedIn: value })}
        />

        <FormField
          id="github"
          label="GitHub URL"
          type="url"
          placeholder="https://github.com/username"
          registration={register("github")}
          error={errors.github?.message}
          onValueChange={(value) => updatePersonalInfo({ github: value })}
        />
      </div>

      <p className="text-xs text-muted-foreground">
        Your contact information will appear in the resume preview.
      </p>
    </form>
  );
}
