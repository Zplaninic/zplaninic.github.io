// Headless Chrome helpers: print an HTML string to a PDF, or take a screenshot of it.
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const chrome = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));

function run(html, out, args) {
  if (!chrome) {
    console.error('No Chrome, Brave or Chromium found. Set CHROME to the browser binary.');
    process.exit(1);
  }
  const dir = mkdtempSync(join(tmpdir(), 'cv-'));
  try {
    const page = join(dir, 'page.html');
    writeFileSync(page, html);
    mkdirSync(dirname(out), { recursive: true });
    execFileSync(chrome, ['--headless=new', '--disable-gpu', ...args, pathToFileURL(page).href], { stdio: 'ignore' });
    console.log('wrote', out);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

export const printPdf = (html, out) =>
  // Chrome writes the user agent into the PDF's Creator field
  run(html, out, ['--no-pdf-header-footer', '--user-agent=Zvonimir Planinic', `--print-to-pdf=${out}`]);

export const screenshot = (html, out, width, height) =>
  run(html, out, ['--hide-scrollbars', `--window-size=${width},${height}`, `--screenshot=${out}`]);
