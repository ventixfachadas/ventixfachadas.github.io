const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const dir = path.join(__dirname, "..", "public", "photo");
const MAX_SIDE = 1400;
const QUALITY = 82;

async function main() {
  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .sort();

  console.log(`Converting ${files.length} images...`);

  let ok = 0;
  let fail = 0;

  for (const file of files) {
    const input = path.join(dir, file);
    const base = file.replace(/\.(jpe?g|png)$/i, "");
    const output = path.join(dir, `${base}.webp`);

    try {
      const before = fs.statSync(input).size;
      await sharp(input)
        .rotate()
        .resize({
          width: MAX_SIDE,
          height: MAX_SIDE,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: QUALITY })
        .toFile(output);

      const after = fs.statSync(output).size;
      fs.unlinkSync(input);
      ok += 1;
      console.log(
        `OK  ${file}  ${(before / 1024 / 1024).toFixed(2)}MB -> ${(after / 1024 / 1024).toFixed(2)}MB`
      );
    } catch (err) {
      fail += 1;
      console.error(`FAIL ${file}:`, err.message);
    }
  }

  const webps = fs
    .readdirSync(dir)
    .filter((f) => /\.webp$/i.test(f))
    .sort();

  const lines = webps.map((f) => `  "/photo/${encodeURIComponent(f)}"`);
  const photosTs = `export const PROJECT_PHOTOS = [\n${lines.join(",\n")}\n] as const;\n`;
  fs.writeFileSync(
    path.join(__dirname, "..", "src", "data", "project-photos.ts"),
    photosTs
  );

  const sitePath = path.join(__dirname, "..", "src", "lib", "site.ts");
  let site = fs.readFileSync(sitePath, "utf8");
  site = site
    .replace(
      /export const HERO_IMAGE = "[^"]+";/,
      'export const HERO_IMAGE = "/photo/IMG_20260725_142042.webp";'
    )
    .replace(
      /export const TRUST_CENTER_IMAGE = "[^"]+";/,
      'export const TRUST_CENTER_IMAGE = "/photo/IMG_20260717_200355.webp";'
    )
    .replace(
      /export const EMPRESA_IMAGE = "[^"]+";/,
      'export const EMPRESA_IMAGE = "/photo/IMG_20260714_125702.webp";'
    );
  fs.writeFileSync(sitePath, site);

  console.log(`\nDone. ok=${ok} fail=${fail} webp=${webps.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
