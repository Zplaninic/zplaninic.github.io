// Tiny helpers for hand-placed inline SVG diagrams. Colors come from CSS tokens in site.css.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const box = (x, y, w, h, t, s, cls = '') =>
  `<g class="node ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>` +
  `<text class="t" x="${x + w / 2}" y="${y + h / 2 + (s ? -3 : 4)}" text-anchor="middle">${esc(t)}</text>` +
  (s ? `<text class="s" x="${x + w / 2}" y="${y + h / 2 + 14}" text-anchor="middle">${esc(s)}</text>` : '') +
  `</g>`;
export const edge = (id, pts, label, lx, ly, { hl = false, anchor = 'middle' } = {}) =>
  `<polyline class="edge${hl ? ' hl' : ''}" points="${pts}" marker-end="url(#${id}${hl ? 'a' : ''})"/>` +
  (label ? `<text class="el${hl ? ' hl' : ''}" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(label)}</text>` : '');
export const svg = (id, w, h, aria, inner) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(aria)}"><defs>` +
  `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--muted)"/></marker>` +
  `<marker id="${id}a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent)"/></marker>` +
  `</defs>${inner}</svg>`;
export const figure = (svgMarkup, caption) =>
  `<figure class="dg"><div class="scroll">${svgMarkup}</div><figcaption>${caption}</figcaption></figure>`;
