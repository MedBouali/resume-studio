import type { PersonalInfo } from "@/types/resume";

interface ResumeHeaderProps {
  personalInfo: PersonalInfo;
  headingColor: string;
  accentColor: string;
}

export function ResumeHeader({
  personalInfo,
  headingColor,
  accentColor,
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
    <header className="border-b pb-5" style={{ borderColor: accentColor }}>
      <h1
        className="resume-large-text font-bold tracking-tight"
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
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 resume-small-text resume-muted-text">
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
