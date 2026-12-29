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
    head(title, ways) { text(24, 46, title + ': the whole architecture', { size: 27, weight: 700 }); let x = w - 24; [...ways].reverse().forEach(([c, t, n]) => { x -= n; rect(x, 33, 22, 8, { fill: c, stroke: c, r: 4 }); text(x + 32, 43, t, { size: 15.5 }); }); },
    /* the five columns that most pictures share. Cards: x 30/138, 228/150, 440/230, 734/214, 1012/236 */
    five(names, H) { [[16, 166], [214, 178], [424, 262], [718, 246], [996, 268]].forEach(([x, W], i) => this.zone(x, 76, W, H, names[i])); },
    list(x, y, W, title, rows, ic, color) { this.panel(x, y, W, 58 + rows.length * 32, title); rows.forEach(([a, b], i) => { const Y = y + 64 + i * 32; icon(x + 18, Y - 17, ic, 20, color); text(x + 48, Y, a, { size: 15.5, weight: 700 }); text(x + W - 18, Y, b, { size: 15, color: C.mute, anchor: 'end' }); }); },
    tables(x, y, W, H, title, T) { this.panel(x, y, W, H, title); let X = x + 18; T.forEach(([n, f, ww]) => { rect(X, y + 44, ww, H - 60); text(X + 12, y + 67, n, { size: 15, weight: 700, mono: 1, color: C.make }); f.forEach((q, k) => text(X + 12, y + 91 + k * 20, q, { size: 13.5, mono: 1 })); X += ww + 12; }); },
    numbers(x, y, W, H, rows, mid = 130) { this.panel(x, y, W, H, 'Numbers'); rows.forEach(([a, b], i) => { text(x + mid, y + 62 + i * 30, a, { size: 17, weight: 700, color: C.go, anchor: 'end' }); text(x + mid + 14, y + 62 + i * 30, b, { size: 15 }); }); },
    /* up to three coloured lines in a panel, and a sentence below */
    lines(x, y, W, H, title, rows, foot) { this.panel(x, y, W, H, title); rows.forEach(([a, b, c], i) => { const Y = y + 46 + i * 41; rect(x + 18, Y, W - 36, 34, { stroke: c, r: 9 }); text(x + 32, Y + 22, a, { size: 15, weight: 700 }); text(x + W - 32, Y + 22, b, { size: 14.5, color: C.mute, anchor: 'end' }); }); if (foot) text(x + 18, y + H - 14, foot, { size: 14.5, color: C.mute }); },
    tools(y, rows) { rect(16, y, w - 32, 76, { fill: C.zone }); rows.forEach(([x, a, b]) => { text(x, y + 32, a, { size: 15.5, weight: 700 }); text(x, y + 56, b, { size: 14.5, color: C.mute }); }); },
    html(png, cap) {
      const marks = Object.values(C).map(c => `<marker id="pa${c.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto" overflow="visible"><path d="M-4 -2L10 5L-4 12Z" fill="${c}"/></marker>`).join('');
      return `<div class="scroll" tabindex="0" role="region" aria-label="Picture of the whole architecture" style="border-radius:16px;margin-top:20px;background:${C.bg}"><svg class="poster" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}" style="display:block;width:100%;min-width:${Math.round(w * .72)}px;height:auto;font-family:inherit"><defs>${marks}</defs><rect width="${w}" height="${h}" fill="${C.bg}"/>${out.join('')}${top.join('')}</svg></div><p class="note">${cap} <a href="${png}" target="_blank" rel="noopener">Open it as a picture</a></p>`;
    } };
}
