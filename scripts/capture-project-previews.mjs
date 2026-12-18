import { mkdir, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const output = resolve('public/media/projects');
const targets = [
  { key: 'omni', url: 'https://omnimedia.allcognix.com/' },
  { key: 'cogni', url: 'https://cognicloud.allcognix.com/' },
  { key: 'shield', url: 'https://ambkeshwargupta.github.io/OfferShield/' },
  { key: 'fasal', url: 'https://ambkeshwargupta.github.io/FASALSATHI/' },
  { key: 'pack', url: 'https://newcoder355.github.io/SIH-PACKAGING-PROTOTYPE/' },
  { key: 'vayu', url: 'https://ambkeshwargupta.github.io/SwachhVayu-AI/' }
];

await mkdir(output, { recursive: true });

let browser;
try {
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
} catch (error) {
  console.warn('Homepage captures skipped: Chromium could not launch. The designed previews will be used.', error.message);
  process.exit(0);
}

try {
  for (const target of targets) {
    const destination = resolve(output, target.key + '-homepage.webp');
    let page;
    try {
      page = await browser.newPage({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 1,
        colorScheme: 'light',
        reducedMotion: 'reduce'
      });
      page.setDefaultNavigationTimeout(30000);
      page.on('dialog', dialog => dialog.dismiss().catch(() => {}));
      const response = await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      if (!response || response.status() >= 400) {
        throw new Error('Homepage returned ' + (response?.status() ?? 'no response'));
      }
      await page.waitForLoadState('networkidle', { timeout: 7000 }).catch(() => {});
      await page.evaluate(() => Promise.race([
        document.fonts?.ready ?? Promise.resolve(),
        new Promise(resolve => setTimeout(resolve, 1800))
      ]));
      await page.evaluate(() => {
        document.querySelectorAll('video, canvas').forEach(node => {
          if (node.tagName === 'VIDEO') node.pause?.();
        });
      });
      const screenshot = await page.screenshot({ type: 'jpeg', quality: 88, animations: 'disabled' });
      await sharp(screenshot, { failOn: 'error' })
        .resize({ width: 1440, withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toFile(destination);
      console.log('Captured project homepage:', target.key, target.url);
    } catch (error) {
      await rm(destination, { force: true }).catch(() => {});
      console.warn('Using designed interface fallback for', target.key + ':', error.message);
    } finally {
      await page?.close().catch(() => {});
    }
  }
} finally {
  await browser.close().catch(() => {});
}
