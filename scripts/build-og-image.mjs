/**
 * Generates the Open Graph card served at /og.jpg.
 *
 * Built once and committed rather than rendered per request: link previews are
 * fetched by crawlers that give up quickly and cache hard, so a plain static
 * file is the most dependable thing to hand them.
 *
 * Run with `node scripts/build-og-image.mjs` after changing the brand assets.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const asset = (p) => path.join(root, p);

// Facebook, Telegram and X all read 1200x630 without re-cropping.
const WIDTH = 1200;
const HEIGHT = 630;

const BRAND = { r: 11, g: 16, b: 22 };

/** Dark wash over the forest, plus a green glow behind the product. */
const OVERLAY = Buffer.from(`
  <svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%"   stop-color="#070b0f" stop-opacity="0.97"/>
        <stop offset="55%"  stop-color="#070b0f" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="#070b0f" stop-opacity="0.55"/>
      </linearGradient>
      <radialGradient id="glow" cx="0.72" cy="0.55" r="0.45">
        <stop offset="0%"   stop-color="#22c55e" stop-opacity="0.30"/>
        <stop offset="100%" stop-color="#22c55e" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#fade)"/>
    <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>
    <rect x="0" y="${HEIGHT - 6}" width="${WIDTH}" height="6" fill="#22c55e"/>
  </svg>
`);

const background = await sharp(asset("public/images/hero-forest.webp"))
  .resize(WIDTH, HEIGHT, { fit: "cover", position: "centre" })
  .toBuffer();

const logo = await sharp(asset("public/images/logo-mark.png"))
  .resize({ width: 300, withoutEnlargement: true })
  .toBuffer();

const unit = await sharp(asset("public/images/hero-unit.webp"))
  .resize({ width: 560, withoutEnlargement: true })
  .toBuffer();

const unitMeta = await sharp(unit).metadata();
const logoMeta = await sharp(logo).metadata();

const card = await sharp({
  create: {
    width: WIDTH,
    height: HEIGHT,
    channels: 4,
    background: { ...BRAND, alpha: 1 },
  },
})
  .composite([
    { input: background, blend: "over" },
    { input: OVERLAY, blend: "over" },
    {
      input: unit,
      left: WIDTH - unitMeta.width - 40,
      top: Math.round((HEIGHT - unitMeta.height) / 2) + 20,
    },
    { input: logo, left: 72, top: Math.round((HEIGHT - logoMeta.height) / 2) },
  ])
  .jpeg({ quality: 88, chromaSubsampling: "4:4:4" })
  .toBuffer();

await writeFile(asset("public/og.jpg"), card);

const { size } = await sharp(card).metadata();
console.log(`public/og.jpg — ${WIDTH}x${HEIGHT}, ${Math.round((size ?? card.length) / 1024)} KB`);
