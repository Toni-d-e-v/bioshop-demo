// Copy a curated set of component sources into public/templates/ as static
// text files so the in-browser code editor can fetch them at runtime.
//
// The editor treats the templates as read-only references; user edits are
// stored in localStorage. In production this is what a deploy pipeline would
// rebuild from on every save.

import { promises as fs } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DEST = resolve(ROOT, "public/templates/components");

const FILES = [
  "Header.tsx",
  "Footer.tsx",
  "Hero.tsx",
  "ProductCard.tsx",
  "ThemeBlock.tsx",
  "FeaturedSection.tsx",
  "BadgeStrip.tsx",
  "Breadcrumb.tsx",
  "CategoryStrip.tsx",
  "CartDrawer.tsx",
];

const main = async () => {
  await fs.mkdir(DEST, { recursive: true });
  for (const name of FILES) {
    const src = resolve(ROOT, "components", name);
    const dst = resolve(DEST, name);
    try {
      const content = await fs.readFile(src, "utf8");
      await fs.writeFile(dst, content, "utf8");
      process.stdout.write(`  ✓ ${name}\n`);
    } catch (err) {
      process.stderr.write(`  ✗ ${name} — ${err.message}\n`);
    }
  }
  const manifest = {
    generatedAt: new Date().toISOString(),
    files: FILES,
  };
  await fs.writeFile(
    resolve(ROOT, "public/templates/manifest.json"),
    JSON.stringify(manifest, null, 2),
    "utf8",
  );
  process.stdout.write(`Templates synced → public/templates/ (${FILES.length} files)\n`);
};

main().catch((err) => {
  process.stderr.write(`sync-templates failed: ${err.message}\n`);
  process.exit(1);
});
