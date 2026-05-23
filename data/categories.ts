import type { Category } from "./products";
import type { ThemeTokens } from "./tenants";

export type CategoryMeta = {
  slug: Category;
  title: string;
  short: string;
  description: string;
  /** Hex farbe für hero/header tönung (Yarrah default — andere Mandanten leiten aus Theme ab) */
  tone: string;
};

export const categories: CategoryMeta[] = [
  {
    slug: "hunde",
    title: "Hunde",
    short: "Für treue Begleiter",
    description:
      "Bio-Trocken- und Nassfutter für Welpen, ausgewachsene Hunde und Senioren — sorgfältig zusammengestellt aus regionalen, biologischen Zutaten.",
    tone: "#1f4d3a",
  },
  {
    slug: "katzen",
    title: "Katzen",
    short: "Für anspruchsvolle Samtpfoten",
    description:
      "Schonend zubereitete Pasteten, Bröckchen und Trockenfutter mit hohem Fleischanteil. Auch für sensible Mägen geeignet.",
    tone: "#2c6a52",
  },
  {
    slug: "snacks",
    title: "Snacks",
    short: "Belohnung mit gutem Gewissen",
    description:
      "Kausnacks und Leckerli aus 100% biologischen Zutaten. Ohne Zucker, ohne Konservierungsstoffe.",
    tone: "#c98955",
  },
];

export const getCategoryBySlug = (slug: string): CategoryMeta | undefined =>
  categories.find((c) => c.slug === slug);

export const getCategoryTone = (
  slug: Category,
  theme: ThemeTokens,
): string => {
  switch (slug) {
    case "hunde":
      return theme.primary;
    case "katzen":
      return theme.primarySoft;
    case "snacks":
      return theme.accentDark;
  }
};
