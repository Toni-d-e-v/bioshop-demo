export type ThemeTokens = {
  primary: string;
  primaryDark: string;
  primarySoft: string;
  accent: string;
  accentDark: string;
  cream: string;
  cream2: string;
  mint: string;
  mintSoft: string;
  ink: string;
  muted: string;
  line: string;
};

export type TenantConfig = {
  slug: string;
  name: string;
  shortMark: string;
  tagline: string;
  logo: string;
  locale: "de";
  metaTitle: string;
  metaDescription: string;
  theme: ThemeTokens;
};

export const yarrahTheme: ThemeTokens = {
  primary: "#1f4d3a",
  primaryDark: "#143626",
  primarySoft: "#2c6a52",
  accent: "#f4c13a",
  accentDark: "#d9a522",
  cream: "#faf6ee",
  cream2: "#f3ebd9",
  mint: "#d4e8dc",
  mintSoft: "#e6f1ea",
  ink: "#1a1a1a",
  muted: "#6a6a6a",
  line: "#e5e0d3",
};

export const yarrah2Theme: ThemeTokens = {
  primary: "#8b3a2e",
  primaryDark: "#5e2419",
  primarySoft: "#a25140",
  accent: "#ecc94b",
  accentDark: "#c9a93b",
  cream: "#fbf6ed",
  cream2: "#f1e6d2",
  mint: "#f0d9d0",
  mintSoft: "#f7eae3",
  ink: "#1a1a1a",
  muted: "#6a6a6a",
  line: "#ead9c8",
};

export const tenants: TenantConfig[] = [
  {
    slug: "yarrah",
    name: "Yarrah",
    shortMark: "YARRAH",
    tagline: "Bio · DE-ÖKO-006",
    logo: "/images/yarrah-logo.jpg",
    locale: "de",
    metaTitle: "Yarrah — Bio-Tierfutter für Hund & Katze",
    metaDescription:
      "Bio-Tierfutter für Hund & Katze. Sorgfältig ausgewählte Sorten aus nachhaltiger, biologischer Erzeugung.",
    theme: yarrahTheme,
  },
  {
    slug: "yarrah2",
    name: "Bio-Liebling",
    shortMark: "BIO-LIEBLING",
    tagline: "Bio · seit 2019",
    logo: "/images/yarrah2-logo.svg",
    locale: "de",
    metaTitle: "Bio-Liebling — Naturreines Tierfutter",
    metaDescription:
      "Bio-Liebling — naturreines Futter für Hund & Katze. Aus regionaler, biologischer Erzeugung.",
    theme: yarrah2Theme,
  },
];

export const getTenant = (slug: string): TenantConfig | undefined =>
  tenants.find((t) => t.slug === slug);

export const tenantSlugs = (): string[] => tenants.map((t) => t.slug);

export const DEFAULT_TENANT_SLUG = "yarrah";
