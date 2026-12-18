import type { TranslationKey } from "@/i18n/types";

export type NavItem = {
  id: string;
  labelKey: TranslationKey;
  mobileOnly?: boolean;
};

export const navItems: NavItem[] = [
  { id: "about", labelKey: "nav.about" },
  { id: "certifications", labelKey: "nav.certs" },
  { id: "skills", labelKey: "nav.skills" },
  { id: "experience", labelKey: "nav.experience" },
  { id: "projects", labelKey: "nav.projects" },
  { id: "blogs", labelKey: "nav.blogs" },
  { id: "testimonials", labelKey: "nav.testimonials", mobileOnly: true },
  { id: "contact", labelKey: "nav.contact" },
];

export const scrollSpySections = [
  "about",
  "certifications",
  "skills",
  "experience",
  "projects",
  "blogs",
  "testimonials",
  "contact",
];
