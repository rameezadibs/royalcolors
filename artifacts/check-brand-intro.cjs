const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    for (const width of process.argv.includes('--lifecycle-only') ? [] : [320, 360, 375, 390, 414, 430, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto('http://localhost:3000');
      const intro = page.locator('.rc-intro-root');
      await intro.waitFor();
      // Start each sequence after the development server has compiled the route.
      await page.evaluate(() => sessionStorage.clear());
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.locator('svg[aria-label="Royal Colors Crowned Lion"]').waitFor();
      let baseline;
      for (const [index, delay] of [450, 650, 700, 750].entries()) {
        await page.waitForTimeout(delay);
        const frame = await page.evaluate(() => {
          const elements = ['Royal Colors Crowned Lion', 'ROYAL COLORS', 'Design & Artwork Services L.L.C.'].map(label => {
            const el = document.querySelector(`svg[aria-label="${label}"]`);
            const box = el.getBoundingClientRect();
            return { x: box.x, y: box.y, width: box.width, height: box.height, overflow: getComputedStyle(el).overflow };
          });
          return {
            elements,
            homepage: getComputedStyle(document.querySelector('.homepage-shell')).visibility,
            overflow: document.documentElement.scrollWidth > innerWidth,
            wordmarks: document.querySelectorAll('svg[aria-label="ROYAL COLORS"]').length,
          };
        });
        assert.equal(frame.wordmarks, 1);
        assert.equal(frame.overflow, false);
        assert.equal(frame.homepage, 'hidden');
        for (const el of frame.elements) {
          assert.equal(el.overflow, 'hidden');
          assert(el.x >= 0 && el.x + el.width <= width + 1);
          if (width < 1024) assert(Math.abs(el.x + el.width / 2 - width / 2) < 1);
        }
        if (baseline) assert.deepEqual(frame.elements, baseline);
        baseline = frame.elements;
        if (width === 390 || width === 1440) {
          await page.screenshot({ path: `artifacts/intro-${width}-frame-${index}.png` });
        }
      }
      await page.waitForTimeout(1600);
      assert.equal(await intro.count(), 0);
      assert.equal(await page.locator('[aria-label="Pause headline animation"]').count(), 0);
      assert.equal(await page.locator('.homepage-shell').evaluate(el => getComputedStyle(el).visibility), 'visible');
      assert.equal(await page.evaluate(() => document.body.style.overflow), '');
      await page.reload();
      assert.equal(await intro.isVisible(), false, 'same-session reload skips intro before hydration');
      console.log(`PASS ${width}px: stable intermediate frames, clipped regions, centred layout, clean completion and session skip`);
      await page.close();
    }
    for (const mode of ['resize', 'reduced', 'storage-blocked']) {
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        reducedMotion: mode === 'reduced' ? 'reduce' : 'no-preference',
      });
      if (mode === 'storage-blocked') {
        await page.addInitScript(() => {
          Storage.prototype.setItem = () => { throw new Error('Storage unavailable'); };
        });
      }
      await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
      const intro = page.locator('.rc-intro-root');
      await intro.waitFor();
      if (mode === 'resize') {
        await page.waitForTimeout(1800);
        await page.setViewportSize({ width: 768, height: 900 });
        await page.waitForTimeout(1000);
        assert.equal(await page.locator('svg[aria-label="ROYAL COLORS"]').count(), 1);
        assert.equal(await page.locator('svg[aria-label="ROYAL COLORS"]').evaluate(el => getComputedStyle(el.parentElement).clipPath), 'inset(0px 0% 0px 0px)');
        await page.keyboard.press('Escape');
      }
      await intro.waitFor({ state: 'detached', timeout: 6000 });
      assert.equal(await page.evaluate(() => document.documentElement.dataset.rcIntro), 'skip');
      assert.equal(await page.evaluate(() => document.body.style.overflow), '');
      console.log(`PASS ${mode}: sequence completes and releases scroll lock`);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
