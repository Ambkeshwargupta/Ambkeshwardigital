import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const root = process.cwd();
const baseURL = 'http://127.0.0.1:4173/Ambkeshwardigital/';
const outputDirectory = root + '/artifacts/qa';
const widths = [360, 390, 768, 1280, 1920];
const results = { viewports: [], keyboard: {}, reducedMotion: {}, noWebGL: {}, slow4G: {} };

await mkdir(outputDirectory, { recursive: true });

const server = spawn('npm', [
  'run', 'preview', '--',
  '--host', '127.0.0.1',
  '--port', '4173',
  '--strictPort'
], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });

let serverOutput = '';
server.stdout.on('data', chunk => { serverOutput += chunk.toString(); });
server.stderr.on('data', chunk => { serverOutput += chunk.toString(); });

async function waitForServer() {
  const start = Date.now();
  while (Date.now() - start < 30000) {
    try {
      const response = await fetch(baseURL);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  throw new Error('Vite preview did not become ready. Output:\n' + serverOutput);
}

const browser = await chromium.launch({
  headless: true,
  args: ['--disable-dev-shm-usage', '--no-sandbox']
});

try {
  await waitForServer();

  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      deviceScaleFactor: width <= 390 ? 2 : 1,
      isMobile: width <= 390,
      hasTouch: width <= 390,
      reducedMotion: 'no-preference'
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    const errors = [];
    console.log('QA viewport start:', width);
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(baseURL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.locator('.preloader').waitFor({ state: 'detached', timeout: 8000 }).catch(() => {});
    await page.locator('.hero h1').waitFor({ state: 'visible', timeout: 10000 });
    await page.evaluate(() => Promise.race([document.fonts.ready.then(() => true), new Promise(resolve => setTimeout(() => resolve(false), 2500))]));

    if (width <= 899) {
      await page.locator('.silk-mobile-fallback').waitFor({ state: 'visible', timeout: 3000 });
    } else {
      await page.locator('.silk-scene').waitFor({ state: 'attached', timeout: 15000 });
    }

    const layout = await page.evaluate(() => ({
      viewport: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      titleVisible: Boolean(document.querySelector('.hero h1')?.getBoundingClientRect().width),
      sections: ['#work', '#services', '#process', '#about', '#contact'].map(id => ({
        id,
        count: document.querySelectorAll(id).length
      })),
      missingImages: [...document.images]
        .filter(img => img.loading !== 'lazy' && (!img.complete || img.naturalWidth === 0))
        .map(img => img.currentSrc || img.src)
    }));
    assert.ok(layout.documentWidth <= width + 1, width + 'px viewport has horizontal overflow: ' + layout.documentWidth);
    assert.ok(layout.titleVisible, width + 'px hero headline is not visible');
    assert.ok(layout.sections.every(section => section.count === 1), width + 'px section IDs are duplicated or missing');
    assert.deepEqual(layout.missingImages, [], width + 'px has a missing eager image');
    assert.deepEqual(errors, [], width + 'px JavaScript errors: ' + errors.join('; '));

    await page.screenshot({ path: outputDirectory + '/viewport-' + width + '.png', fullPage: false, animations: 'disabled' });
    results.viewports.push({ width, ...layout, pageErrors: errors });
    console.log('QA viewport passed:', width, JSON.stringify(layout));
    await context.close();
  }

  // Keyboard-only test: menu focus stays inside the modal surface and returns after close.
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    console.log('QA keyboard navigation start');
    await page.goto(baseURL, { waitUntil: 'domcontentloaded' });
    await page.locator('.preloader').waitFor({ state: 'detached', timeout: 8000 }).catch(() => {});
    await page.locator('.menu-button').focus();
    await page.keyboard.press('Enter');
    const menu = page.locator('#site-navigation-dialog');
    await menu.waitFor({ state: 'visible' });
    await page.waitForFunction(() => document.activeElement?.closest('#site-navigation-dialog') !== null);
    const focusedInside = await page.evaluate(() => Boolean(document.activeElement?.closest('#site-navigation-dialog')));
    await page.keyboard.press('Shift+Tab');
    const wrappedFocusInside = await page.evaluate(() => Boolean(document.activeElement?.closest('#site-navigation-dialog')));
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'detached', timeout: 3000 });
    const focusReturned = await page.evaluate(() => document.activeElement?.classList?.contains('menu-button') ?? false);
    assert.ok(focusedInside && wrappedFocusInside && focusReturned, 'Keyboard menu focus management failed');
    results.keyboard = { focusedInside, wrappedFocusInside, focusReturned };
    console.log('QA keyboard navigation passed');
    await context.close();
  }

  // Case dialog: verify that native nested scrolling is enabled while Lenis is paused.
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    console.log('QA case dialog start');
    await page.goto(baseURL, { waitUntil: 'domcontentloaded' });
    await page.locator('.preloader').waitFor({ state: 'detached', timeout: 8000 }).catch(() => {});
    const firstCase = page.locator('.case-panel-trigger').first();
    await firstCase.scrollIntoViewIfNeeded();
    await firstCase.click();
    const dialog = page.getByRole('dialog', { name: /Dheeraj Jewellers/ });
    await dialog.waitFor({ state: 'visible', timeout: 5000 });
    const dialogState = await page.evaluate(() => ({
      bodyLocked: document.body.classList.contains('dialog-open'),
      lenisPrevent: Boolean(document.querySelector('.case-dialog')?.hasAttribute('data-lenis-prevent')),
      overflowY: getComputedStyle(document.querySelector('.case-dialog')).overflowY,
      hasScrollableContent: document.querySelector('.case-dialog').scrollHeight >= document.querySelector('.case-dialog').clientHeight
    }));
    assert.ok(dialogState.bodyLocked && dialogState.lenisPrevent, 'Case dialog did not lock background scrolling or enable native dialog scroll');
    assert.ok(['auto', 'scroll'].includes(dialogState.overflowY), 'Case dialog is not scrollable');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached', timeout: 3000 });
    results.keyboard.caseDialog = dialogState;
    console.log('QA case dialog passed:', JSON.stringify(dialogState));
    await context.close();
  }

  // Reduced-motion mode: ensure preference is respected and the CSS silk fallback is static.
  {
    console.log('QA reduced motion start');
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      reducedMotion: 'reduce'
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    await page.goto(baseURL, { waitUntil: 'domcontentloaded' });
    await page.locator('.preloader').waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});
    const reduced = await page.evaluate(() => ({
      preference: matchMedia('(prefers-reduced-motion: reduce)').matches,
      goldSweepDuration: getComputedStyle(document.querySelector('.hero-line-last em')).animationDuration,
      silkDisplay: getComputedStyle(document.querySelector('.silk-scene') || document.querySelector('.silk-fallback')).display
    }));
    assert.ok(reduced.preference, 'Reduced motion preference did not reach the page');
    assert.ok(reduced.goldSweepDuration === '1e-05s' || reduced.goldSweepDuration === '0.00001s' || reduced.goldSweepDuration === '0s', 'Gold sweep is still animated in reduced-motion mode: ' + reduced.goldSweepDuration);
    results.reducedMotion = reduced;
    console.log('QA reduced motion passed:', JSON.stringify(reduced));
    await context.close();
  }

  // No-WebGL mode: force context creation to fail and verify that the designed fallback appears.
  {
    console.log('QA no-WebGL start');
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await context.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type, ...args) {
        if (typeof type === 'string' && /webgl|experimental-webgl/i.test(type)) return null;
        return original.call(this, type, ...args);
      };
    });
    const page = await context.newPage();
    await page.goto(baseURL, { waitUntil: 'domcontentloaded' });
    await page.locator('.preloader').waitFor({ state: 'detached', timeout: 8000 }).catch(() => {});
    await page.locator('.silk-scene').waitFor({ state: 'attached', timeout: 15000 });
    await page.waitForFunction(() => document.querySelector('.silk-scene')?.classList.contains('silk-scene-fallback'), null, { timeout: 10000 });
    results.noWebGL = { fallbackVisible: await page.locator('.silk-scene.silk-scene-fallback').count() === 1 };
    assert.ok(results.noWebGL.fallbackVisible, 'No-WebGL visual fallback was not activated');
    console.log('QA no-WebGL passed');
    await context.close();
  }

  // Throttled mobile 4G: capture lab LCP and CLS observations. These are lab readings, not field CWV.
  {
    console.log('QA throttled 4G start');
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true
    });
    const page = await context.newPage();
    await page.addInitScript(() => {
      window.__labVitals = { lcp: 0, cls: 0, longestEvent: 0 };
      try {
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) window.__labVitals.lcp = entry.startTime;
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__labVitals.cls += entry.value;
        }).observe({ type: 'layout-shift', buffered: true });
        if (PerformanceObserver.supportedEntryTypes.includes('event')) {
          new PerformanceObserver(list => {
            for (const entry of list.getEntries()) window.__labVitals.longestEvent = Math.max(window.__labVitals.longestEvent, entry.duration);
          }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
        }
      } catch {}
    });
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 150,
      downloadThroughput: 200000,
      uploadThroughput: 90000,
      connectionType: 'cellular4g'
    });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.goto(baseURL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.locator('.hero h1').waitFor({ state: 'visible', timeout: 20000 });
    await page.waitForTimeout(3500);
    const vitals = await page.evaluate(() => window.__labVitals);
    results.slow4G = {
      network: '4G-like 1.6 Mbps down / 0.72 Mbps up / 150 ms RTT',
      cpuThrottle: '4x slowdown',
      labLCPms: Math.round(vitals.lcp),
      labCLS: Number(vitals.cls.toFixed(4)),
      longestObservedEventMs: Math.round(vitals.longestEvent)
    };
    await context.close();
    console.log('QA throttled 4G passed:', JSON.stringify(results.slow4G));
  }

  await writeFile(outputDirectory + '/qa-results.json', JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
  server.kill('SIGTERM');
}
