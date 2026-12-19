import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const mediaDirectory = resolve(root, 'public', 'media');
const manifestPath = resolve(root, 'src', 'generated-media.json');

await mkdir(mediaDirectory, { recursive: true });

// Preserve and optimise the original supplied portrait; it remains the fallback.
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
  .webp({ quality: 84, effort: 4 })
  .toFile(resolve(mediaDirectory, 'ambkeshwar-portrait.webp'));

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (entry.isFile() && /\.(jpe?g|png)$/i.test(entry.name)) files.push(fullPath);
  }
  return files;
}

const manifest = {};
const sources = await walk(mediaDirectory);

for (const source of sources) {
  const metadata = await sharp(source, { failOn: 'error' }).metadata();
  if (!metadata.width || !metadata.height || !['jpeg', 'jpg', 'png'].includes(metadata.format)) {
    console.warn('Skipping unsupported media:', relative(mediaDirectory, source));
    continue;
  }

  const relativeSource = relative(mediaDirectory, source).split('\\').join('/');
  const extension = extname(source);
  const stem = source.slice(0, -extension.length);
  const candidates = [480, 960, 1440].filter(width => width < metadata.width);
  if (metadata.width <= 1440) candidates.push(metadata.width);
  const widths = [...new Set(candidates)].sort((a, b) => a - b);

  const variants = [];
  for (const width of widths) {
    const output = stem + '-w' + width + '.webp';
    await sharp(source, { failOn: 'error' })
      .rotate()
      .resize({ width, withoutEnlargement: true, fit: 'inside' })
      .webp({ quality: width <= 480 ? 76 : 81, effort: 4 })
      .toFile(output);

    const outputMetadata = await sharp(output).metadata();
    variants.push({
      src: relative(mediaDirectory, output).split('\\').join('/'),
      width: outputMetadata.width || width
    });
  }

  manifest[relativeSource] = variants;
  console.log('Optimised ' + relativeSource + ': ' + variants.map(v => v.width).join(', ') + 'w');
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log('Generated responsive media manifest for ' + Object.keys(manifest).length + ' images.');
