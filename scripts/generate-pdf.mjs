import { chromium } from 'playwright';
import { copyFile, readdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

(async () => {
  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const page = await browser.newPage();

    const files = await readdir('..');
    const htmlFile = files.find((fileName) => /\.html$/i.test(fileName));

    if (!htmlFile) {
      throw new Error('HTML file not found');
    }

    const htmlPath = path.resolve('..', htmlFile);
    const fileUrl = pathToFileURL(htmlPath).href;

    await page.goto(fileUrl, {
      waitUntil: 'networkidle',
    });

    await page.pdf({
      path: `../${htmlFile}.pdf`,
      format: 'A4',
      printBackground: true,
      scale: 1.2,
    });

    console.log('PDF successfully generated!');
  } finally {
    await browser.close();
  }
})();
