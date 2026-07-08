import sharp from 'sharp';
import { readdirSync, mkdirSync, statSync } from 'fs';
import { join } from 'path';

const SRC = './estilos';
const DST = './estilos/web';
mkdirSync(DST, { recursive: true });

const files = readdirSync(SRC).filter(f => f.endsWith('.png'));
console.log(`Found ${files.length} PNGs to convert`);

for (const f of files) {
  const src = join(SRC, f);
  const out = join(DST, f.replace('.png', '.jpg'));
  console.log(`Processing ${f}...`);

  const meta = await sharp(src).metadata();
  console.log(`  Input: ${meta.width}x${meta.height}`);

  await sharp(src)
    .resize(4096, 2048, { fit: 'fill' })
    .jpeg({ quality: 80 })
    .toFile(out);

  const size = statSync(out).size;
  console.log(`  Output: 4096x2048 JPEG → ${(size / 1024 / 1024).toFixed(2)} MB`);
}

console.log('Done!');
