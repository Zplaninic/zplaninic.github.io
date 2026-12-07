// Writes Zvonimir_Planinic_CV.pdf, the plain CV from src/ats.mjs that the site's Download CV button
// points to, and assets/og.png, the link preview card from src/og.mjs. Both are committed.
// A phone number can be added through cv.local.json ({ "phone": "..." }), which is gitignored; it would
// then be in the committed PDF.
// Run: node cv.mjs   (set CHROME to the browser binary if it is not found)
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { atsPage } from './src/ats.mjs';
import { ogPage } from './src/og.mjs';
import { printPdf, screenshot } from './src/print.mjs';
import { CV } from './src/content.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const LOCAL = join(ROOT, 'cv.local.json');

const local = existsSync(LOCAL) ? JSON.parse(readFileSync(LOCAL, 'utf8')) : {};
const contact = Object.fromEntries(Object.entries(local).filter(([, v]) => v));

printPdf(atsPage(CV, contact), join(ROOT, 'Zvonimir_Planinic_CV.pdf'));
screenshot(ogPage(), join(ROOT, 'assets', 'og.png'), 1200, 630);
