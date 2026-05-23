import type { TenantConfig } from "./tenants";

export type HeroContent = {
  eyebrow: string;
  title: string;
  text: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  image: string;
};

export type ThemeBlockContent = {
  eyebrow: string;
  title: string;
  text: string;
  cta?: { label: string; href: string };
  readMore?: string;
  swatch: string;
  accent: string;
  image: string;
  motif: string;
  imageSide?: "left" | "right";
};

export type BadgeStripItem = {
  label: string;
  icon: "leaf" | "earth" | "shield";
};

export type FooterColumn =
  | { title: string; links: { label: string; href: string; highlight?: boolean }[] }
  | { title: string; text: string }
  | { title: string; custom: "shipping" | "payment" };

export type AboutContent = {
  hero: { eyebrow: string; title: string; text: string; image: string };
  blocks: ThemeBlockContent[];
};

export type SiteContent = {
  hero: HeroContent;
  themeBlocks: ThemeBlockContent[];
  badgeStrip: BadgeStripItem[];
  footerColumns: FooterColumn[];
  aboutPage: AboutContent;
  newsletterHint: string;
};

const interpolate = (s: string, vars: Record<string, string>): string =>
  s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);

export const getContent = (tenant: TenantConfig): SiteContent => {
  const brand = tenant.name;
  const theme = tenant.theme;
  const vars = { brand };

  return {
    hero: {
      eyebrow: "Bio-Tierfutter aus Leidenschaft",
      title: "Gut wachsen\nbeginnt mit dem,\nwas wir geben.",
      text: "Sorgfältig ausgewählte Sorten aus nachhaltiger, biologischer Erzeugung. Für Hund & Katze — ohne künstliche Zusatzstoffe, ohne Kompromisse.",
      ctaPrimary: { label: "Jetzt entdecken", href: "/kategorie/hunde" },
      ctaSecondary: { label: "Unsere Geschichte", href: "/ueber-uns" },
      image: "/images/landing/hero-dog.jpg",
    },
    themeBlocks: [
      {
        eyebrow: "Für Welpen & Junior",
        title: "Start ins Leben —\nvom ersten Napf an Bio.",
        text: "Speziell abgestimmte Rezepturen für die ersten Lebensmonate. Sanfte Energie, gute Verdauung, ein Fundament für lange Jahre.",
        cta: { label: "Welpenfutter ansehen", href: "/kategorie/hunde" },
        swatch: theme.mint,
        accent: theme.primary,
        image: "/images/landing/puppy.jpg",
        motif: "puppy",
      },
      {
        eyebrow: interpolate("{brand} hilft bei der Auswahl", vars),
        title: "Welches Futter ist\nrichtig für deinen Liebling?",
        text: "Ob alt oder jung, gross oder klein — wir helfen dir, die passende Sorte zu finden. Unser Beratungs-Team kennt sich aus.",
        cta: { label: "Beratung starten", href: "/ueber-uns" },
        swatch: theme.cream,
        accent: theme.primary,
        image: "/images/landing/senior-dog.jpg",
        motif: "advice",
      },
      {
        eyebrow: "Snack-Time",
        title: "Knusprige Belohnung —\nehrlich gemacht.",
        text: "Schonend luftgetrocknete Leckerli aus reinem Bio-Fleisch. Ohne Zucker, ohne Konservierungsstoffe.",
        cta: { label: "Snacks entdecken", href: "/kategorie/snacks" },
        swatch: theme.cream2,
        accent: theme.primary,
        image: "/images/landing/dog-treats.jpg",
        motif: "snack",
      },
    ],
    badgeStrip: [
      { label: "Großer Geschmack. Beste Zutaten.", icon: "leaf" },
      { label: "Gut für Tiere und Umwelt", icon: "earth" },
      { label: "Bio, rein und gesund", icon: "shield" },
    ],
    footerColumns: [
      {
        title: "Service",
        links: [
          { label: "Alles Finder", href: "#" },
          { label: "Lokales Wirtschaften", href: "#" },
          { label: "Vor Ort Händler", href: "#" },
          { label: "Mein Katalog", href: "#" },
          { label: "Kontaktformular", href: "#", highlight: true },
        ],
      },
      {
        title: "Informationen",
        links: [
          { label: "Versandkosten", href: "#" },
          { label: "Datenschutz", href: "#" },
          { label: "AGB", href: "#" },
          { label: "Impressum", href: "#" },
          { label: `Zertifiziert: ${tenant.tagline.replace(/^Bio · /, "")}`, href: "#" },
        ],
      },
      { title: "Versandarten", custom: "shipping" },
      { title: "Zahlungsarten", custom: "payment" },
      {
        title: "Über uns",
        text:
          tenant.slug === "yarrah2"
            ? "Bio-Liebling GmbH\nMühlenweg 7\n76829 Landau\n\nTelefon 06341 9088020\nhallo@bio-liebling.de"
            : "BS Bio Service OHG\nDarmstädter Straße 52\n64397 Modautal\n\nTelefon 06167 9139760\npost@bsbio.de",
      },
    ],
    aboutPage: {
      hero: {
        eyebrow: "Unsere Geschichte",
        title: "Mit höchstem\nEngagement.\nMit Leidenschaft.",
        text: interpolate(
          "Wir sind {brand}. Mit höchstem Engagement und viel Leidenschaft streben wir danach, leckeres Tierfutter von höchster Qualität zu produzieren — ohne die Natur unnötig zu belasten.",
          vars,
        ),
        image: "/images/landing/cat-eating.jpg",
      },
      blocks: [
        {
          eyebrow: "Wie es begann",
          title: "Eine Idee aus Liebe zum Tier.",
          text:
            tenant.slug === "yarrah2"
              ? "Bio-Liebling wurde 2019 von einer kleinen Tierärztinnen-Familie gegründet. Wir wollten ein Futter, das wir unseren eigenen Tieren guten Gewissens geben — naturrein, regional und ehrlich. Daraus ist heute eine wachsende Marke geworden, die in über 600 Fachgeschäften in DACH erhältlich ist."
              : "Die ersten Schritte unserer Marke gehen zurück auf das Jahr 1992. Der Berner Sennenhund Dano verdiente in den Augen seines Besitzers, Jan Jaap Roelevink, etwas Besseres als das herkömmliche Futter aus dem Geschäft. Für sich selbst kaufte er bereits biologische Produkte — und nun wollte er auch seinem Hund gesundes, biologisches Hundefutter ohne chemische Farb-, Duft- und Geschmacksstoffe geben.",
          readMore: interpolate(
            "Heutzutage — viele Jahre sind seit damals vergangen — ist {brand} zum verlässlichen Begleiter im Bereich des biologischen Hunde- und Katzenfutters geworden. Das Sortiment besteht aus Trockenfutter, Nassfutter und Snacks für Hunde und Katzen sowie aus biologischer Katzenstreu.",
            vars,
          ),
          swatch: theme.mint,
          accent: theme.primary,
          image: "/images/landing/hero-dog.jpg",
          motif: "story",
          imageSide: "left",
        },
        {
          eyebrow: "Unsere Werte",
          title: "Was uns wichtig ist.",
          text: "Die Welt, in der wir leben, liegt uns am Herzen. Wir fühlen uns für das Wohlergehen von Mensch, Tier und Natur mitverantwortlich. Wir sind transparent und ehrlich. Wir wollen ohne Kompromisse stets die richtigen Entscheidungen treffen, auch wenn das nicht immer der Weg des geringsten Widerstands ist.",
          swatch: theme.cream,
          accent: theme.primary,
          image: "/images/landing/cat-portrait.jpg",
          motif: "values",
          imageSide: "right",
        },
        {
          eyebrow: "Unser Versprechen",
          title: "Bio. Pur. Und gesund.",
          text: interpolate(
            "Der bewusste Tierfreund, der über den Napfrand schaut und wie {brand} das Richtige tun will, ist bei uns genau an der richtigen Adresse. Die Gesundheit deines Tieres hat für uns nämlich oberste Priorität — und somit auch die hohe Qualität unserer Rezepturen, Zutaten und nachhaltigen Produkte.",
            vars,
          ),
          swatch: theme.cream2,
          accent: theme.primary,
          image: "/images/landing/dog-bowl.jpg",
          motif: "promise",
          imageSide: "left",
        },
      ],
    },
    newsletterHint: interpolate(
      "Ich möchte den {brand}-Newsletter mit Bio-Tipps und Aktionen erhalten. Abmeldung jederzeit möglich.",
      vars,
    ),
  };
};
