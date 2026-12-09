# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

Zvonimir Planinić's personal CV site, served by GitHub Pages from the `master` branch at `zplaninic.github.io`. Multi-page static site: CV (`index.html`), Projects with architecture diagrams, About.

## How it works

- A small static site generator in plain Node.js, no dependencies. The only client-side JavaScript is the light/dark switch and the copy-email buttons, all inline snippets in `layout.mjs`. The switch sets `data-theme` on `<html>` and remembers the choice in `localStorage`; without a stored choice the site follows the device setting. Any `[data-copy]` button copies its value to the clipboard (the hero's Email button and the address in the footer); the site has no `mailto:` links.
- `node build.mjs` regenerates `index.html`, `about.html`, `projects.html` and `projects/*.html`, plus the files programs read: `robots.txt`, `sitemap.xml`, `cv.md`, `llms.txt` and `llms-full.txt`. All of it is committed so Pages can serve it; don't hand-edit it. The page list (`PAGES` in `build.mjs`) feeds both the HTML and the sitemap, and each page passes its own meta description to `shell()`.
- Sources in `src/` (ES modules):
  - `content.mjs`: all CV data (`HEADLINE`, `PITCH`, `LINKS`, `JOBS`, `PROJECTS`, `CV_PROJECTS`, `SKILLS`, `EDUCATION`, `LANGUAGES`, `ABOUT`, `CV`). Most content edits go here.
  - `pages.mjs`: page bodies (CV, About, Projects, project detail). Each body is one `<main>`.
  - `structured.mjs`: schema.org JSON-LD (`WebSite`, `ProfilePage`, `Person`) for the CV page. It lists past employers and schools under `alumniOf` and has no `worksFor`, which would claim a current job.
  - `markdown.mjs`: `cv.md` (the CV, all bullets, as in the PDF), `llms.txt` (short index in the llmstxt.org format) and `llms-full.txt` (CV, About and every project write-up, with each diagram described from its `aria-label` and caption).
  - `layout.mjs`: shared `<head>`, floating nav, CV-only hero, footer.
  - `diagrams.mjs`: career timeline, hero strip and one diagram per project (`DIAGRAMS` keys match `PROJECTS` ids).
  - `svg.mjs`: `box` / `edge` / `svg` / `figure` helpers for the diagrams.
- `node cv.mjs` writes `Zvonimir_Planinic_CV.pdf` in the repo root: a plain single-column CV for applicant tracking systems, rendered by `src/ats.mjs` from the shared content plus `CV` in `content.mjs` (headline, longer summary, skill grouping) and printed with headless Chrome (`src/print.mjs`). It is committed: the Download CV button on the site points to it. After any content change run both `node build.mjs` and `node cv.mjs` and commit the PDF with the rest.
- `node cv.mjs` also writes `assets/og.png`, the link preview card (`src/og.mjs`), which the `og:image` tag in `layout.mjs` points to. It is committed.
- The site header uses the short `PITCH`; the PDF summary is the longer `CV.pitch`. A job with `siteBullets` shows only those bullets on the site; the PDF always lists all of them.
- The email address is public (`LINKS.email`: site buttons, footer, PDF). A phone number is not; `cv.local.json` (gitignored) can add one to the PDF, which is the committed, public file.
- The stylesheet link carries `?v=<hash of site.css>` (computed in `layout.mjs`), so a CSS change needs a rebuild of the HTML to take effect and browsers never use a stale cached stylesheet.
- `assets/site.css` is the only stylesheet: navy & brass tokens on `:root` (dark mode via `prefers-color-scheme`), rounded cards, a hero panel that is light by default and re-themes its own tokens for the dark theme, print rules.
- Preview with `python3 -m http.server` in the repo root.
- Formatted with Prettier (`npx prettier@3.3.3 --write --print-width 120 --single-quote`).
- `robots.txt` allows every crawler, including AI search and training, and says so with a `Content-Signal` line. Crawlers named in it follow only their own group, so the rules are repeated there.
- `.nojekyll` makes Pages serve the files untouched. Without it Jekyll would also publish each `.md` file as an HTML page. Every tracked file is public at the site's address, this one included.
- GitHub Pages cannot set response headers, so `Link` headers and Markdown by `Accept` header are not possible here.
- Pushing to `master` deploys; there is no separate deploy step.
