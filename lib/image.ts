// SVG placeholder generator — verwendet falls ein Produkt noch keine Bilddatei hat.
// Returns a data: URI that <Image> kann direkt anzeigen.

import type { Product } from "@/data/products";

const svgToDataUri = (svg: string): string =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

const lighten = (hex: string, amount = 0.4): string => {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
};

const darken = (hex: string, amount = 0.25): string => {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const mix = (c: number) => Math.round(c * (1 - amount));
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
};

/** Generates a stylized "package shot" placeholder. */
export const productPlaceholder = (
  product: Pick<Product, "swatch" | "name" | "category">,
  variant = 0,
): string => {
  const base = product.swatch;
  const light = lighten(base, 0.55);
  const dark = darken(base, 0.3);
  const initial = product.name.charAt(0).toUpperCase();

  // Slight variation per index so gallery thumbnails look different
  const rotate = (variant * 8) % 24;
  const skew = variant === 0 ? 0 : 4 - variant;

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${light}"/>
      <stop offset="1" stop-color="${lighten(base, 0.75)}"/>
    </linearGradient>
    <linearGradient id="pkg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${base}"/>
      <stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <radialGradient id="shadow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="rgba(0,0,0,0.18)"/>
      <stop offset="1" stop-color="rgba(0,0,0,0)"/>
    </radialGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)"/>
  <ellipse cx="300" cy="490" rx="180" ry="20" fill="url(#shadow)"/>
  <g transform="translate(180 110) rotate(${rotate} 120 200) skewX(${skew})">
    <rect x="0" y="0" width="240" height="380" rx="12" fill="url(#pkg)"/>
    <rect x="14" y="20" width="212" height="6" rx="3" fill="rgba(255,255,255,0.5)"/>
    <rect x="14" y="34" width="160" height="6" rx="3" fill="rgba(255,255,255,0.35)"/>
    <circle cx="120" cy="170" r="58" fill="rgba(255,255,255,0.85)"/>
    <text x="120" y="190" font-family="Georgia, serif" font-size="60" font-weight="700"
          fill="${dark}" text-anchor="middle">${initial}</text>
    <rect x="14" y="280" width="212" height="60" rx="6" fill="rgba(0,0,0,0.18)"/>
    <rect x="24" y="294" width="100" height="8" rx="4" fill="rgba(255,255,255,0.6)"/>
    <rect x="24" y="312" width="60" height="6" rx="3" fill="rgba(255,255,255,0.4)"/>
  </g>
</svg>`;

  return svgToDataUri(svg.trim());
};

/** Get the right image src for a product — real file if present, else placeholder. */
export const productImageSrc = (
  product: Product,
  index = 0,
): string => {
  if (product.images.length > 0) {
    return product.images[Math.min(index, product.images.length - 1)];
  }
  return productPlaceholder(product, index);
};

/** True wenn die Bilder als Data-URI generiert werden (für `unoptimized` Hinweis). */
export const isPlaceholderImage = (product: Product): boolean =>
  product.images.length === 0;

/** Number of images to show in gallery (real or placeholder). */
export const productImageCount = (product: Product): number =>
  product.images.length > 0 ? product.images.length : 4;

/** Generates a soft thematic illustration for hero / theme blocks. */
export const themePlaceholder = (
  swatch: string,
  motif: "puppy" | "advice" | "snack" | "story" | "values" | "promise" | "hero",
): string => {
  const light = lighten(swatch, 0.4);
  const dark = darken(swatch, 0.25);

  const motifPaths: Record<string, string> = {
    puppy: `<g transform="translate(280 240)">
      <ellipse cx="0" cy="40" rx="120" ry="22" fill="rgba(0,0,0,0.1)"/>
      <circle cx="0" cy="-20" r="80" fill="${dark}"/>
      <circle cx="-40" cy="-60" r="22" fill="${dark}"/>
      <circle cx="40" cy="-60" r="22" fill="${dark}"/>
      <circle cx="-22" cy="-22" r="6" fill="#1a1a1a"/>
      <circle cx="22" cy="-22" r="6" fill="#1a1a1a"/>
      <ellipse cx="0" cy="0" rx="14" ry="10" fill="#1a1a1a"/>
    </g>`,
    advice: `<g transform="translate(300 220)">
      <rect x="-110" y="-60" width="220" height="120" rx="14" fill="${dark}"/>
      <rect x="-90" y="-40" width="160" height="8" rx="4" fill="rgba(255,255,255,0.7)"/>
      <rect x="-90" y="-20" width="120" height="8" rx="4" fill="rgba(255,255,255,0.5)"/>
      <rect x="-90" y="0" width="180" height="8" rx="4" fill="rgba(255,255,255,0.5)"/>
      <circle cx="80" cy="-70" r="34" fill="#f4c13a"/>
      <text x="80" y="-60" font-family="Georgia, serif" font-size="44" font-weight="700"
            fill="${dark}" text-anchor="middle">?</text>
    </g>`,
    snack: `<g transform="translate(300 230)">
      <ellipse cx="0" cy="60" rx="160" ry="20" fill="rgba(0,0,0,0.1)"/>
      <rect x="-120" y="-80" width="240" height="140" rx="60" fill="${dark}"/>
      <ellipse cx="-60" cy="-30" rx="14" ry="20" fill="${light}"/>
      <ellipse cx="20" cy="0" rx="14" ry="20" fill="${light}"/>
      <ellipse cx="80" cy="-40" rx="14" ry="20" fill="${light}"/>
    </g>`,
    story: `<g transform="translate(300 240)">
      <circle cx="0" cy="0" r="120" fill="${dark}" opacity="0.85"/>
      <circle cx="0" cy="0" r="80" fill="${light}"/>
      <circle cx="0" cy="0" r="40" fill="${dark}"/>
    </g>`,
    values: `<g transform="translate(300 240)">
      <path d="M 0 -100 L 100 -20 L 60 80 L -60 80 L -100 -20 Z" fill="${dark}"/>
      <path d="M -30 0 L -10 30 L 40 -30" stroke="${light}" stroke-width="14" fill="none" stroke-linecap="round"/>
    </g>`,
    promise: `<g transform="translate(300 240)">
      <circle cx="0" cy="0" r="100" fill="${dark}"/>
      <text x="0" y="20" font-family="Georgia, serif" font-size="80" font-weight="700"
            fill="${light}" text-anchor="middle">✓</text>
    </g>`,
    hero: `<g>
      <circle cx="500" cy="260" r="180" fill="${dark}" opacity="0.9"/>
      <circle cx="380" cy="380" r="60" fill="${light}"/>
      <circle cx="600" cy="160" r="40" fill="#f4c13a" opacity="0.6"/>
    </g>`,
  };

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${light}"/>
      <stop offset="1" stop-color="${lighten(swatch, 0.6)}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="480" fill="url(#bg)"/>
  ${motifPaths[motif] ?? ""}
</svg>`;

  return svgToDataUri(svg.trim());
};
