/* The whole architecture in one large picture, as SVG. Colours are fixed, so that the picture looks the same on the page and as a PNG.
   const p = poster(1280, 1000, 'what the picture shows'); p.zone(...); p.card(...); p.path(...); export default p.html('images/x.png'); */
import fs from 'node:fs';
const ICONS = new Function(fs.readFileSync(new URL('./icons.js', import.meta.url), 'utf8') + ';return ICONS')();
export const C = { ink: '#f2f7fb', mute: '#a9bfd0', line: '#35566f', card: '#173449', zone: '#10273a', bg: '#0b1d2b', go: '#ffc531', make: '#6db8ff', count: '#ff9d7e', ok: '#43d19e', vio: '#c39bea' };
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export function poster(w, h, alt) {
  const out = [], top = [];
  const text = (x, y, t, { size = 15, color = C.ink, weight = 400, anchor = 'start', mono = 0 } = {}, to = out) => to.push(`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}"${mono ? ' style="font-family:ui-monospace,Menlo,Consolas,monospace"' : ''}>${esc(t)}</text>`);
  const rect = (x, y, W, H, { fill = C.card, stroke = C.line, r = 12, dash, sw = 1.5 } = {}) => out.push(`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ' stroke-dasharray="5 5"' : ''}/>`);
  const icon = (x, y, n, size = 26, color = C.ink) => { if (!ICONS[n]) throw Error('poster: unknown icon ' + n); out.push(`<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`); };
  return { text, rect, icon,
    zone(x, y, W, H, title, color = C.mute) { rect(x, y, W, H, { fill: C.zone, r: 18 }); text(x + W / 2, y + 28, title, { size: 18, weight: 700, color, anchor: 'middle' }); },
    /* n: how many machines stand behind each other */
    card(x, y, W, H, ic, title, lines = [], { color = C.ink, n = 1 } = {}) { for (let i = n - 1; i > 0; i--) rect(x + i * 5, y - i * 5, W, H, { stroke: C.line }); rect(x, y, W, H, { stroke: color === C.ink ? C.line : color }); icon(x + 14, y + 13, ic, 26, color); text(x + 50, y + 32, title, { size: 17, weight: 700 }); lines.forEach((l, i) => text(x + 16, y + 60 + i * 20, l, { size: 14.5, color: C.mute })); },
    panel(x, y, W, H, title) { rect(x, y, W, H, { fill: C.zone }); text(x + 18, y + 30, title, { size: 17, weight: 700 }); },
    path(d, color, label, at, dash) { const id = 'pa' + color.slice(1); out.push(`<path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" marker-end="url(#${id})"${dash ? ' stroke-dasharray="6 5"' : ''}/>`); if (label) { top.push(`<circle cx="${at[0]}" cy="${at[1]}" r="12" fill="${color}"/>`); text(at[0], at[1] + 5, label, { size: 14, weight: 700, color: C.bg, anchor: 'middle' }, top); } },
    html(png, cap) {
      const marks = Object.values(C).map(c => `<marker id="pa${c.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto" overflow="visible"><path d="M-4 -2L10 5L-4 12Z" fill="${c}"/></marker>`).join('');
      return `<div class="scroll" tabindex="0" role="region" aria-label="Picture of the whole architecture" style="border-radius:16px;margin-top:20px;background:${C.bg}"><svg class="poster" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}" style="display:block;width:100%;min-width:${Math.round(w * .72)}px;height:auto;font-family:inherit"><defs>${marks}</defs><rect width="${w}" height="${h}" fill="${C.bg}"/>${out.join('')}${top.join('')}</svg></div><p class="note">${cap} <a href="${png}" target="_blank" rel="noopener">Open it as a picture</a></p>`;
    } };
}
