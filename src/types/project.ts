import type { Locale } from "@/i18n/routing";

export type Localized<T> = Record<Locale, T>;

export type ProjectCategory = "fullstack" | "frontend";

export type TechGroup = "frontend" | "backend" | "database" | "tooling";

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
  /** "desktop" images get a browser frame, "mobile" a phone frame. */
  device: "desktop" | "mobile";
}

/** A block of features. Untitled groups render as a single numbered grid. */
export interface FeatureGroup {
  title?: Localized<string>;
  items: Localized<string[]>;
}

export interface Project {
  slug: string;
  /** Display index in the editorial list, e.g. "01". */
  index: string;
  name: string;
  /** Short label shown under the name, e.g. "Real estate platform". */
  tagline: Localized<string>;
  category: ProjectCategory;
  year: string;
  location?: Localized<string>;
  /** Brief description, used on the home page cards. */
  summary: Localized<string>;
  /** Full description (paragraphs), used on the case study page. */
  description: Localized<string[]>;
  approach: Localized<string>;
  /** Only implemented, working features — nothing planned or in progress. */
  features: FeatureGroup[];
  role: Localized<string>;
  decisions: Localized<string[]>;
  /** Only technologies verified in the project's package.json / source. */
  stack: string[];
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  liveUrl?: string;
  repos?: { label: Localized<string>; url: string }[];
  /** Featured projects get the large editorial treatment on the home page. */
  featured: boolean;
}
