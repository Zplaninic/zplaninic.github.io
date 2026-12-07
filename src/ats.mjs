// Plain single-column CV for PDF export: one text flow in reading order, standard section names,
// system fonts, no cards or columns, so applicant tracking systems extract it cleanly.
import { esc } from './svg.mjs';
import { LINKS, JOBS, CV_PROJECTS, EDUCATION, LANGUAGES } from './content.mjs';

const NAME = 'Zvonimir Planinić';
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const text = (html) => html.replace(/<[^>]+>/g, '');
// Parsers read "2024 - 2026" more reliably than an en dash without spaces.
const span = (when) => when.replace('–', ' - ');
const cap = (v) => v[0].toUpperCase() + v.slice(1);
const link = (url) => `<a href="${url}">${bare(url)}</a>`;

const CSS = `
@page { size: A4; margin: 13mm 16mm; }
* { box-sizing: border-box; }
body { margin: 0; font: 10.5pt/1.42 Helvetica, Arial, sans-serif; color: #111; }
a { color: inherit; text-decoration: none; }
h1 { font-size: 21pt; line-height: 1.1; margin: 0; }
.headline { font-size: 11.5pt; font-weight: 700; margin: 3pt 0 0; }
.contact { margin: 4pt 0 0; color: #333; }
h2 { font-size: 10.5pt; letter-spacing: 0.06em; text-transform: uppercase; margin: 13pt 0 5pt; padding-bottom: 2pt; border-bottom: 0.75pt solid #999; }
p { margin: 0; }
.job { margin-top: 9pt; }
.job h3, .job h3 + p, .job .desc { break-after: avoid; }
li, .stack { break-inside: avoid; }
.stack { break-before: avoid; }
.job:first-of-type { margin-top: 0; }
h2 + .job { margin-top: 0; }
.job h3 { font-size: 10.5pt; margin: 0; display: flex; justify-content: space-between; gap: 12pt; }
.job h3 span { font-weight: 400; white-space: nowrap; }
.job .org { font-weight: 700; }
.job .desc { color: #333; }
ul { margin: 3pt 0 0; padding-left: 13pt; }
li { margin: 1pt 0; }
.stack { margin-top: 3pt; }
.rows p { display: flex; justify-content: space-between; gap: 12pt; }
`;

export function atsPage(
  { headline, pitch, skills, jobs = JOBS, projects = CV_PROJECTS },
  { email = LINKS.email, phone = '' } = {},
) {
  // Two lines, so the email never leaves the row wrapping in the middle of the links.
  const contact = [
    [
      `${LINKS.location} (${LINKS.workPermit})`,
      email && `<a href="mailto:${esc(email)}">${esc(email)}</a>`,
      phone && esc(phone),
    ],
    ['linkedin', 'github', ...(LINKS.siteLive ? ['site'] : [])].map((k) => link(LINKS[k])),
  ].map((row) => row.filter(Boolean).join(' | '));

  const job = (j) => `
  <div class="job">
    <h3>${esc(j.title)} <span>${span(j.when)}</span></h3>
    <p><span class="org">${esc(j.orgPlain ?? text(j.org))}</span>, ${esc(j.where)}</p>
    <p class="desc">${esc(j.desc)}</p>
    <ul>${j.bullets.map(([, v]) => `<li>${esc(cap(v))}</li>`).join('')}</ul>
    <p class="stack"><b>Technologies:</b> ${esc(j.stack)}</p>${
      j.links?.length
        ? `\n    <p><b>Public ${j.links.length > 1 ? 'repositories' : 'repository'}:</b> ${j.links.map(([, url]) => link(url)).join(', ')}</p>`
        : ''
    }
  </div>`;

  const project = (p) => `
  <div class="job">
    <h3>${esc(p.title)} <span>${span(p.when)}</span></h3>
    <p>${link(p.url)}</p>
    <p class="desc">${esc(p.desc)}</p>
    <ul>${p.bullets.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>
    <p class="stack"><b>Technologies:</b> ${esc(p.stack)}</p>
  </div>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${NAME} - CV</title>
<meta name="author" content="${NAME}">
<style>${CSS}</style>
</head>
<body>
<h1>${NAME}</h1>
<p class="headline">${esc(headline)}</p>
<p class="contact">${contact.join('<br>')}</p>

<h2>Summary</h2>
<p>${esc(pitch)}</p>

<h2>Skills</h2>
${skills.map((s) => `<p><b>${esc(s.group)}:</b> ${s.items.map(esc).join(', ')}</p>`).join('\n')}

<h2>Experience</h2>${jobs.map(job).join('')}

<h2>Projects</h2>${projects.map(project).join('')}

<h2>Education</h2>
<div class="rows">
${EDUCATION.map(([when, what, where]) => `<p><span><b>${esc(what)}</b>, ${esc(where)}</span> <span>${span(when)}</span></p>`).join('\n')}
</div>

<h2>Languages</h2>
<p>${LANGUAGES.map(([lang, level]) => `${lang} (${level})`).join(', ')}</p>
</body>
</html>
`;
}
