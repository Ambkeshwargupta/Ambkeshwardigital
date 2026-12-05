import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const source = resolve(root, 'public', 'og-image.svg');
const destination = resolve(root, 'public', 'og-image.png');

await sharp(source, { density: 144 })
  .resize(1200, 630, { fit: 'fill' })
  .png({ compressionLevel: 9, palette: false })
  .toFile(destination);

console.log('Generated 1200 x 630 Open Graph PNG.');
