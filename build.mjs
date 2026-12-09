// Static site generator. Content lives in src/content.mjs; run: node build.mjs
// Output: index.html, about.html, projects.html, projects/*.html (plain HTML), plus the files
// programs read: robots.txt, sitemap.xml, cv.md, llms.txt and llms-full.txt.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { PROJECTS, LINKS, ABOUT, PROJECTS_LEAD } from './src/content.mjs';
import { shell } from './src/layout.mjs';
import { cvBody, aboutBody, projectsBody, detailBody } from './src/pages.mjs';
import { profileLd } from './src/structured.mjs';
import { cvMd, llmsTxt, llmsFull } from './src/markdown.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const NAME = 'Zvonimir Planinić';
const CV_TITLE = `${NAME} · Full-Stack Engineer, back-end focus`;
const out = (rel, text) => {
  const f = join(ROOT, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, text);
  console.log('wrote', rel);
};

// Every page of the site. `path` is the address under LINKS.site, empty for the CV at the root.
const PAGES = [
  {
    file: 'index.html',
    title: CV_TITLE,
    depth: 0,
    tab: 'cv',
    body: cvBody,
    footer: 'Curriculum Vitae, 2026',
    jsonLd: profileLd(CV_TITLE),
  },
  {
    file: 'about.html',
    title: `About · ${NAME}`,
    depth: 0,
    tab: 'about',
    body: aboutBody,
    footer: 'About, 2026',
    desc: `About ${NAME}. ${ABOUT.lead}`,
  },
  {
    file: 'projects.html',
    title: `Projects · ${NAME}`,
    depth: 0,
    tab: 'projects',
    body: projectsBody,
    footer: 'Projects, 2026',
    desc: `Projects by ${NAME}. ${PROJECTS_LEAD}`,
  },
  ...PROJECTS.map((p, i) => ({
    file: `projects/${p.id}.html`,
    title: `${p.title} · ${NAME}`,
    depth: 1,
    tab: 'projects',
    body: detailBody(i),
    footer: 'Projects, 2026',
    desc: `${p.lead} ${p.org}, ${p.years}. ${p.role}.`,
  })),
].map((p) => ({ ...p, path: p.file === 'index.html' ? '' : p.file }));

for (const { file, ...page } of PAGES) out(file, shell(page));

// Crawlers named here follow only their own group, so each group repeats the rules. Everything is
// allowed: search, use in AI answers and training. Content-Signal is Cloudflare's convention for
// saying so; crawlers that do not know the line skip it.
const SIGNAL = 'Content-Signal: search=yes, ai-input=yes, ai-train=yes';
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
];
out(
  'robots.txt',
  `User-agent: *
${SIGNAL}
Allow: /

${AI_BOTS.map((b) => `User-agent: ${b}`).join('\n')}
${SIGNAL}
Allow: /

Sitemap: ${LINKS.site}sitemap.xml
`,
);
out(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${LINKS.site}${p.path}</loc></url>`).join('\n')}
</urlset>
`,
);
out('cv.md', cvMd());
out('llms.txt', llmsTxt());
out('llms-full.txt', llmsFull());
