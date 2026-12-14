// Re-cut gallery frames at explicit pixel offsets. Usage: node recrop.mjs <src.png> <outDir> <slug> <top1> <top2> <top3>
import sharp from 'sharp';
import path from 'node:path';
const [src, out, slug, ...tops] = process.argv.slice(2);
const { width } = await sharp(src).metadata();
const h = Math.round(width * 0.625);
for (let i = 0; i < tops.length; i++) {
  await sharp(src).extract({ left: 0, top: Number(tops[i]), width, height: h }).resize({ width: 1400 }).webp({ quality: 78 }).toFile(path.join(out, `${slug}-${i + 1}.webp`));
}
console.log('ok');
