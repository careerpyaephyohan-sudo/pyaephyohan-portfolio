const fs = require('fs');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || '/Users/pyaephyohan/NOWRA-Student-Personal-AI/node_modules/playwright');

(async () => {
  fs.mkdirSync('checks/output/visual-audit', { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:4173/?view=portfolio', { waitUntil: 'domcontentloaded' });
  await page.locator('#tab-education').click();
  await page.waitForFunction(() => {
    const img = document.querySelector('.edu-logo-cuny-shared img');
    return document.querySelector('#education')?.hidden === false && img?.complete && img.naturalWidth > 0;
  });

  const views = [
    ...[320, 375, 390, 414, 430, 480, 768, 1024, 1280, 1440, 1920, 2560, 3440]
      .map(width => ({ width, height: width <= 480 ? 844 : width <= 1024 ? 1024 : 1000, orientation: 'portrait' })),
    ...[[568, 320], [667, 375], [844, 390], [1024, 600], [1280, 720], [1920, 1080]]
      .map(([width, height]) => ({ width, height, orientation: 'landscape' }))
  ];
  const results = [];

  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => portfolioTheme.set(value), theme);
    for (const view of views) {
      await page.setViewportSize({ width: view.width, height: view.height });
      await page.evaluate(value => portfolioTheme.set(value), theme);
      await page.locator('#tab-education').click();
      await page.locator('#education').scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector('.edu-logo-cuny-shared img')?.complete);
      const metrics = await page.evaluate(() => {
        const rect = node => {
          const { x, y, width, height, right, bottom } = node.getBoundingClientRect();
          return { x, y, width, height, right, bottom };
        };
        const logo = document.querySelector('.edu-logo-cuny-shared img');
        const button = document.querySelector('.brand-home');
        const nav = document.querySelector('body > nav');
        const terminal = document.querySelector('#profile-terminal');
        const demo = document.querySelector('#demo-device');
        const overflow = [...document.querySelectorAll('body *')].filter(node => {
          const style = getComputedStyle(node), box = node.getBoundingClientRect();
          return style.display !== 'none' && style.visibility !== 'hidden' && box.width > 0 && box.right > innerWidth + 1
            && !node.closest('iframe') && !node.matches('canvas,#portfolio-vfx-canvas,#portfolio-cursor-glow,#portfolio-cursor-point');
        }).slice(0, 8).map(node => ({ tag: node.tagName, id: node.id, className: String(node.className), right: Math.round(node.getBoundingClientRect().right) }));
        return {
          viewport: { width: innerWidth, height: innerHeight, document: document.documentElement.scrollWidth },
          logo: { box: rect(logo), natural: [logo.naturalWidth, logo.naturalHeight], objectFit: getComputedStyle(logo).objectFit, objectPosition: getComputedStyle(logo).objectPosition },
          brand: rect(button), nav: rect(nav), terminal: rect(terminal), demo: rect(demo), overflow
        };
      });
      const passed = metrics.logo.box.width === 150 && metrics.logo.box.height === 55
        && metrics.logo.natural[0] === 1200 && metrics.logo.natural[1] === 1200
        && metrics.logo.objectFit === 'cover' && metrics.logo.objectPosition.includes('50%')
        && metrics.viewport.document <= view.width && metrics.overflow.length === 0
        && metrics.brand.right <= view.width + 1 && metrics.nav.right <= view.width + 1;
      results.push({ theme, ...view, passed, metrics });
      await page.screenshot({
        path: `checks/output/visual-audit/${view.orientation}-${view.width}-${theme}.png`,
        animations: 'disabled'
      });
    }
  }

  const comparisons = [];
  for (const view of views) {
    const light = results.find(result => result.theme === 'light' && result.width === view.width && result.height === view.height);
    const dark = results.find(result => result.theme === 'dark' && result.width === view.width && result.height === view.height);
    const same = ['width', 'height'].every(key => light.metrics.logo.box[key] === dark.metrics.logo.box[key])
      && ['width', 'height'].every(key => light.metrics.brand[key] === dark.metrics.brand[key])
      && ['width', 'height'].every(key => light.metrics.nav[key] === dark.metrics.nav[key]);
    comparisons.push({ width: view.width, height: view.height, orientation: view.orientation, passed: same });
  }

  await browser.close();
  const report = {
    screenSizes: views.length,
    themeViews: results.length,
    passed: results.filter(result => result.passed).length + comparisons.filter(result => result.passed).length,
    total: results.length + comparisons.length,
    results,
    lightDarkDimensionComparisons: comparisons,
    errors
  };
  fs.writeFileSync('checks/output/visual-audit.json', JSON.stringify(report, null, 2));
  console.log(JSON.stringify({
    screenSizes: report.screenSizes,
    themeViews: report.themeViews,
    passed: report.passed,
    total: report.total,
    failed: results.filter(result => !result.passed).map(({ theme, width, height, orientation, metrics }) => ({ theme, width, height, orientation, overflow: metrics.overflow, logo: metrics.logo.box, document: metrics.viewport.document })),
    themeDimensionFailures: comparisons.filter(result => !result.passed),
    errors
  }, null, 2));
  if (report.passed !== report.total || errors.length) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
