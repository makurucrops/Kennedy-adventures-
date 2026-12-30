import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const roots = ["public/photos", "public/photos/blog"];
const exts = new Set([".jpg", ".jpeg"]);

async function walk(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(fullPath);
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!exts.has(ext)) continue;

    const outPath = fullPath.replace(/\.(jpe?g)$/i, ".webp");
    const maxWidth = fullPath.includes("hero") || fullPath.includes("banner") ? 1600 : 1200;

    await sharp(fullPath)
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(outPath);

    console.log("Converted:", outPath);
  }
}

for (const r of roots) {
  await walk(r);
}
