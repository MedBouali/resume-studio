import Image from "next/image";
import type { AppearanceSettings, PersonalInfo } from "@/types/resume";

type ProfilePictureSettings = Pick<
  AppearanceSettings,
  | "profilePictureSize"
  | "profilePictureShape"
  | "profilePicturePosition"
  | "profilePictureBorderWidth"
  | "profilePictureBorderColor"
>;

interface ResumeProfilePictureProps {
  personalInfo: PersonalInfo;
  appearance: ProfilePictureSettings;
}

const POSITION_CLASSES = {
  "top-left": "self-start",
  "top-center": "self-center",
  "top-right": "self-end",
} satisfies Record<ProfilePictureSettings["profilePicturePosition"], string>;

export function ResumeProfilePicture({
  personalInfo,
  appearance,
}: ResumeProfilePictureProps) {
  const { profilePicture, fullName } = personalInfo;

  if (!profilePicture) return null;

  const size = appearance.profilePictureSize;

  const borderRadius = {
    circle: "50%",
    square: "0",
    "rounded-square": "0.5rem",
  }[appearance.profilePictureShape];

  return (
    <div className={POSITION_CLASSES[appearance.profilePicturePosition]}>
      <div
        className="resume-profile-picture-frame"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius,
          overflow: "hidden",
          flexShrink: 0,
          marginBottom: "0.5rem",
        }}
      >
        <Image
          src={profilePicture}
          alt={`${fullName || "Resume owner"} profile`}
          width={size}
          height={size}
          unoptimized
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>
    </div>
  );
}
