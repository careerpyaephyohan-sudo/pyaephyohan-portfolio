const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const source = path.join(__dirname, 'resume.html');
const outputDir = path.join(root, 'output', 'pdf');
const previewDir = path.join(root, 'tmp', 'pdfs');
const output = path.join(outputDir, 'Pyae-Phyo-Han-Resume.pdf');

(async () => {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.mkdirSync(previewDir, { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1020, height: 1320 }, deviceScaleFactor: 1 });
    await page.goto(pathToFileURL(source).href, { waitUntil: 'load' });
    await page.emulateMedia({ media: 'print' });
    const layout = await page.evaluate(() => ({
      pageHeight: document.documentElement.scrollHeight,
      sheetHeight: document.querySelector('.sheet').getBoundingClientRect().height,
      sheetScrollHeight: document.querySelector('.sheet').scrollHeight,
      content: document.querySelector('.sheet').innerText,
    }));
    if (!layout.content.includes('Myanmar Info Tech') || !layout.content.includes('NTT Data Myanmar')) {
      throw new Error('Résumé content is incomplete.');
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.emulateMedia({ media: 'screen' });
    await page.screenshot({ path: path.join(previewDir, 'Pyae-Phyo-Han-Resume-preview.png'), fullPage: true });
    await page.emulateMedia({ media: 'print' });
    await page.pdf({ path: output, format: 'letter', printBackground: true, preferCSSPageSize: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
    const pages = (fs.readFileSync(output).toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
    if (pages !== 1) throw new Error(`Expected a one-page résumé PDF; generated ${pages} pages.`);
    console.log(JSON.stringify({ output, pages, ...layout }, null, 2));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
