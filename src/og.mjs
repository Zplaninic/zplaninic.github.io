// Link preview card (1200x630), rendered to assets/og.png by cv.mjs. System fonts only, so it
// renders the same without a network connection.
import { esc } from './svg.mjs';
import { HEADLINE, LINKS } from './content.mjs';

export const ogPage = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
html, body { margin: 0; }
body {
  width: 1200px; height: 630px; box-sizing: border-box; padding: 84px 90px;
  background: radial-gradient(900px 500px at 85% -10%, rgb(61 90 158 / 0.55), transparent 70%),
    radial-gradient(700px 420px at 0% 0%, rgb(226 181 90 / 0.22), transparent 70%), #0b1020;
  color: #fff; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  display: flex; flex-direction: column; justify-content: space-between;
}
.mark {
  width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center;
  background: linear-gradient(135deg, #f0cd85, #c9932f); color: #0b1020; font-weight: 700; font-size: 34px;
}
h1 { font-size: 96px; line-height: 1; letter-spacing: -0.03em; margin: 0 0 22px; }
.role { font-size: 42px; color: #f0cd85; font-weight: 500; }
.stack { font-size: 28px; color: #aab3cc; margin-top: 26px; }
.url { font-size: 28px; color: #aab3cc; }
</style>
</head>
<body>
<div class="mark">ZP</div>
<div>
  <h1>Zvonimir Planinić</h1>
  <div class="role">${esc(HEADLINE)}</div>
  <div class="stack">TypeScript · Node.js · PostgreSQL · Rust · Angular · React</div>
</div>
<div class="url">${LINKS.site.replace(/^https?:\/\//, '').replace(/\/$/, '')}</div>
</body>
</html>
`;
