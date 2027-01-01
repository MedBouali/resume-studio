import type { AppearanceSettings, PersonalInfo } from "@/types/resume";
import { ResumeProfilePicture } from "./resume-profile-picture";

interface ResumeHeaderProps {
  personalInfo: PersonalInfo;
  headingColor: string;
  accentColor: string;
  appearance: Pick<
    AppearanceSettings,
    | "profilePictureSize"
    | "profilePictureShape"
    | "profilePicturePosition"
    | "profilePictureBorderWidth"
    | "profilePictureBorderColor"
  >;
}

export function ResumeHeader({
  personalInfo,
  headingColor,
  accentColor,
  appearance,
}: ResumeHeaderProps) {
  const {
    fullName,
    jobTitle,
    email,
    phone,
    location,
    website,
    linkedIn,
    github,
  } = personalInfo;

  const contactItems = [
    email,
    phone,
    location,
    website,
    linkedIn,
    github,
  ].filter(Boolean);

  return (
    <header
      className="flex flex-col border-b pb-5"
      style={{ borderColor: accentColor }}
    >
      <ResumeProfilePicture
        personalInfo={personalInfo}
        appearance={appearance}
      />

      <h1
        className="resume-large-text font-bold"
        style={{ color: headingColor }}
      >
        {fullName || "Your Name"}
      </h1>

      {jobTitle && (
        <p
          className="resume-body-text mt-1 font-medium"
          style={{ color: accentColor }}
        >
          {jobTitle}
        </p>
      )}

      {contactItems.length > 0 && (
        <div className="resume-small-text resume-muted-text mt-3 flex flex-wrap gap-x-3 gap-y-1">
          {email && <span>{email}</span>}
          {phone && <span>{phone}</span>}
          {location && <span>{location}</span>}

          {website && (
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Website
            </a>
          )}

          {linkedIn && (
            <a
              href={linkedIn}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              LinkedIn
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              GitHub
            </a>
          )}
        </div>
      )}
    </header>
  );
}
