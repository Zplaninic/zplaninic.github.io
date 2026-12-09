# zplaninic.github.io

Personal CV site of Zvonimir Planinić, full-stack engineer: https://zplaninic.github.io/

Pages: CV, Projects (each with an architecture diagram) and About.

## How it's built

A small static site generator in plain Node.js. No dependencies and no framework. The only client-side JavaScript is the light/dark switch and the buttons that copy the email address.

```sh
node build.mjs              # writes the HTML pages, robots.txt, sitemap.xml, cv.md, llms.txt, llms-full.txt
node cv.mjs                 # writes the PDF CV and the link preview image (needs Chrome, Brave or Chromium)
python3 -m http.server      # preview at http://localhost:8000
```

```
build.mjs          entry point: renders every page
cv.mjs             prints the plain PDF CV and assets/og.png with headless Chrome
src/content.mjs    all CV data (jobs, projects, skills, education, languages)
src/pages.mjs      page bodies
src/layout.mjs     <head>, nav, hero, footer
src/structured.mjs schema.org data (JSON-LD) for the CV page
src/markdown.mjs   the same content as Markdown, for programs: cv.md, llms.txt, llms-full.txt
src/diagrams.mjs   inline SVG diagrams (timeline + one per project)
src/svg.mjs        diagram helpers
src/ats.mjs        plain single-column CV for the PDF, readable by applicant tracking systems
src/og.mjs         link preview card
src/print.mjs      headless Chrome helpers (PDF, screenshot)
assets/site.css    the only stylesheet: tokens, light/dark mode, print
```

The generated HTML and text files, `Zvonimir_Planinic_CV.pdf` and `assets/og.png` are committed so GitHub Pages can serve them directly. Edit `src/`, not the generated files. `.nojekyll` tells Pages to serve the files as they are, so `cv.md` stays Markdown.

## License

Code is MIT. The CV content and photo are not: use the code, but replace the content with your own. See [LICENSE](LICENSE).
