// Page bodies, rendered from content.mjs.
import { esc } from './svg.mjs';
import { timeline, DIAGRAMS } from './diagrams.mjs';
import { PROJECTS, JOBS, SKILLS, EDUCATION, LANGUAGES } from './content.mjs';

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

export const aboutBody = `
  <div class="view about">
    <div class="about-head">
      <img src="images/profile.jpg" alt="Zvonimir Planinić" width="160" height="172">
      <div>
        <h1 class="title">About</h1>
        <p class="lead">M.Sc. in intelligent transportation systems and two years as a traffic engineer. In software since 2018: front-end first, then full-stack.</p>
      </div>
    </div>

    <section>
      <h2>Background</h2>
      <div class="prose">
        <p>I studied traffic sciences at the University of Zagreb and finished a master's in intelligent transportation systems in 2013. My first engineering job was at Sensefields in Barcelona, analyzing data from wireless magnetic sensors and simulating real and predicted traffic in Python, Vissim and SUMO.</p>
        <p>In 2017 I joined the full-stack bootcamp at Ubiqum Code Academy, then spent two years on front-end integrations at Marfeel, also in Barcelona.</p>
        <p>Since 2020 I have worked remotely as a full-stack developer: four years at Nailted on performance-management modules, RabbitMQ pipelines and eNPS dashboards, then two years at Kuna Labs on Kai Finance, a DeFi protocol on Sui, on the liquidation service, the event indexer and the transaction simulator in TypeScript and Rust.</p>
        <p>In 2026 I built the app my climbing club uses for members, training groups and enrollment. It is <a href="projects/minotaur.html">described here</a>.</p>
      </div>
    </section>

    <section>
      <h2>Career</h2>
      ${timeline()}
    </section>

    <section>
      <h2>Main areas</h2>
      <ul class="likes">
        <li><b>Full-stack delivery</b><span>Features built end to end: Angular and React front-ends, Node.js APIs, PostgreSQL.</span></li>
        <li><b>Data pipelines</b><span>Event indexing, RabbitMQ queues and historical backfills.</span></li>
        <li><b>Databases</b><span>PostgreSQL schema design and query optimization: one query went from 8&nbsp;s to 50&nbsp;ms.</span></li>
        <li><b>Reliability</b><span>On-call, monitoring and alerting for services that handle real funds.</span></li>
        <li><b>AI features</b><span>Prompt and context design for LLM analysis of employee feedback.</span></li>
        <li><b>Blockchain</b><span>DeFi on Sui: liquidation service, Rust event indexer, transaction simulation.</span></li>
      </ul>
    </section>

    <section>
      <h2>Outside work</h2>
      <ul class="likes">
        <li><b>Rock climbing</b><span>Indoor and outdoor.</span></li>
        <li><b>Hiking</b><span>In the mountains.</span></li>
      </ul>
    </section>
  </div>`;

export const projectsBody = `
  <div class="view">
    <header class="page-head"><h1 class="page-title">Projects</h1><p class="page-lead">Systems I built or extended, at work and on my own, each with a diagram of how the pieces fit together.</p></header>
    <section>
      <h2>Selected work</h2>
      <div class="plist">${PROJECTS.map(
        (p) => `
        <a class="proj" href="${projLink(p.id)}"><h3>${esc(p.title)}</h3><span class="arrow">Read →</span>
        <p>${esc(p.lead)}</p><span class="meta">${esc(p.org)} · ${p.years} · ${esc(p.stack)}</span></a>`,
      ).join('')}
      </div>
    </section>
  </div>`;

export function detailBody(i) {
  const p = PROJECTS[i],
    prev = PROJECTS[i - 1],
    next = PROJECTS[i + 1];
  return `
  <div class="view detail">
    <div class="crumb"><a href="../projects.html">Projects</a> / ${esc(p.org)}</div>
    <h1 class="title">${esc(p.title)}</h1>
    <p class="lead">${esc(p.lead)}${p.mine ? ` ${esc(p.mine)}` : ''}</p>
    <div class="facts"><div><b>${p.orgLabel ?? 'Company'}</b>${esc(p.org)}</div><div><b>Years</b>${p.years}</div><div><b>My part</b>${esc(p.role)}</div></div>
    <section><h2>How it works</h2>${DIAGRAMS[p.id]()}</section>
    <section><h2>Step by step</h2><ol class="steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></section>
    <section><h2>Stack</h2><p>${esc(p.stack)}</p>${p.repo ? `<div class="more"><a href="${p.repo}">${esc(p.repoLabel)} ↗</a></div>` : ''}</section>
    <nav class="pager"><span>${prev ? `<a href="${prev.id}.html">← ${esc(prev.title)}</a>` : ''}</span><span>${next ? `<a href="${next.id}.html">${esc(next.title)} →</a>` : `<a href="../projects.html">All projects →</a>`}</span></nav>
  </div>`;
}
