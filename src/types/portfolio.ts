export type Language = "en" | "vi";
export type ThemeMode = "dark" | "light";

export type LocalizedText = Record<Language, string>;

export type CertificateItem = {
  id: string;
  org: string;
  year: string;
  title: string;
  desc: LocalizedText;
  imageUrl?: string;
};

export type OrbitTool = {
  label: string;
  name: string;
};

export type SkillGroup = {
  id: string;
  category: LocalizedText;
  items: string[];
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  current?: boolean;
  link?: string;
  linkLabel?: string;
  bullets: Record<Language, string[]>;
};

export type ProjectFilterTag = "ai" | "backend" | "fullstack" | "mobile";

export type ProjectHighlight = {
  label: LocalizedText;
  value: string;
};

export type ProjectItem = {
  id: string;
  tags: ProjectFilterTag[];
  categoryLabel: string;
  title: string;
  subtitle: LocalizedText;
  period: string;
  role: LocalizedText;
  accentColor: string;
  artLabel: string;
  desc: LocalizedText;
  overview: LocalizedText;
  features: Record<Language, string[]>;
  highlights: ProjectHighlight[];
  tech: string[];
  github?: string;
};

export type BlogArticle = {
  id: string;
  date: string;
  readTime: LocalizedText;
  category: string;
  coverTag: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  callout?: LocalizedText;
  body: Record<Language, string[]>;
};

export type TestimonialItem = {
  id: string;
  name: string;
  role: LocalizedText;
  quote: LocalizedText;
  link?: string;
};
