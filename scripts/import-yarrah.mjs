#!/usr/bin/env node
// Liest CSV (Windows-1252 encoded), filtert nach Marke="Yarrah",
// kopiert die Bilder nach public/images/products/ und generiert
// data/products.ts für den statischen Demo-Shop.

import { readFileSync, copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

const CSV_PATH = resolve(root, "podatci/artikeldaten_futternachbar.csv");
const PNG_DIR = resolve(root, "podatci/png");
const OUT_IMAGES = resolve(root, "public/images/products");
const OUT_DATA = resolve(root, "data/products.ts");
const OUT_LOGO_SRC = resolve(root, "podatci/Yarrah_Logo.jpg");
const OUT_LOGO_DST = resolve(root, "public/images/yarrah-logo.jpg");

mkdirSync(OUT_IMAGES, { recursive: true });

// ---------- CSV reader (handles ; delimiter, quoted fields, CRLF/NEL) ----------
const decoder = new TextDecoder("windows-1252");
const buffer = readFileSync(CSV_PATH);
const text = decoder.decode(buffer).replace(//g, "\n").replace(/\r\n/g, "\n");

const parseCsv = (input) => {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (inQuotes) {
      if (ch === '"') {
        if (input[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ";") {
        row.push(cell);
        cell = "";
      } else if (ch === "\n") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
      } else cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
};

const rows = parseCsv(text);
const header = rows[0];
const idx = (name) => header.indexOf(name);

const COL = {
  art: idx("Artikelzähler"),
  name: idx("Bezeichnung"),
  sub: idx("Unterbezeichnung"),
  desc: idx("Beschreibung"),
  short: idx("Kurzbeschreibung"),
  marke: idx("Marke"),
  price: idx("Shoppreis"),
  uvp: idx("UVP"),
  artNr: idx("ArtNr_fn_Shop"),
  bestand: idx("Bestandzentrale"),
  ean: idx("EinzelEAN"),
  einheit: idx("Artikeleinheit"),
  netto: idx("Nettoinhalt"),
  inhaltseinheit: idx("Inhaltseinheit"),
  gpBezug: idx("Grundpreisbezug"),
  gpEinheit: idx("Grundp_einheit"),
  tier: idx("Tierart"),
  hund: idx("Hund"),
  katze: idx("Katze"),
  prodKat: idx("Produktkategorie"),
  prodArt: idx("Produktart"),
  geschmack: idx("Geschmack"),
  senior: idx("Senior"),
  welpeKitten: idx("Welpe_Kitten"),
  eigen: idx("Eigenschaften"),
  bio: idx("Bio"),
  vegan: idx("Vegan"),
  futtertyp: idx("Futterart_Gesetz"),
  inverkehr: idx("Inverkehrb"),
  lager: idx("Lagerhinweis"),
  zutaten: idx("Zutaten"),
  zusatz: idx("Zusatzstoffe"),
  weiteres: idx("WeitereDaten"),
  rohfett: idx("Rohfett"),
  rohprotein: idx("Rohprotein"),
  rohasche: idx("Rohasche"),
  rohfaser: idx("Rohfaser"),
  feucht: idx("Feuchtigkeit"),
  empfehlungen: idx("Empfehlungen"),
  arg1: idx("Argument1"),
  arg2: idx("Argument2"),
  arg3: idx("Argument3"),
};

const yarrah = rows
  .slice(1)
  .filter((r) => (r[COL.marke] || "").trim().toLowerCase() === "yarrah");

console.log(`Found ${yarrah.length} Yarrah rows in CSV.`);

// ---------- helpers ----------
const slugify = (s) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

const stripHtml = (s) =>
  (s || "")
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .trim();

const num = (s) => {
  if (!s) return 0;
  const v = parseFloat(String(s).replace(",", "."));
  return Number.isFinite(v) ? v : 0;
};

const buildWeight = (r) => {
  const netto = (r[COL.netto] || "").trim();
  const einheit = (r[COL.inhaltseinheit] || "").trim();
  if (!netto) return r[COL.einheit] || "";
  const n = num(netto);
  if (einheit === "g" && n >= 1000 && n % 1000 === 0) {
    return `${n / 1000} kg`;
  }
  return `${netto.replace(".", ",")} ${einheit}`.trim();
};

const detectCategory = (r) => {
  const prodArt = (r[COL.prodArt] || "").toLowerCase();
  const tier = (r[COL.tier] || "").toLowerCase();
  if (
    prodArt.includes("snack") ||
    prodArt.includes("kausnack") ||
    prodArt.includes("keks")
  )
    return "snacks";
  if (tier.includes("katze")) return "katzen";
  if (tier.includes("hund")) return "hunde";
  return "katzen";
};

const isFoodProduct = (r) => {
  const prodArt = (r[COL.prodArt] || "").toLowerCase();
  // Skip non-food items (litter, poop bags, accessories)
  if (prodArt.includes("kotbeutel")) return false;
  if (prodArt.includes("katzenstreu") || prodArt.includes("streu")) return false;
  return true;
};

const detectBadges = (r) => {
  const badges = [];
  if (String(r[COL.bio]) === "1") badges.push("bio");
  if (String(r[COL.vegan]) === "1") badges.push("vegan");
  const eigen = (r[COL.eigen] || "").toLowerCase();
  if (eigen.includes("getreidefrei")) badges.push("getreidefrei");
  if (eigen.includes("glutenfrei") && !badges.includes("getreidefrei"))
    badges.push("glutenfrei");
  return badges;
};

const detectSubcategory = (r) => {
  const prodArt = (r[COL.prodArt] || "").trim();
  return prodArt || undefined;
};

const swatchFor = (cat, prodArt) => {
  const p = (prodArt || "").toLowerCase();
  if (cat === "snacks") return "#7c3a2e";
  if (p.includes("trocken")) return "#3d6b54";
  if (p.includes("nass") || p.includes("pastete") || p.includes("häpp"))
    return "#9a4a3c";
  if (cat === "katzen") return "#e8c46b";
  return "#1f4d3a";
};

// Build nutrition list, filtering empty
const nutritionFor = (r) => {
  const items = [
    ["Rohprotein", r[COL.rohprotein]],
    ["Rohfett", r[COL.rohfett]],
    ["Rohasche", r[COL.rohasche]],
    ["Rohfaser", r[COL.rohfaser]],
    ["Feuchtigkeit", r[COL.feucht]],
  ];
  return items
    .filter(([, v]) => v && String(v).trim() && String(v).trim() !== "0")
    .map(([label, v]) => ({
      label,
      value: `${String(v).replace(".", ",")} %`,
    }));
};

// ---------- copy images and build records ----------
const products = [];
let copied = 0;
const usedSlugs = new Set();

for (const r of yarrah) {
  const artNr = (r[COL.artNr] || "").trim();
  if (!artNr) continue;
  if (!isFoodProduct(r)) continue;

  const srcPng = resolve(PNG_DIR, `${artNr}.png`);
  if (!existsSync(srcPng)) {
    console.warn(`  ! missing image for ${artNr} (${r[COL.name]?.slice(0, 50)})`);
    continue;
  }

  // copy main image
  const dstPng = resolve(OUT_IMAGES, `${artNr}.png`);
  copyFileSync(srcPng, dstPng);
  copied++;

  // additional images (H = Hauptbild back? K = "Kontext"?) — copy if exist
  const images = [`/images/products/${artNr}.png`];
  for (const suffix of ["H", "K"]) {
    const extra = resolve(PNG_DIR, `${artNr}${suffix}.png`);
    if (existsSync(extra)) {
      copyFileSync(extra, resolve(OUT_IMAGES, `${artNr}${suffix}.png`));
      images.push(`/images/products/${artNr}${suffix}.png`);
      copied++;
    }
  }

  const name = (r[COL.name] || "").trim();
  const sub = (r[COL.sub] || "").trim();
  const baseSlug = slugify(name);
  let slug = baseSlug;
  let i = 2;
  while (usedSlugs.has(slug)) slug = `${baseSlug}-${i++}`;
  usedSlugs.add(slug);

  const cat = detectCategory(r);
  const subcat = detectSubcategory(r);
  const description = stripHtml(r[COL.desc]) ||
    `${name}${sub ? " — " + sub : ""}.`;
  const shortDescription = stripHtml(r[COL.short]) ||
    description.split("\n")[0].slice(0, 220);
  const ingredients = stripHtml(r[COL.zutaten]) ||
    "Zutatenliste auf Anfrage.";

  const args = [r[COL.arg1], r[COL.arg2], r[COL.arg3]]
    .map((s) => stripHtml(s))
    .filter(Boolean);

  const product = {
    slug,
    artNr,
    name,
    subtitle: sub || null,
    category: cat,
    subcategory: subcat || null,
    price: num(r[COL.price]) || num(r[COL.uvp]),
    uvp: num(r[COL.uvp]) || null,
    weight: buildWeight(r),
    rating: 4.4 + (Math.abs(parseInt(artNr, 10)) % 6) / 10, // 4.4–4.9 deterministic
    reviewCount: 30 + (Math.abs(parseInt(artNr, 10)) % 250),
    shortDescription,
    description,
    ingredients,
    additives: stripHtml(r[COL.zusatz]) || null,
    nutrition: nutritionFor(r),
    feedingGuide: stripHtml(r[COL.empfehlungen]) || null,
    storage: stripHtml(r[COL.lager]) || null,
    flavor: (r[COL.geschmack] || "").trim() || null,
    arguments: args,
    badges: detectBadges(r),
    swatch: swatchFor(cat, r[COL.prodArt]),
    images,
    related: [],
  };

  products.push(product);
}

console.log(`Copied ${copied} images. Built ${products.length} products.`);

// ---------- compute related: same category, similar product type ----------
for (const p of products) {
  const sameCat = products
    .filter((o) => o.slug !== p.slug && o.category === p.category)
    .sort((a, b) => {
      const aSub = a.subcategory === p.subcategory ? 1 : 0;
      const bSub = b.subcategory === p.subcategory ? 1 : 0;
      return bSub - aSub;
    });
  p.related = sameCat.slice(0, 6).map((o) => o.slug);
}

// ---------- copy logo ----------
if (existsSync(OUT_LOGO_SRC)) {
  copyFileSync(OUT_LOGO_SRC, OUT_LOGO_DST);
  console.log("Copied Yarrah logo.");
}

// ---------- emit data/products.ts ----------
const tsHeader = `// =============================================================================
//  ARTIKEL-DATENBANK — Yarrah-Sortiment
// =============================================================================
//  AUTOMATISCH GENERIERT aus podatci/artikeldaten_futternachbar.csv
//  durch scripts/import-yarrah.mjs.
//
//  Manuelle Änderungen werden beim nächsten Lauf überschrieben.
//  Um neue Artikel hinzuzufügen: in der CSV ergänzen oder dieses File
//  nach einem Lauf manuell anpassen.
//
//  Bilder liegen in /public/images/products/<ArtNr>.png
// =============================================================================

export type Category = "hunde" | "katzen" | "snacks";

export type Badge = "bio" | "vegan" | "glutenfrei" | "getreidefrei" | "neu";

export type NutritionItem = { label: string; value: string };

export type Product = {
  slug: string;
  artNr: string;
  name: string;
  subtitle: string | null;
  category: Category;
  subcategory: string | null;
  price: number;
  uvp: number | null;
  weight: string;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  ingredients: string;
  additives: string | null;
  nutrition: NutritionItem[];
  feedingGuide: string | null;
  storage: string | null;
  flavor: string | null;
  arguments: string[];
  badges: Badge[];
  swatch: string;
  images: string[];
  related: string[];
};

`;

const productsLiteral = `export const products: Product[] = ${JSON.stringify(
  products,
  null,
  2,
)};\n\n`;

const helpers = `export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const getProductsByCategory = (cat: Category): Product[] =>
  products.filter((p) => p.category === cat);

export const getRelatedProducts = (p: Product): Product[] =>
  p.related
    .map((slug) => getProductBySlug(slug))
    .filter((x): x is Product => Boolean(x));

export const getFeaturedProducts = (count = 4): Product[] =>
  [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, count);
`;

writeFileSync(OUT_DATA, tsHeader + productsLiteral + helpers, "utf8");
console.log(`Wrote ${OUT_DATA} with ${products.length} products.`);
