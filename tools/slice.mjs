// Slice a tall screenshot into chunks for review. Usage: node slice.mjs <png> <chunkHeight>
import sharp from 'sharp';
const [file, ch] = process.argv.slice(2);
const { width, height } = await sharp(file).metadata();
const H = Number(ch);
let i = 0;
for (let top = 0; top < height; top += H, i++) {
  await sharp(file).extract({ left: 0, top, width, height: Math.min(H, height - top) }).toFile(file.replace('.png', `_${i}.png`));
}
console.log(width, height, i);
