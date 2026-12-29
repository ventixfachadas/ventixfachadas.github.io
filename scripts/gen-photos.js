const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "photo");
const out = path.join(__dirname, "..", "src", "data", "project-photos.ts");

const files = fs
  .readdirSync(dir)
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  .sort();

const lines = files.map((f) => `  "/photo/${encodeURIComponent(f)}"`);
const content = `export const PROJECT_PHOTOS = [\n${lines.join(",\n")}\n] as const;\n`;

fs.writeFileSync(out, content);
console.log(`Wrote ${files.length} photos to project-photos.ts`);
