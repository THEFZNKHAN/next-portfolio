// Turns maptoposter PNG renders into the web images the site uses.
// Usage: node scripts/build-map.mjs <landscape.png> <portrait.png>
import sharp from "sharp";

const [landscape, portrait] = process.argv.slice(2);
if (!landscape || !portrait) {
  console.error("Usage: node scripts/build-map.mjs <landscape.png> <portrait.png>");
  process.exit(1);
}

const jobs = [
  [landscape, { width: 2400 }, "public/map/new-delhi"],
  [portrait, { width: 1080 }, "public/map/new-delhi-portrait"],
];

for (const [src, resize, out] of jobs) {
  await sharp(src).resize(resize).avif({ quality: 45, effort: 9 }).toFile(`${out}.avif`);
  await sharp(src).resize(resize).webp({ quality: 70, effort: 6 }).toFile(`${out}.webp`);
  console.log(`wrote ${out}.avif / .webp`);
}

await sharp(landscape)
  .resize({ width: 1200, height: 630, fit: "cover" })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile("src/assets/og-map.jpg");
console.log("wrote src/assets/og-map.jpg");
