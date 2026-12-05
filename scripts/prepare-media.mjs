import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const assets = [
  ['ambkeshwar-portrait.jpg.b64', 'ambkeshwar-portrait.jpg'],
  ['dheeraj-jewellers.jpg.b64', 'dheeraj-jewellers.jpg'],
  ['priya-makeover.jpg.b64', 'priya-makeover.jpg'],
  ['rama-cloth-store.jpg.b64', 'rama-cloth-store.jpg'],
  ['vk-jewellers.jpg.b64', 'vk-jewellers.jpg']
];

for (const [source, target] of assets) {
  const encoded = (await readFile(resolve(root, 'media-source', source), 'utf8')).trim();
  if (!/^[A-Za-z0-9+/=]+$/.test(encoded)) throw new Error('Invalid encoded media source: ' + source);
  const bytes = Buffer.from(encoded, 'base64');
  if (bytes.length < 1000 || bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error('Media validation failed for ' + source);
  const destination = resolve(root, 'public', 'media', target);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, bytes);
  console.log('Prepared ' + target + ' (' + bytes.length + ' bytes)');
}
