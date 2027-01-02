import type { CSSProperties, ReactNode } from "react";
import type { ResumeData, ResumeSectionId } from "@/types/resume";

interface ResumeSectionProps {
  sectionId: ResumeSectionId;
  data: ResumeData;
  headingColor: string;
  accentColor: string;
  variant?: "timeline";
}

function formatDateRange(startDate: string, endDate: string) {
  if (!startDate && !endDate) return "";

  const format = (value: string) => {
    if (!value) return "";

    const [year, month] = value.split("-");

    if (!year || !month) return value;

    const date = new Date(Number(year), Number(month) - 1);

    return date.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  const start = format(startDate);
  const end = format(endDate);

  if (start && end) return `${start} – ${end}`;
  return start || end;
}

interface SectionHeadingProps {
  children: ReactNode;
  headingColor: string;
  accentColor: string;
}

function SectionHeading({
  children,
  headingColor,
  accentColor,
}: SectionHeadingProps) {
  return (
    <h2
      className="resume-heading border-b pb-1 resume-body-text font-bold"
      style={{
        color: headingColor,
        borderColor: accentColor,
        borderBottomStyle:
          "var(--resume-divider-style)" as CSSProperties["borderBottomStyle"],
      }}
    >
      {children}
    </h2>
  );
}

function ExperienceDescription({ description }: { description: string }) {
  const blocks: { type: "text" | "list"; lines: string[] }[] = [];

  for (const line of description.split(/\r?\n/)) {
    const bullet = line.match(/^\s*(?:[-*•])\s+(.*)$/);
    const type = bullet ? "list" : "text";
    const content = bullet?.[1] ?? line;
    const lastBlock = blocks[blocks.length - 1];

    if (lastBlock?.type === type) {
      lastBlock.lines.push(content);
    } else {
      blocks.push({ type, lines: [content] });
    }
  }

  return (
    <div
      data-resume-entry-description=""
      className="mt-2 space-y-1 resume-body-text"
    >
      {blocks.map((block, index) =>
        block.type === "list" ? (
          <ul key={index} className="list-disc pl-5">
            {block.lines.map((line, lineIndex) => (
              <li key={lineIndex}>{line}</li>
            ))}
          </ul>
        ) : (
          <p key={index} className="whitespace-pre-line">
            {block.lines.join("\n")}
          </p>
        ),
      )}
    </div>
  );
}

export function ResumeSection({
  sectionId,
  data,
  accentColor,
  headingColor,
  variant,
}: ResumeSectionProps) {
  const headingProps = { accentColor, headingColor };
  const timeline = variant === "timeline";

  switch (sectionId) {
    case "personal":
      return null;

    case "summary":
      if (!data.summary.trim()) return null;

      return (
        <section data-resume-section-id={sectionId}>
          <SectionHeading {...headingProps}>
            Professional Summary
          </SectionHeading>
          <p
            data-resume-entry-index={0}
            data-resume-entry-description=""
            className="whitespace-pre-line resume-body-text"
          >
            {data.summary}
          </p>
        </section>
      );

    case "experience":
      if (data.experience.length === 0) return null;

      return (
        <section data-resume-section-id={sectionId}>
          <SectionHeading {...headingProps}>Work Experience</SectionHeading>

          <div className="space-y-4">
            {data.experience.map((item, index) => (
              <article
                key={item.id}
                data-resume-entry-index={index}
                className={timeline ? "relative border-l-2 pb-1 pl-4" : ""}
                style={timeline ? { borderColor: `${accentColor}40` } : undefined}
              >
                {timeline && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5px] top-1 size-2 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                )}
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="resume-body-text font-semibold">
                    {item.position}
                  </h3>

                  <span className="resume-muted-text resume-small-text">
                    {formatDateRange(
                      item.startDate,
                      item.isCurrent ? "Present" : item.endDate,
                    )}
                  </span>
                </div>

                <p className="mt-0.5 resume-body-text font-medium">
                  {item.company}
                  {item.location && ` · ${item.location}`}
                </p>

                {item.description && (
                  <ExperienceDescription description={item.description} />
                )}
              </article>
            ))}
          </div>
        </section>
      );

    case "education":
      if (data.education.length === 0) return null;

      return (
        <section data-resume-section-id={sectionId}>
          <SectionHeading {...headingProps}>Education</SectionHeading>

          <div className="space-y-4">
            {data.education.map((item, index) => (
              <article
                key={item.id}
                data-resume-entry-index={index}
                className={timeline ? "relative border-l-2 pb-1 pl-4" : ""}
                style={timeline ? { borderColor: `${accentColor}40` } : undefined}
              >
                {timeline && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5px] top-1 size-2 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                )}
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="resume-body-text font-semibold">
                    {item.degree}
                    {item.fieldOfStudy && ` in ${item.fieldOfStudy}`}
                  </h3>

                  <span className="resume-muted-text resume-small-text">
                    {formatDateRange(
                      item.startDate,
                      item.isCurrent ? "Present" : item.endDate,
                    )}
                  </span>
                </div>

                <p className="mt-0.5 resume-body-text font-medium">
                  {item.institution}
                  {item.location && ` · ${item.location}`}
                </p>

                {item.description && (
                  <p
                    data-resume-entry-description=""
                    className="mt-2 whitespace-pre-line resume-body-text"
                  >
                    {item.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      );

    case "skills":
      if (data.skills.length === 0) return null;

      return (
        <section data-resume-section-id={sectionId}>
          <SectionHeading {...headingProps}>Skills</SectionHeading>

          <p
            data-resume-entry-index={0}
            data-resume-entry-description=""
            className="resume-body-text"
          >
            {data.skills.join(" · ")}
          </p>
        </section>
      );

    case "languages":
      if (data.languages.length === 0) return null;

      return (
        <section data-resume-section-id={sectionId}>
          <SectionHeading {...headingProps}>Languages</SectionHeading>

          <div className="space-y-1">
            {data.languages.map((language, index) => (
              <p
                key={language.id}
                data-resume-entry-index={index}
                className="resume-body-text"
              >
                <span className="font-medium">{language.name}</span>
                {language.proficiency && (
                  <span className="resume-muted-text">
                    {" "}
                    · {language.proficiency}
                  </span>
                )}
              </p>
            ))}
          </div>
        </section>
      );

    case "projects":
      if (data.projects.length === 0) return null;

      return (
        <section data-resume-section-id={sectionId}>
          <SectionHeading {...headingProps}>Projects</SectionHeading>

          <div className="space-y-4">
            {data.projects.map((project, index) => (
              <article key={project.id} data-resume-entry-index={index}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="resume-body-text font-semibold">
                    {project.name}
                  </h3>

                  <span className="resume-muted-text resume-small-text">
                    {formatDateRange(project.startDate, project.endDate)}
                  </span>
                </div>

                {project.role && (
                  <p className="mt-0.5 resume-body-text font-medium">
                    {project.role}
                  </p>
                )}

                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="resume-small-text underline"
                  >
                    Project link
                  </a>
                )}

                {project.description && (
                  <p
                    data-resume-entry-description=""
                    className="mt-2 whitespace-pre-line resume-body-text"
                  >
                    {project.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      );

    case "certifications":
      if (data.certifications.length === 0) return null;

      return (
        <section data-resume-section-id={sectionId}>
          <SectionHeading {...headingProps}>Certifications</SectionHeading>

          <div className="space-y-3">
            {data.certifications.map((certification, index) => (
              <article
                key={certification.id}
                data-resume-entry-index={index}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="resume-body-text font-semibold">
                    {certification.name}
                  </h3>

                  <span className="resume-muted-text resume-small-text">
                    {formatDateRange(
                      certification.issueDate,
                      certification.expirationDate,
                    )}
                  </span>
                </div>

                {certification.issuer && (
                  <p className="mt-0.5 resume-body-text">
                    {certification.issuer}
                  </p>
                )}

                {certification.credentialUrl && (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="resume-small-text underline"
                  >
                    View credential
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      );

    case "additional":
      if (data.additionalInfo.length === 0) return null;

      return (
        <>
          {data.additionalInfo.map((item, index) => (
            <section
              key={item.id}
              data-resume-section-id={sectionId}
              data-resume-entry-index={index}
            >
              <SectionHeading {...headingProps}>{item.title}</SectionHeading>

              <p
                data-resume-entry-description=""
                className="whitespace-pre-line resume-body-text"
              >
                {item.content}
              </p>
            </section>
          ))}
        </>
      );

    default:
      return null;
  }
}
