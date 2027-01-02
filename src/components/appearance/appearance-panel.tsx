"use client";

import type { ReactNode } from "react";
import { useResumeStore } from "@/store/resume-store";
import type { AppearanceSettings, FontFamily } from "@/types/resume";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ChoiceOption<T extends string> = {
  label: string;
  value: T;
};

const FONT_FAMILY_OPTIONS: ChoiceOption<FontFamily>[] = [
  { label: "Geist", value: "geist" },
  { label: "Arial", value: "arial" },
  { label: "Times New Roman", value: "times-new-roman" },
  { label: "Inter", value: "inter" },
  { label: "Roboto", value: "roboto" },
  { label: "Blinker", value: "blinker" },
  { label: "Saira", value: "saira" },
  { label: "Carlito", value: "carlito" },
  { label: "Courier Prime", value: "courier-prime" },
  { label: "Open Sans", value: "open-sans" },
];

type PaletteColors = Pick<
  AppearanceSettings,
  | "primaryColor"
  | "secondaryColor"
  | "textColor"
  | "headingColor"
  | "accentColor"
  | "backgroundColor"
  | "linkColor"
>;

const COLOR_PALETTES: {
  name: string;
  description: string;
  colors: PaletteColors;
}[] = [
  {
    name: "Navy",
    description: "Classic navy with cool slate neutrals.",
    colors: {
      primaryColor: "#1e3a5f",
      secondaryColor: "#64748b",
      textColor: "#1e293b",
      headingColor: "#0f2744",
      accentColor: "#2563eb",
      backgroundColor: "#ffffff",
      linkColor: "#1d4ed8",
    },
  },
  {
    name: "Evergreen",
    description: "Understated green with warm, readable neutrals.",
    colors: {
      primaryColor: "#14532d",
      secondaryColor: "#64746a",
      textColor: "#1f2933",
      headingColor: "#163b2a",
      accentColor: "#2f855a",
      backgroundColor: "#ffffff",
      linkColor: "#18794e",
    },
  },
  {
    name: "Burgundy",
    description: "A refined wine accent with soft charcoal text.",
    colors: {
      primaryColor: "#702632",
      secondaryColor: "#756b6c",
      textColor: "#292426",
      headingColor: "#4b1d27",
      accentColor: "#9f3849",
      backgroundColor: "#ffffff",
      linkColor: "#8f2638",
    },
  },
  {
    name: "Charcoal",
    description: "Neutral charcoal paired with a restrained teal accent.",
    colors: {
      primaryColor: "#334155",
      secondaryColor: "#64748b",
      textColor: "#1f2937",
      headingColor: "#1e293b",
      accentColor: "#0f766e",
      backgroundColor: "#ffffff",
      linkColor: "#0f766e",
    },
  },
  {
    name: "Indigo",
    description: "Confident indigo with a crisp, modern contrast.",
    colors: {
      primaryColor: "#3730a3",
      secondaryColor: "#6b7280",
      textColor: "#1f2937",
      headingColor: "#312e81",
      accentColor: "#4f46e5",
      backgroundColor: "#ffffff",
      linkColor: "#4338ca",
    },
  },
  {
    name: "Teal",
    description: "Fresh teal accents balanced with deep blue-gray.",
    colors: {
      primaryColor: "#164e63",
      secondaryColor: "#647b83",
      textColor: "#1f3037",
      headingColor: "#123b4a",
      accentColor: "#0f766e",
      backgroundColor: "#ffffff",
      linkColor: "#0e7490",
    },
  },
  {
    name: "Plum",
    description: "A polished plum palette with neutral gray text.",
    colors: {
      primaryColor: "#55236b",
      secondaryColor: "#746b78",
      textColor: "#2d2930",
      headingColor: "#431c55",
      accentColor: "#7e3f91",
      backgroundColor: "#ffffff",
      linkColor: "#6b2d82",
    },
  },
  {
    name: "Cobalt",
    description: "Bright blue accents with dependable navy contrast.",
    colors: {
      primaryColor: "#1e40af",
      secondaryColor: "#64748b",
      textColor: "#1e293b",
      headingColor: "#172554",
      accentColor: "#2563eb",
      backgroundColor: "#ffffff",
      linkColor: "#1d4ed8",
    },
  },
  {
    name: "Terracotta",
    description: "Warm clay accents grounded by dark brown-gray.",
    colors: {
      primaryColor: "#7c3f32",
      secondaryColor: "#82746e",
      textColor: "#302925",
      headingColor: "#512b23",
      accentColor: "#b4533c",
      backgroundColor: "#ffffff",
      linkColor: "#9a3f2e",
    },
  },
  {
    name: "Graphite",
    description: "Quiet graphite tones with a subtle blue highlight.",
    colors: {
      primaryColor: "#374151",
      secondaryColor: "#6b7280",
      textColor: "#272b31",
      headingColor: "#20252b",
      accentColor: "#526b8a",
      backgroundColor: "#ffffff",
      linkColor: "#365c88",
    },
  },
];

