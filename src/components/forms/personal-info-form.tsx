"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";

import { useResumeStore } from "@/store/resume-store";
import {
  personalInfoSchema,
  type PersonalInfoFormValues,
} from "@/lib/validation/personal-info";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
    formState: { errors },
  } = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: personalInfo,
    mode: "onBlur",
  });

  return (
    <form
      className="space-y-5"
      noValidate
      onSubmit={handleSubmit(() => undefined)}
    >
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
