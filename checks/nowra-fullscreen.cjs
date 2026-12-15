const fs = require('fs');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || '/Users/pyaephyohan/NOWRA-Student-Personal-AI/node_modules/playwright');

(async () => {
  fs.mkdirSync('checks/output', { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  const results = [];
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('http://127.0.0.1:4173/?view=portfolio', { waitUntil: 'domcontentloaded' });
  await page.locator('#projects').scrollIntoViewIfNeeded();
  const app = page.frameLocator('#nowra-demo');
  await app.locator('#main').waitFor();

  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => portfolioTheme.set(value), theme);
    await page.waitForFunction(value => document.querySelector('#nowra-demo')?.contentDocument?.documentElement?.dataset.theme === value, theme);
    const appHeader = await app.locator('.mobile-brand-lockup').evaluate(node => {
      const rect = node.getBoundingClientRect();
      return { center: Math.abs(rect.left + rect.width / 2 - innerWidth / 2), menu: !!document.querySelector('#mobile-more-toggle'), profile: !!document.querySelector('#topProfile'), bottom: !!document.querySelector('#nav'), github: !!document.querySelector('.mobile-brand a[href*="github.com"]') };
    });
    results.push({ theme, check: 'Original app header is centered and contains no injected GitHub link', passed: appHeader.center <= 2 && appHeader.menu && appHeader.profile && appHeader.bottom && !appHeader.github, details: appHeader });

    await page.locator('#demo-fullscreen').click();
    await page.waitForFunction(() => document.querySelector('#demo-device').parentElement === document.body && document.querySelector('#demo-device').classList.contains('expanded'));
    const fullscreen = await page.evaluate(() => {
      const device = document.querySelector('#demo-device'); const rect = device.getBoundingClientRect();
      return { parent: device.parentElement === document.body, viewport: rect.x === 0 && rect.y === 0 && rect.width === innerWidth && rect.height === innerHeight, topLayer: Number(getComputedStyle(device).zIndex) > 1000, hitInside: device.contains(document.elementFromPoint(innerWidth - 8, 8)), navInert: document.querySelector('body > nav').inert, noOverflow: document.documentElement.scrollWidth <= innerWidth };
    });
    results.push({ theme, check: 'Fullscreen is isolated above portfolio layers and fits viewport', passed: Object.values(fullscreen).every(Boolean), details: fullscreen });
    if (theme === 'light') await page.screenshot({ path: 'checks/output/nowra-fullscreen-mobile-light.png' });
    if (theme === 'dark') await page.screenshot({ path: 'checks/output/nowra-fullscreen-mobile-dark.png' });

    await page.locator('#demo-fullscreen').click();
    await page.waitForFunction(() => !document.querySelector('#demo-device').classList.contains('expanded') && document.querySelector('#demo-device').parentElement !== document.body);
    results.push({ theme, check: 'Close Fullscreen restores original position and portfolio navigation', passed: !(await page.locator('body > nav').evaluate(node => node.inert)) });
  }

  for (const [width, height] of [[844, 390], [768, 1024], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    for (const theme of ['light', 'dark']) {
      await page.evaluate(value => portfolioTheme.set(value), theme);
      await page.waitForFunction(value => document.querySelector('#nowra-demo')?.contentDocument?.documentElement?.dataset.theme === value, theme);
      await page.locator('#demo-fullscreen').click();
      await page.waitForFunction(() => document.querySelector('#demo-device').parentElement === document.body);
      await app.locator('.mobile-brand-lockup').waitFor();
      const layout = await page.evaluate(() => {
        const device = document.querySelector('#demo-device'), rect = device.getBoundingClientRect();
        const logo = device.querySelector('iframe').contentDocument.querySelector('.mobile-brand-lockup').getBoundingClientRect();
        return { fits: rect.x === 0 && rect.y === 0 && rect.width === innerWidth && rect.height === innerHeight, centered: Math.abs(logo.left + logo.width / 2 - device.querySelector('iframe').contentWindow.innerWidth / 2) < 2, noOverflow: document.documentElement.scrollWidth <= innerWidth };
      });
      results.push({ theme, width, height, check: 'Fullscreen fit and centered NOWRA header at responsive viewport', passed: layout.fits && layout.centered && layout.noOverflow, details: layout });
      if (width === 1440 && theme === 'dark') await page.screenshot({ path: 'checks/output/nowra-fullscreen-desktop.png' });
      await page.locator('#demo-fullscreen').click();
      await page.waitForFunction(() => !document.querySelector('#demo-device').classList.contains('expanded'));
    }
  }

  await page.locator('#demo-fullscreen').click();
  await page.waitForFunction(() => document.querySelector('#demo-device').parentElement === document.body);
  page.on('dialog', dialog => dialog.accept());
  await app.locator('#demo-reset').click();
  await app.locator('#main').waitFor();
  results.push({ check: 'Reset Demo reloads app while fullscreen remains active', passed: await page.locator('#demo-device').evaluate(node => node.parentElement === document.body && node.classList.contains('expanded')) });

  await app.locator('#demo-banner a[href*="index.html"]').click();
  await page.waitForFunction(() => location.hash === '#projects' && !document.querySelector('#demo-device').classList.contains('expanded'));
  results.push({ check: 'Back to Portfolio closes fullscreen and returns to Projects', passed: await page.evaluate(() => location.hash === '#projects' && document.querySelector('#demo-device').parentElement !== document.body) });

  await browser.close();
  const report = { results, errors, passed: results.filter(result => result.passed).length, total: results.length };
  fs.writeFileSync('checks/output/nowra-fullscreen.json', JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  if (errors.length || report.passed !== report.total) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
