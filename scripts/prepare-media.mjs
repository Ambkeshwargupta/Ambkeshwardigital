import { mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const mediaDirectory = resolve(root, 'public', 'media');
const assets = [
  'dheeraj-jewellers.jpg',
  'priya-makeover.jpg',
  'rama-cloth-store.jpg',
  'vk-jewellers.jpg'
];
const widths = [360, 640];

await mkdir(mediaDirectory, { recursive: true });

// Decode the exact portrait supplied for this portfolio and create the production asset.
const portraitBase64Path = resolve(root, 'scripts', 'assets', 'ambkeshwar-portrait.webp.b64');
const portraitBase64 = (await readFile(portraitBase64Path, 'utf8')).trim();
const portraitBuffer = Buffer.from(portraitBase64, 'base64');
const portraitMetadata = await sharp(portraitBuffer, { failOn: 'error' }).metadata();
if (portraitMetadata.format !== 'webp' || !portraitMetadata.width || !portraitMetadata.height) {
  throw new Error('The supplied Ambkeshwar portrait is not a valid WebP image.');
}
await sharp(portraitBuffer, { failOn: 'error' })
  .rotate()
  .resize({ width: 840, withoutEnlargement: true, fit: 'inside' })
  .webp({ quality: 86, effort: 5 })
  .toFile(resolve(mediaDirectory, 'ambkeshwar-portrait.webp'));
console.log('Prepared the supplied Ambkeshwar portrait for the portfolio.');

for (const filename of assets) {
  const source = resolve(mediaDirectory, filename);
  const metadata = await sharp(source, { failOn: 'error' }).metadata();
  if (!metadata.width || !metadata.height || !['jpeg', 'jpg'].includes(metadata.format)) {
    throw new Error('Expected a valid JPEG source image: ' + filename);
  }

  const extension = filename.lastIndexOf('.');
  const stem = filename.slice(0, extension);

  for (const width of widths) {
    const resized = sharp(source, { failOn: 'error' })
      .rotate()
      .resize({ width, withoutEnlargement: false, fit: 'inside' });

    const webpPath = resolve(mediaDirectory, stem + '-' + width + '.webp');
    const avifPath = resolve(mediaDirectory, stem + '-' + width + '.avif');

    await resized.clone().webp({ quality: 80, effort: 4 }).toFile(webpPath);
    await resized.clone().avif({ quality: 52, effort: 4 }).toFile(avifPath);
    console.log('Optimized ' + filename + ' at ' + width + 'px');
  }
}
