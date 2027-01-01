"use client";

import { useResumeStore } from "@/store/resume-store";
import type { AppearanceSettings } from "@/types/resume";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ChoiceOption<T extends string> = {
  label: string;
  value: T;
};

function SettingGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function NumberSetting({
  label,
  value,
  min,
  max,
  step = 1,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>{label}</Label>
        <span className="text-xs text-muted-foreground">
          {value}
          {suffix ?? ""}
        </span>
      </div>

      <Input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label={label}
      />
    </div>
  );
}

function ColorSetting({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Label>{label}</Label>
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs text-muted-foreground">
          {value.toUpperCase()}
        </span>
        <Input
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-9 w-12 cursor-pointer p-1"
          aria-label={label}
        />
      </div>
    </div>
  );
}

function ChoiceSetting<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: ChoiceOption<T>[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Button
            key={option.value}
            type="button"
            size="sm"
            variant={value === option.value ? "default" : "outline"}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

export function AppearancePanel() {
  const appearance = useResumeStore((state) => state.resume.appearance);
  const updateAppearance = useResumeStore((state) => state.updateAppearance);
  const resetAppearance = useResumeStore((state) => state.resetAppearance);

  function update<K extends keyof AppearanceSettings>(
    key: K,
    value: AppearanceSettings[K],
  ) {
    updateAppearance({ [key]: value } as Pick<AppearanceSettings, K>);
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold">Appearance</h2>
          <p className="text-sm text-muted-foreground">
            Customize the look and feel of your resume.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={resetAppearance}
        >
          Reset
        </Button>
      </div>

      <SettingGroup title="Typography">
        <ChoiceSetting
          label="Font family"
          value={appearance.fontFamily}
          options={[
            { label: "Geist", value: "geist" },
            { label: "Arial", value: "arial" },
            { label: "Times New Roman", value: "times-new-roman" },
            { label: "Inter", value: "inter" },
            { label: "Roboto", value: "roboto" },
          ]}
          onChange={(value) => update("fontFamily", value)}
        />

        <NumberSetting
          label="Font size"
          value={appearance.fontSize}
          min={8}
          max={14}
          step={0.5}
          suffix=" pt"
          onChange={(value) => update("fontSize", value)}
        />

        <ChoiceSetting
          label="Font weight"
          value={appearance.fontWeight}
          options={[
            { label: "Normal", value: "normal" },
            { label: "Medium", value: "medium" },
            { label: "Semibold", value: "semibold" },
            { label: "Bold", value: "bold" },
          ]}
          onChange={(value) => update("fontWeight", value)}
        />

        <NumberSetting
          label="Line height"
          value={appearance.lineHeight}
          min={1}
          max={2}
          step={0.05}
          onChange={(value) => update("lineHeight", value)}
        />

        <NumberSetting
          label="Letter spacing"
          value={appearance.letterSpacing}
          min={-1}
          max={3}
          step={0.1}
          suffix=" px"
          onChange={(value) => update("letterSpacing", value)}
        />

        <ChoiceSetting
          label="Text transformation"
          value={appearance.textTransform}
          options={[
            { label: "None", value: "none" },
            { label: "Uppercase", value: "uppercase" },
            { label: "Lowercase", value: "lowercase" },
            { label: "Capitalize", value: "capitalize" },
          ]}
          onChange={(value) => update("textTransform", value)}
        />
      </SettingGroup>

      <SettingGroup title="Colors">
        <ColorSetting
          label="Primary color"
          value={appearance.primaryColor}
          onChange={(value) => update("primaryColor", value)}
        />
        <ColorSetting
          label="Secondary color"
          value={appearance.secondaryColor}
          onChange={(value) => update("secondaryColor", value)}
        />
        <ColorSetting
          label="Text color"
          value={appearance.textColor}
          onChange={(value) => update("textColor", value)}
        />
        <ColorSetting
          label="Heading color"
          value={appearance.headingColor}
          onChange={(value) => update("headingColor", value)}
        />
        <ColorSetting
          label="Accent color"
          value={appearance.accentColor}
          onChange={(value) => update("accentColor", value)}
        />
        <ColorSetting
          label="Page background"
          value={appearance.backgroundColor}
          onChange={(value) => update("backgroundColor", value)}
        />
      </SettingGroup>

      <SettingGroup title="Page layout">
        <NumberSetting
          label="Page margin"
          value={appearance.pageMargin}
          min={8}
          max={32}
          suffix=" mm"
          onChange={(value) => update("pageMargin", value)}
        />

        <NumberSetting
          label="Section spacing"
          value={appearance.sectionSpacing}
          min={4}
          max={32}
          suffix=" px"
          onChange={(value) => update("sectionSpacing", value)}
        />

        <ChoiceSetting
          label="Column layout"
          value={appearance.columnLayout}
          options={[
            { label: "Single column", value: "single" },
            { label: "Two columns", value: "two-column" },
          ]}
          onChange={(value) => update("columnLayout", value)}
        />
      </SettingGroup>

      <SettingGroup title="Section headings">
        <ChoiceSetting
          label="Heading style"
          value={appearance.headingStyle}
          options={[
            { label: "Default", value: "default" },
            { label: "Uppercase", value: "uppercase" },
            { label: "Underline", value: "underline" },
          ]}
          onChange={(value) => update("headingStyle", value)}
        />

        <ChoiceSetting
          label="Divider style"
          value={appearance.dividerStyle}
          options={[
            { label: "None", value: "none" },
            { label: "Solid", value: "line" },
            { label: "Dashed", value: "dashed" },
          ]}
          onChange={(value) => update("dividerStyle", value)}
        />
      </SettingGroup>

      <SettingGroup title="Profile picture">
        <NumberSetting
          label="Picture size"
          value={appearance.profilePictureSize}
          min={48}
          max={160}
          step={4}
          suffix=" px"
          onChange={(value) => update("profilePictureSize", value)}
        />

        <ChoiceSetting
          label="Picture shape"
          value={appearance.profilePictureShape}
          options={[
            { label: "Circle", value: "circle" },
            { label: "Square", value: "square" },
            { label: "Rounded square", value: "rounded-square" },
          ]}
          onChange={(value) => update("profilePictureShape", value)}
        />

        <ChoiceSetting
          label="Picture position"
          value={appearance.profilePicturePosition}
          options={[
            { label: "Top left", value: "top-left" },
            { label: "Top center", value: "top-center" },
            { label: "Top right", value: "top-right" },
          ]}
          onChange={(value) => update("profilePicturePosition", value)}
        />
      </SettingGroup>
    </div>
  );
}
