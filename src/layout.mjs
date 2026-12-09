// Shared page frame: <head>, floating nav, CV-only hero, footer.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { esc } from './svg.mjs';
import { heroStrip } from './diagrams.mjs';
import { DESC, HEADLINE, PITCH, LINKS } from './content.mjs';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=JetBrains+Mono:wght@500;600&family=Public+Sans:wght@400;500;600&display=swap';

// Changes whenever the stylesheet does, so browsers never pair new pages with a cached old stylesheet.
const CSS_VERSION = createHash('sha1')
  .update(readFileSync(new URL('../assets/site.css', import.meta.url)))
  .digest('hex')
  .slice(0, 8);

// The only JavaScript on the site: a light/dark switch and the buttons that copy the email address.
// Without it the site follows the device setting and the address is still readable in the footer.
const THEME_INIT =
  "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";
const THEME_TOGGLE =
  "(function(){var b=document.querySelector('.theme'),r=document.documentElement;if(!b)return;b.hidden=false;" +
  "b.addEventListener('click',function(){var d=r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')," +
  "n=d==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}})})()";

// A [data-copy] button copies its value and says so in a small note beside it, so the button keeps
// its size and nothing around it moves. If the browser refuses, the note shows the address instead,
// so it can be copied by hand. A hidden live region tells screen readers the same.
const COPY =
  "(function(){var live=document.createElement('span');live.className='sr-only';live.setAttribute('aria-live','polite');document.body.appendChild(live);" +
  "document.querySelectorAll('[data-copy]').forEach(function(b){var v=b.dataset.copy,t;" +
  "function done(ok){b.dataset.note=ok?'Copied \\u2713':v;live.textContent=ok?'Email address copied':v;clearTimeout(t);" +
  "t=setTimeout(function(){delete b.dataset.note;live.textContent=''},ok?1600:8000)}" +
  "b.addEventListener('click',function(){try{navigator.clipboard.writeText(v).then(function(){done(true)},function(){done(false)})}catch(e){done(false)}})})})()";

// `<` is escaped so no text in the data can close the script element.
const ldScript = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n`;

export function shell({ title, depth, tab, body, footer, path = '', desc = DESC, jsonLd }) {
  const up = depth ? '../' : '';
  const head = `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${LINKS.site}${path}">
<meta property="og:image" content="${LINKS.site}assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${LINKS.site}${path}">
${tab === 'cv' ? `<link rel="alternate" type="text/markdown" href="${LINKS.site}cv.md" title="CV in Markdown">\n` : ''}<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${up}assets/site.css?v=${CSS_VERSION}">
<script>${THEME_INIT}</script>
${jsonLd ? ldScript(jsonLd) : ''}`;
  const cur = (t) => (tab === t ? ' aria-current="page"' : '');
  const nav = `
<header class="nav">
  <div class="nav-in">
    <a class="mark" href="${up}index.html" aria-label="Home">ZP</a>
    <a class="nav-name" href="${up}index.html">Zvonimir Planinić</a>
    <nav class="tabs"><a href="${up}index.html"${cur('cv')}>CV</a><a href="${up}projects.html"${cur('projects')}>Projects</a><a href="${up}about.html"${cur('about')}>About</a></nav>
    <button class="theme" type="button" hidden aria-label="Switch between light and dark mode" title="Light or dark mode"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button>
  </div>
</header>`;
  const hero =
    tab === 'cv'
      ? `
<section class="hero">
  <div class="container">
    <div class="hero-grid">
      <div class="hero-main">
        <div class="eyebrow">${HEADLINE}</div>
        <h1>Zvonimir Planinić</h1>
        <p class="pitch">${PITCH}</p>
        <ul class="stack"><li>TypeScript</li><li>Node.js</li><li>PostgreSQL</li><li>Angular</li><li>React</li><li>Rust</li></ul>
        <div class="cta">
          <a class="btn solid" href="${LINKS.github}">GitHub ↗</a>
          <a class="btn" href="${LINKS.linkedin}">LinkedIn ↗</a>
          <button class="btn" type="button" data-copy="${LINKS.email}" title="Copy ${LINKS.email}">Email</button>
          <a class="btn" href="${up}Zvonimir_Planinic_CV.pdf">Download CV ↓</a>
          <a class="btn" href="${up}projects.html">See projects →</a>
        </div>
      </div>
      <aside class="glance" aria-label="At a glance">
        <dl>
          <div><dt>Experience</dt><dd>8 yrs software<small>+ 2 in traffic engineering</small></dd></div>
          <div><dt>Latest</dt><dd>Kuna Labs<small>DeFi on Sui · 2024–2026</small></dd></div>
          <div><dt>Based</dt><dd>Zagreb, Croatia<small>Remote since 2020</small></dd></div>
          <div><dt>Languages</dt><dd>HR · EN · ES<small>Native · C1 · B2</small></dd></div>
        </dl>
      </aside>
    </div>
    <div class="strip-wrap">${heroStrip()}</div>
  </div>
</section>`
      : '';
  const content = `${nav}${hero}
<div class="container page${tab === 'cv' ? '' : ' no-hero'}">
${body}
</div>
<footer class="site-foot">
  <div class="container">
    <span>Zvonimir Planinić · Zagreb, Croatia</span>
    <span><a href="${LINKS.linkedin}">LinkedIn</a> · <a href="${LINKS.github}">GitHub</a> · <button class="copy" type="button" data-copy="${LINKS.email}" title="Copy the email address">${LINKS.email}</button></span>
    <span>${footer}</span>
  </div>
</footer>
<script>${THEME_TOGGLE}</script>
<script>${COPY}</script>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${head}
</head>
<body>
${content}
</body>
</html>
`;
}
