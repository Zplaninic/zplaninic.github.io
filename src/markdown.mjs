// The site as plain text for language models and other programs: cv.md (the CV),
// llms.txt (a short index, see llmstxt.org) and llms-full.txt (CV, About and every project in one file).
// All of it comes from content.mjs, so it says the same as the HTML pages.
import { DIAGRAMS } from './diagrams.mjs';
import { DESC, HEADLINE, LINKS, JOBS, PROJECTS, CV_PROJECTS, EDUCATION, LANGUAGES, ABOUT, CV } from './content.mjs';

const NAME = 'Zvonimir Planinić';
const PDF = `${LINKS.site}Zvonimir_Planinic_CV.pdf`;
const url = (href) => (/^https?:/.test(href) ? href : LINKS.site + href);
const cap = (v) => v[0].toUpperCase() + v.slice(1);
const unesc = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
// The content's small HTML subset (links, entities) as Markdown.
const md = (html) => unesc(html.replace(/<a href="([^"]+)">(.*?)<\/a>/g, (_, href, t) => `[${t}](${url(href)})`));
const project = (id) => PROJECTS.find((p) => p.id === id);
const page = (id) => `${LINKS.site}projects/${id}.html`;
const join = (...blocks) => blocks.filter(Boolean).join('\n\n');

const contact = () =>
  [
    `- Location: ${LINKS.location} (${LINKS.workPermit})`,
    `- Email: ${LINKS.email}`,
    `- LinkedIn: ${LINKS.linkedin}`,
    `- GitHub: ${LINKS.github}`,
    `- Website: ${LINKS.site}`,
    `- CV as PDF: ${PDF}`,
  ].join('\n');

const job = (j) =>
  join(
    `### ${j.title}, ${md(j.org)}`,
    `${j.when} · ${j.where}`,
    j.desc,
    j.bullets.map(([k, v]) => `- **${k}:** ${cap(v)}`).join('\n'),
    `Technologies: ${j.stack}`,
    j.projects.length && `Project pages: ${j.projects.map((id) => `[${project(id).title}](${page(id)})`).join(', ')}`,
    j.links?.length && `Public code: ${j.links.map(([label, href]) => `[${label}](${href})`).join(', ')}`,
  );

const cvProject = (p) =>
  join(
    `### ${p.title}`,
    `${p.when} · ${p.url}`,
    p.desc,
    p.bullets.map((b) => `- ${b}`).join('\n'),
    `Technologies: ${p.stack}`,
  );

// CV sections, shared by cv.md and llms-full.txt.
const cvSections = ({ projects = true } = {}) =>
  join(
    `## Summary\n\n${CV.pitch}`,
    `## Skills\n\n${CV.skills.map((s) => `- **${s.group}:** ${s.items.join(', ')}`).join('\n')}`,
    `## Experience\n\n${JOBS.map(job).join('\n\n')}`,
    projects && `## Projects\n\n${CV_PROJECTS.map(cvProject).join('\n\n')}`,
    `## Education\n\n${EDUCATION.map(([when, what, where]) => `- ${what}, ${where} (${when})`).join('\n')}`,
    `## Languages\n\n${LANGUAGES.map(([lang, level]) => `- ${lang} (${level})`).join('\n')}`,
  );

export const cvMd = () => join(`# ${NAME}`, `**${HEADLINE}**`, contact(), cvSections()) + '\n';

// What the diagram shows, from the text the page already carries for screen readers, plus its caption.
const diagramText = (id) => {
  const html = DIAGRAMS[id]();
  const [, label] = html.match(/role="img" aria-label="([^"]*)"/);
  const [, caption] = html.match(/<figcaption>(.*?)<\/figcaption>/);
  return unesc(`${label} ${caption}`);
};

const writeUp = (p) =>
  join(
    `### ${p.title}`,
    `${p.org} · ${p.years} · My part: ${p.role}`,
    [p.lead, p.mine].filter(Boolean).join(' '),
    `How it works: ${diagramText(p.id)}`,
    p.steps.map((s, i) => `${i + 1}. ${s}`).join('\n'),
    `Technologies: ${p.stack}`,
    [`Page: ${page(p.id)}`, p.repo && `${p.repoLabel}: ${p.repo}`].filter(Boolean).join('\n'),
  );

const pairs = (rows) => rows.map(([k, v]) => `- **${k}:** ${md(v)}`).join('\n');

export const llmsFull = () =>
  join(
    `# ${NAME}`,
    `> ${DESC}`,
    `The full text of ${LINKS.site} in one file: CV, background and project write-ups.`,
    contact(),
    cvSections({ projects: false }),
    `## About\n\n${ABOUT.lead}`,
    ABOUT.background.map(md).join('\n\n'),
    `### Main areas\n\n${pairs(ABOUT.areas)}`,
    `### Outside work\n\n${pairs(ABOUT.outside)}`,
    `## Projects\n\n${PROJECTS.map(writeUp).join('\n\n')}`,
  ) + '\n';

export const llmsTxt = () =>
  join(
    `# ${NAME}`,
    `> ${DESC}`,
    `Personal CV site. ${CV.pitch}`,
    contact(),
    `## CV\n\n${[
      `- [CV in Markdown](${LINKS.site}cv.md): summary, skills, experience, education and languages`,
      `- [CV as PDF](${PDF}): the same CV, for download`,
      `- [CV page](${LINKS.site}): the CV as a web page`,
    ].join('\n')}`,
    `## Projects\n\n${PROJECTS.map((p) => `- [${p.title}](${page(p.id)}): ${p.lead} ${p.org}, ${p.years}.`).join('\n')}`,
    `## About\n\n- [About](${LINKS.site}about.html): ${ABOUT.lead}`,
    `## Optional\n\n- [Everything in one file](${LINKS.site}llms-full.txt): CV, About and all project write-ups as Markdown`,
  ) + '\n';
