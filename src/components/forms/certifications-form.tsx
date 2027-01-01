"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";

import { useResumeStore } from "@/store/resume-store";
import { useResumeFormSync } from "@/hooks/use-resume-form-sync";
import {
  certificationSchema,
  type CertificationFormValues,
} from "@/lib/validation/certification";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import type { Certification } from "@/types/resume";

interface CertificationEntryProps {
  certification: Certification;
  index: number;
}

function CertificationEntry({ certification, index }: CertificationEntryProps) {
  const updateCertification = useResumeStore(
    (state) => state.updateCertification,
  );
  const removeCertification = useResumeStore(
    (state) => state.removeCertification,
  );

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<CertificationFormValues>({
    resolver: zodResolver(certificationSchema),
    defaultValues: {
      name: certification.name,
      issuer: certification.issuer,
      issueDate: certification.issueDate,
      expirationDate: certification.expirationDate,
      credentialUrl: certification.credentialUrl,
    },
    mode: "onBlur",
  });

  useResumeFormSync(reset, getValues, {
    name: certification.name,
    issuer: certification.issuer,
    issueDate: certification.issueDate,
    expirationDate: certification.expirationDate,
    credentialUrl: certification.credentialUrl,
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <CardTitle className="text-base">Certification {index + 1}</CardTitle>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Remove certification ${index + 1}`}
          onClick={() => removeCertification(certification.id)}
        >
          <Trash2 className="size-4 text-destructive" />
        </Button>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          onSubmit={handleSubmit(() => undefined)}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor={`certification-name-${certification.id}`}>
              Certification name
            </Label>
            <Input
              id={`certification-name-${certification.id}`}
              placeholder="AWS Certified Solutions Architect"
              aria-invalid={Boolean(errors.name)}
              {...register("name", {
                onChange: (event) =>
                  updateCertification(certification.id, {
                    name: event.target.value,
                  }),
              })}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`certification-issuer-${certification.id}`}>
              Issuing organization
            </Label>
            <Input
              id={`certification-issuer-${certification.id}`}
              placeholder="Amazon Web Services"
              {...register("issuer", {
                onChange: (event) =>
                  updateCertification(certification.id, {
                    issuer: event.target.value,
                  }),
              })}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`certification-issue-${certification.id}`}>
                Issue date
              </Label>
              <Input
                id={`certification-issue-${certification.id}`}
                type="month"
                {...register("issueDate", {
                  onChange: (event) =>
                    updateCertification(certification.id, {
                      issueDate: event.target.value,
                    }),
                })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`certification-expiration-${certification.id}`}>
                Expiration date
              </Label>
              <Input
                id={`certification-expiration-${certification.id}`}
                type="month"
                {...register("expirationDate", {
                  onChange: (event) =>
                    updateCertification(certification.id, {
                      expirationDate: event.target.value,
                    }),
                })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`certification-url-${certification.id}`}>
              Credential URL
            </Label>
            <Input
              id={`certification-url-${certification.id}`}
              type="url"
              placeholder="https://example.com/credential"
              aria-invalid={Boolean(errors.credentialUrl)}
              {...register("credentialUrl", {
                onChange: (event) =>
                  updateCertification(certification.id, {
                    credentialUrl: event.target.value,
                  }),
              })}
            />
            {errors.credentialUrl && (
              <p className="text-sm text-destructive">
                {errors.credentialUrl.message}
              </p>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export function CertificationsForm() {
  const certifications = useResumeStore(
    (state) => state.resume.data.certifications,
  );
  const addCertification = useResumeStore((state) => state.addCertification);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold">Certifications</h3>
          <p className="text-sm text-muted-foreground">
            Add professional certifications and credentials.
          </p>
        </div>

        <Button type="button" onClick={() => addCertification()}>
          <Plus className="mr-2 size-4" />
          Add certification
        </Button>
      </div>

      {certifications.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <p className="font-medium">No certifications added yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Include certifications that support your qualifications.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-4"
            onClick={() => addCertification()}
          >
            <Plus className="mr-2 size-4" />
            Add your first certification
          </Button>
        </div>
      ) : (
        certifications.map((certification, index) => (
          <CertificationEntry
            key={certification.id}
            certification={certification}
            index={index}
          />
        ))
      )}
    </div>
  );
}
