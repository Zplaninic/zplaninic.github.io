// Page bodies, rendered from content.mjs.
import { esc } from './svg.mjs';
import { timeline, DIAGRAMS } from './diagrams.mjs';
import { PROJECTS, JOBS, SKILLS, EDUCATION, LANGUAGES, ABOUT, PROJECTS_LEAD } from './content.mjs';

const projLink = (id, up = '') => `${up}projects/${id}.html`;

export const jobHtml = (j) => `
        <article class="job${j.latest ? ' latest' : ''}">
          <div class="job-meta">
            ${j.latest ? '<span class="tag">Latest</span>' : ''}
            <span class="when">${j.when}</span>
            <span class="org">${j.org}</span>
            <span class="where">${j.where}</span>
          </div>
          <div class="job-main">
            <h3>${j.title}</h3>
            <p class="desc">${j.desc}</p>
            <ul>${j.bullets
              .filter(([k]) => !j.siteBullets || j.siteBullets.includes(k))
              .map(([k, v]) => `<li><b>${k}:</b> ${v}</li>`)
              .join('')}</ul>
            <div class="tech"><b>Stack</b> ${j.stack}</div>
            ${
              j.projects.length || j.links
                ? `<div class="more">${[
                    ...j.projects.map((id) => {
                      const p = PROJECTS.find((x) => x.id === id);
                      return `<a href="${projLink(id)}">${p.title} →</a>`;
                    }),
                    ...(j.links ?? []).map(([label, url]) => `<a href="${url}">${label} ↗</a>`),
                  ].join('')}</div>`
                : ''
            }
          </div>
        </article>`;

export const cvBody = `
  <main class="cv">
      <section>
        <h2>Experience</h2>
        ${JOBS.map(jobHtml).join('')}
      </section>
      <section>
        <h2>Skills</h2>
        <div class="skills">${SKILLS.map(
          (s) => `
          <div><b>${s.group}</b><ul class="chips${s.strong ? ' strong' : ''}">${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`,
        ).join('')}
        </div>
      </section>
      <div class="bottom">
        <section>
          <h2>Education</h2>
          <ul class="rows">${EDUCATION.map(
            ([when, what, where]) => `
            <li><span class="when">${when}</span><span><b>${esc(what)}</b>, ${esc(where)}</span></li>`,
          ).join('')}
          </ul>
        </section>
        <section>
          <h2>Languages</h2>
          <ul class="rows">${LANGUAGES.map(
            ([lang, level]) => `
            <li><span><b>${lang}</b></span><span class="when">${level}</span></li>`,
          ).join('')}
          </ul>
        </section>
      </div>
  </main>`;

const likes = (rows) => rows.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('\n        ');

export const aboutBody = `
  <main class="view about">
    <div class="about-head">
      <img src="images/profile.jpg" alt="Zvonimir Planinić" width="160" height="172">
      <div>
        <h1 class="title">About</h1>
        <p class="lead">${ABOUT.lead}</p>
      </div>
    </div>

    <section>
      <h2>Background</h2>
      <div class="prose">
        ${ABOUT.background.map((p) => `<p>${p}</p>`).join('\n        ')}
      </div>
    </section>

    <section>
      <h2>Career</h2>
      ${timeline()}
    </section>

    <section>
      <h2>Main areas</h2>
      <ul class="likes">
        ${likes(ABOUT.areas)}
      </ul>
    </section>

    <section>
      <h2>Outside work</h2>
      <ul class="likes">
        ${likes(ABOUT.outside)}
      </ul>
    </section>
  </main>`;

export const projectsBody = `
  <main class="view">
    <header class="page-head"><h1 class="page-title">Projects</h1><p class="page-lead">${PROJECTS_LEAD}</p></header>
    <section>
      <h2>Selected work</h2>
      <div class="plist">${PROJECTS.map(
        (p) => `
        <a class="proj" href="${projLink(p.id)}"><h3>${esc(p.title)}</h3><span class="arrow">Read →</span>
        <p>${esc(p.lead)}</p><span class="meta">${esc(p.org)} · ${p.years} · ${esc(p.stack)}</span></a>`,
      ).join('')}
      </div>
    </section>
  </main>`;

export function detailBody(i) {
  const p = PROJECTS[i],
    prev = PROJECTS[i - 1],
    next = PROJECTS[i + 1];
  return `
  <main class="view detail">
    <div class="crumb"><a href="../projects.html">Projects</a> / ${esc(p.org)}</div>
    <h1 class="title">${esc(p.title)}</h1>
    <p class="lead">${esc(p.lead)}${p.mine ? ` ${esc(p.mine)}` : ''}</p>
    <div class="facts"><div><b>${p.orgLabel ?? 'Company'}</b>${esc(p.org)}</div><div><b>Years</b>${p.years}</div><div><b>My part</b>${esc(p.role)}</div></div>
    <section><h2>How it works</h2>${DIAGRAMS[p.id]()}</section>
    <section><h2>Step by step</h2><ol class="steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></section>
    <section><h2>Stack</h2><p>${esc(p.stack)}</p>${p.repo ? `<div class="more"><a href="${p.repo}">${esc(p.repoLabel)} ↗</a></div>` : ''}</section>
    <nav class="pager"><span>${prev ? `<a href="${prev.id}.html">← ${esc(prev.title)}</a>` : ''}</span><span>${next ? `<a href="${next.id}.html">${esc(next.title)} →</a>` : `<a href="../projects.html">All projects →</a>`}</span></nav>
  </main>`;
}
