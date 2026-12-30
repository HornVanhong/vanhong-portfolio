export const LOCALES = ["en", "km", "ko"] as const;
export type Locale = (typeof LOCALES)[number];

/** A string available in every supported language. */
export type Localized = Record<Locale, string>;

export interface Profile {
  /** Official Latin spelling, as on the CV and certificates. */
  name: string;
  /** Name shown on each language's pages. */
  displayName: Localized;
  brand: string;
  location: Localized;
  /** Set to a file in /public/images, e.g. "/images/horn-vanhong.jpg". */
  photo: string | null;
  cv: string;
  /** Public contact email. Null shows a non-clickable pending label. */
  email: string | null;
  social: { github: string | null; linkedin: string | null; youtube: string | null; telegram: string | null; facebook: string | null };
  openToOpportunities: boolean;
  terminal: { key: string; value: string }[];
}

export interface SkillCategory {
  id: string;
  title: Localized;
  skills: string[];
}

export const PROJECT_FILTERS = ["security", "ai", "web"] as const;
export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export type ProjectArtName = "recon" | "scanner" | "classroom" | "booking" | "resort" | "career" | "wedding" | "translator" | "korean";

/** Long-form detail-page content. Projects without one show only the flow. */
export interface ProjectCaseStudy {
  tagline: Localized;
  problem: Localized;
  /** Where the project was built, e.g. a final project and team size. */
  context?: Localized;
  /** Heading for `roles`: features per user role (default) or per interface. */
  rolesKind?: "roles" | "interfaces";
  /** Feature groups, by user role or by interface. */
  roles: { title: Localized; features: Localized[] }[];
  /** A guiding principle and the components that enforce it. */
  architecture?: { principle: Localized; steps: ProjectPoint[] };
  technical: ProjectPoint[];
  /** Safety layers, shown numbered in order. */
  guardrails?: ProjectPoint[];
  /** Full stack by area. Skill links count these as well as `stack`. */
  stackGroups?: { title: Localized; items: string[] }[];
  mentors: string[];
}

export interface ProjectPoint {
  title: Localized;
  body: Localized;
}

export interface Project {
  slug: string;
  title: string;
  caseStudy?: ProjectCaseStudy;
  category: Localized;
  filters: ProjectFilter[];
  description: Localized;
  stack: string[];
  /** Capability labels that are not technologies. */
  highlights: Localized[];
  /** Steps or workflows shown on the detail page. */
  flow: Localized[];
  note: Localized | null;
  /** Screenshot in /public/images. Null renders the illustrated thumbnail. */
  thumbnail: string | null;
  art: ProjectArtName;
  /** Null shows a non-clickable pending label. */
  github: string | null;
  demo: string | null;
}

export interface TimelineEntry {
  id: string;
  org: string;
  /** File in /public/images/logos, or null for an icon. */
  logo: string | null;
  title: Localized;
  /** Null until confirmed; nothing is displayed for null. */
  period: Localized | null;
  points: Localized[];
  /** Skill names (as in data/skills.ts) this entry supports. */
  skills: string[];
}

export const CERTIFICATE_CATEGORIES = ["security", "networking", "software", "other"] as const;
export type CertificateCategory = (typeof CERTIFICATE_CATEGORIES)[number];

export interface Certificate {
  /** Also the preview's file name in /public/images/certificates (.webp). */
  id: string;
  title: string;
  issuer: string;
  /** Date on the document, YYYY-MM-DD. */
  date: string;
  kind: "completion" | "award" | "participation";
  category: CertificateCategory;
  width: number;
  height: number;
  /** Skill names (as in data/skills.ts) this certificate supports. */
  skills: string[];
}

export interface FocusArea {
  id: "offensive" | "defensive" | "ai";
  title: Localized;
  points: Localized[];
}

export interface NavItem {
  id: "home" | "about" | "skills" | "projects" | "experience" | "education" | "certificates" | "contact";
  label: Localized;
}

/** A professional reference listed on the CV. Contact fields are optional: omit them to print "available upon request". */
export interface Reference {
  name: string;
  title: string;
  org: string;
  relationship: string;
  email?: string;
  phone?: string;
}
