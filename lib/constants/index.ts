export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "abah moses portfolio";
export const APP_DESCRIPTION = process.env.NEXT_PUBLIC_APP_DESCRIPTION || "abah moses portfolio website";
export const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000";
export const GITHUB_URL = "https://github.com/Argent14";
export const LINKEDIN_URL = "https://www.linkedin.com/in/abah-moses-8344751b8";

/**
 * Portrait shown in the home page hero. To add it, save the picture in `public/`
 * (portrait orientation, at least 800x1000px) and set its path here, e.g. "/profile.jpg".
 * While null, a placeholder is shown instead.
 */
export const PROFILE_PHOTO: string | null =
  "/images/vecteezy_young-man-profile-icon-with-casual-clothing-and-friendly_84457231.jpg";

/** Main navigation, shown in the header. */
export const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/blogs", label: "Blogs" },
  { href: "/about", label: "About" },
];
