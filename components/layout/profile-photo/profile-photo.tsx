import Image from "next/image";
import styles from "./profile-photo.module.css";

type Props = {
  /** Path in `public/`, or null to show the placeholder. */
  src: string | null;
  name: string;
};

export default function ProfilePhoto({ src, name }: Props) {
  return (
    <div className={styles.frame}>
      {src ? (
        <Image
          src={src}
          alt={`Portrait of ${name}`}
          fill
          preload
          sizes="(min-width: 1024px) 20rem, 14rem"
          className={styles.photo}
        />
      ) : (
        <div className={styles.placeholder} aria-hidden="true">
          <span className={styles.initials}>
            {name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </span>
          {process.env.NODE_ENV === "development" && (
            <span className={styles.hint}>Set PROFILE_PHOTO in lib/constants to add a photo</span>
          )}
        </div>
      )}
    </div>
  );
}
