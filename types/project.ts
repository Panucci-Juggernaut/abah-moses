export type Project = {
  title: string;
  body: string;
  tools: string[];
  year: string;
  href: string;
  /** Shown on the home page. */
  featured?: boolean;
};
