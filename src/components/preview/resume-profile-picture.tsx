import Image from "next/image";
import type { AppearanceSettings, PersonalInfo } from "@/types/resume";

type ProfilePictureSettings = Pick<
  AppearanceSettings,
  "profilePictureSize" | "profilePictureShape" | "profilePicturePosition"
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

  return (
    <div className={POSITION_CLASSES[appearance.profilePicturePosition]}>
      <Image
        src={profilePicture}
        alt={`${fullName || "Resume owner"} profile`}
        width={size}
        height={size}
        unoptimized
        className="block shrink-0 object-cover mb-2"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius:
            appearance.profilePictureShape === "circle"
              ? "50%"
              : appearance.profilePictureShape === "rounded-square"
                ? "0.5rem"
                : "0",
        }}
      />
    </div>
  );
}