function SettingGroup({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-4 border-t pt-6 first:border-t-0 first:pt-0">
      <div className="space-y-1">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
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
        <span className="text-xs tabular-nums text-muted-foreground">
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
        className="h-5 cursor-pointer border-0 bg-transparent p-0 accent-primary dark:bg-transparent"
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
    <div className="flex min-w-0 items-center justify-between gap-3">
      <Label className="truncate">{label}</Label>
      <div className="flex shrink-0 items-center gap-2">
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
  const template = useResumeStore((state) => state.resume.template);
  const updateAppearance = useResumeStore((state) => state.updateAppearance);
  const resetAppearance = useResumeStore((state) => state.resetAppearance);

  function update<K extends keyof AppearanceSettings>(
    key: K,
    value: AppearanceSettings[K],
  ) {
    updateAppearance({ [key]: value } as Pick<AppearanceSettings, K>);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={resetAppearance}
        >
          Reset to defaults
        </Button>
      </div>

      <SettingGroup
        title="Typography"
        description="Set the typefaces, scale, and rhythm used throughout the resume."
      >
        <ChoiceSetting
          label="Font family"
          value={appearance.fontFamily}
          options={FONT_FAMILY_OPTIONS}
          onChange={(value) => update("fontFamily", value)}
        />

        <ChoiceSetting
          label="Heading font family"
          value={appearance.headingFontFamily}
          options={FONT_FAMILY_OPTIONS}
          onChange={(value) => update("headingFontFamily", value)}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <NumberSetting
            label="Heading font size"
            value={appearance.headingFontSize}
            min={10}
            max={24}
            step={0.5}
            suffix=" pt"
            onChange={(value) => update("headingFontSize", value)}
          />
          <NumberSetting
            label="Body font size"
            value={appearance.bodyFontSize}
            min={8}
            max={14}
            step={0.5}
            suffix=" pt"
            onChange={(value) => update("bodyFontSize", value)}
          />
        </div>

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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
        </div>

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

      <SettingGroup
        title="Colors & Palettes"
        description="Start with a coordinated palette, then fine-tune any color."
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {COLOR_PALETTES.map((palette) => (
            <Button
              key={palette.name}
              type="button"
              variant="outline"
              className="h-auto min-h-14 justify-start gap-3 whitespace-normal px-3 py-2 text-left"
              title={palette.description}
              onClick={() => updateAppearance(palette.colors)}
            >
              <span className="flex shrink-0 gap-0.5" aria-hidden="true">
                {[
                  palette.colors.primaryColor,
                  palette.colors.accentColor,
                  palette.colors.linkColor,
                  palette.colors.backgroundColor,
                ].map((color, index) => (
                  <span
                    key={`${color}-${index}`}
                    className="size-3 rounded-full border border-border"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold">
                  {palette.name}
                </span>
                <span className="block text-[11px] font-normal text-muted-foreground">
                  {palette.description}
                </span>
              </span>
            </Button>
          ))}
        </div>

        <div className="space-y-3">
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
            label="Link color"
            value={appearance.linkColor}
            onChange={(value) => update("linkColor", value)}
          />
          <ColorSetting
            label="Page background"
            value={appearance.backgroundColor}
            onChange={(value) => update("backgroundColor", value)}
          />
        </div>
      </SettingGroup>

      <SettingGroup
        title="Personal Info Panel"
        description="Adjust the corner radius of colored personal-info panels."
      >
        <NumberSetting
          label="Border radius"
          value={
            appearance.personalInfoBorderRadius ??
            (template === "creative" ? 12.8 : 0)
          }
          min={0}
          max={32}
          step={0.1}
          suffix=" px"
          onChange={(value) => update("personalInfoBorderRadius", value)}
        />
      </SettingGroup>

      <SettingGroup
        title="Page Settings"
        description="Adjust the printable page area and overall section rhythm."
      >
        <NumberSetting
          label="Page margin"
          value={appearance.pageMargin}
          min={8}
          max={32}
          suffix=" mm"
          onChange={(value) => update("pageMargin", value)}
        />
        <NumberSetting
          label="Content width"
          value={appearance.contentWidth}
          min={60}
          max={100}
          suffix="%"
          onChange={(value) => update("contentWidth", value)}
        />
        <NumberSetting
          label="Section spacing"
          value={appearance.sectionSpacing}
          min={4}
          max={32}
          suffix=" px"
          onChange={(value) => update("sectionSpacing", value)}
        />
      </SettingGroup>

      <SettingGroup
        title="Section Styling"
        description="Style section titles and control the spacing and dividers around them."
      >
        <ChoiceSetting
          label="Heading style"
          value={appearance.headingStyle}
          options={[
            { label: "Default", value: "default" },
            { label: "None", value: "none" },
            { label: "Uppercase", value: "uppercase" },
            { label: "Underline", value: "underline" },
          ]}
          onChange={(value) => update("headingStyle", value)}
        />
        <NumberSetting
          label="Heading spacing"
          value={appearance.headingSpacing}
          min={0}
          max={24}
          suffix=" px"
          onChange={(value) => update("headingSpacing", value)}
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
        <NumberSetting
          label="Divider thickness"
          value={appearance.dividerThickness}
          min={0.5}
          max={4}
          step={0.5}
          suffix=" px"
          onChange={(value) => update("dividerThickness", value)}
        />
      </SettingGroup>

      <SettingGroup
        title="Profile Picture"
        description="Customize the portrait shown in templates that support a profile picture."
      >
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
        <NumberSetting
          label="Border width"
          value={appearance.profilePictureBorderWidth}
          min={0}
          max={8}
          suffix=" px"
          onChange={(value) => update("profilePictureBorderWidth", value)}
        />
        <ColorSetting
          label="Border color"
          value={appearance.profilePictureBorderColor}
          onChange={(value) => update("profilePictureBorderColor", value)}
        />
      </SettingGroup>
    </div>
  );
}
