"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Copy, Plus, Trash2 } from "lucide-react";

import { useResumeStore } from "@/store/resume-store";
import { useResumeFormSync } from "@/hooks/use-resume-form-sync";
import {
  projectSchema,
  type ProjectFormValues,
} from "@/lib/validation/project";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import type { ResumeProject } from "@/types/resume";

interface ProjectEntryProps {
  project: ResumeProject;
  index: number;
}

function ProjectEntry({ project, index }: ProjectEntryProps) {
  const duplicateProject = useResumeStore((state) => state.duplicateProject);
  const updateProject = useResumeStore((state) => state.updateProject);
  const removeProject = useResumeStore((state) => state.removeProject);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: project.name,
      role: project.role,
      url: project.url,
      startDate: project.startDate,
      endDate: project.endDate,
      description: project.description,
    },
    mode: "onBlur",
  });

  useResumeFormSync(reset, getValues, {
    name: project.name,
    role: project.role,
    url: project.url,
    startDate: project.startDate,
    endDate: project.endDate,
    description: project.description,
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <CardTitle className="text-base">Project {index + 1}</CardTitle>

        <div className="flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Duplicate project ${index + 1}`}
            title={`Duplicate project ${index + 1}`}
            onClick={() => duplicateProject(project.id)}
          >
            <Copy className="size-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Remove project ${index + 1}`}
            onClick={() => removeProject(project.id)}
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          onSubmit={handleSubmit(() => undefined)}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor={`project-name-${project.id}`}>Project name</Label>
            <Input
              id={`project-name-${project.id}`}
              placeholder="E-commerce Platform"
              aria-invalid={Boolean(errors.name)}
              {...register("name", {
                onChange: (event) =>
                  updateProject(project.id, {
                    name: event.target.value,
                  }),
              })}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`project-role-${project.id}`}>Your role</Label>
            <Input
              id={`project-role-${project.id}`}
              placeholder="Full-stack Developer"
              {...register("role", {
                onChange: (event) =>
                  updateProject(project.id, {
                    role: event.target.value,
                  }),
              })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`project-url-${project.id}`}>Project URL</Label>
            <Input
              id={`project-url-${project.id}`}
              type="url"
              placeholder="https://example.com"
              aria-invalid={Boolean(errors.url)}
              {...register("url", {
                onChange: (event) =>
                  updateProject(project.id, {
                    url: event.target.value,
                  }),
              })}
            />
            {errors.url && (
              <p className="text-sm text-destructive">{errors.url.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`project-start-${project.id}`}>Start date</Label>
              <Input
                id={`project-start-${project.id}`}
                type="month"
                {...register("startDate", {
                  onChange: (event) =>
                    updateProject(project.id, {
                      startDate: event.target.value,
                    }),
                })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`project-end-${project.id}`}>End date</Label>
              <Input
                id={`project-end-${project.id}`}
                type="month"
                {...register("endDate", {
                  onChange: (event) =>
                    updateProject(project.id, {
                      endDate: event.target.value,
                    }),
                })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`project-description-${project.id}`}>
              Description
            </Label>
            <Textarea
              id={`project-description-${project.id}`}
              placeholder="Describe the project, technologies used, and your contributions..."
              rows={4}
              aria-invalid={Boolean(errors.description)}
              {...register("description", {
                onChange: (event) =>
                  updateProject(project.id, {
                    description: event.target.value,
                  }),
              })}
            />
            {errors.description && (
              <p className="text-sm text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export function ProjectsForm() {
  const projects = useResumeStore((state) => state.resume.data.projects);
  const addProject = useResumeStore((state) => state.addProject);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold">Projects</h3>
          <p className="text-sm text-muted-foreground">
            Highlight relevant personal or professional projects.
          </p>
        </div>

        <Button type="button" onClick={() => addProject()}>
          <Plus className="mr-2 size-4" />
          Add project
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <p className="font-medium">No projects added yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Add projects to demonstrate your practical experience.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-4"
            onClick={() => addProject()}
          >
            <Plus className="mr-2 size-4" />
            Add your first project
          </Button>
        </div>
      ) : (
        projects.map((project, index) => (
          <ProjectEntry key={project.id} project={project} index={index} />
        ))
      )}
    </div>
  );
}
