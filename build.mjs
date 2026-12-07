// Static site generator for web/. Content lives in src/content.mjs; run: node build.mjs
// Output: index.html, about.html, projects.html, projects/*.html (plain HTML, no runtime JS).
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { PROJECTS } from './src/content.mjs';
import { shell } from './src/layout.mjs';
import { cvBody, aboutBody, projectsBody, detailBody } from './src/pages.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const out = (rel, html) => {
  const f = join(ROOT, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, html);
  console.log('wrote', rel);
};
out(
  'index.html',
  shell({
    title: 'Zvonimir Planinić · Full-Stack Engineer, back-end focus',
    depth: 0,
    tab: 'cv',
    body: cvBody,
    footer: 'Curriculum Vitae, 2026',
  }),
);
out(
  'about.html',
  shell({
    title: 'About · Zvonimir Planinić',
    depth: 0,
    tab: 'about',
    body: aboutBody,
    footer: 'About, 2026',
    path: 'about.html',
  }),
);
out(
  'projects.html',
  shell({
    title: 'Projects · Zvonimir Planinić',
    depth: 0,
    tab: 'projects',
    body: projectsBody,
    footer: 'Projects, 2026',
    path: 'projects.html',
  }),
);
PROJECTS.forEach((p, i) =>
  out(
    `projects/${p.id}.html`,
    shell({
      title: `${p.title} · Zvonimir Planinić`,
      depth: 1,
      tab: 'projects',
      body: detailBody(i),
      footer: 'Projects, 2026',
      path: `projects/${p.id}.html`,
    }),
  ),
);
