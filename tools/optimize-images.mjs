// Converts raw screenshots into optimized WebP assets for the portfolio.
// Usage: node optimize-images.mjs <sourceDir> <clientPublicDir> [file=slug,file=slug]
// With a mapping argument only those files are processed and brand assets are left untouched.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const [src, pub, mapArg] = process.argv.slice(2);
const map = mapArg ? Object.fromEntries(mapArg.split(',').map((kv) => kv.split('='))) : {
  '1.png': 'autoglow', '2.png': 'rovelinen', '3.png': 'minabakes', '4.png': 'minimap',
  '5.png': 'socialmart', '6.png': 'maison-cottonverse', '7.png': 'naturasak',
};
const out = path.join(pub, 'images', 'projects');
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(path.join(pub, 'images', 'brand'), { recursive: true });

for (const [file, slug] of Object.entries(map)) {
  const input = path.join(src, file);
  const { width, height } = await sharp(input).metadata();
  // Full-length page (for case-study scroll viewer)
  await sharp(input, { limitInputPixels: false }).resize({ width: 1200 }).webp({ quality: 72 }).toFile(path.join(out, `${slug}.webp`));
  // Cover (above the fold)
  const frameH = Math.round(width * 0.625); // 16:10
  await sharp(input).extract({ left: 0, top: 0, width, height: frameH }).resize({ width: 1400 }).webp({ quality: 80 }).toFile(path.join(out, `${slug}-cover.webp`));
  // Gallery frames from deeper in the page
  const positions = [0.22, 0.45, 0.68];
  for (let i = 0; i < positions.length; i++) {
    const top = Math.min(height - frameH, Math.round(height * positions[i]));
    await sharp(input).extract({ left: 0, top, width, height: frameH }).resize({ width: 1400 }).webp({ quality: 78 }).toFile(path.join(out, `${slug}-${i + 1}.webp`));
  }
  console.log('done', slug, width, height);
}
if (mapArg) process.exit(0);
const logo = path.join(src, '8.png');
await sharp(logo).resize(256).png().toFile(path.join(pub, 'images', 'brand', 'logo.png'));
await sharp(logo).resize(96).webp({ quality: 90 }).toFile(path.join(pub, 'images', 'brand', 'logo-sm.webp'));
await sharp(logo).resize(64).png().toFile(path.join(pub, 'favicon.png'));
await sharp(logo).resize(180).png().toFile(path.join(pub, 'apple-touch-icon.png'));
// Open Graph image: dark canvas with logo
const logoBuf = await sharp(logo).resize(380).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#111312' } })
  .composite([{ input: logoBuf, gravity: 'center' }]).png().toFile(path.join(pub, 'og-image.png'));
console.log('brand assets done');
