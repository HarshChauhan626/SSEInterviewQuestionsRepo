"""Looks for text that leaves its box and for arrows that cross a box. From the root of the repo: python3 hld/scripts/check_posters.py [hld-crm ...]"""
import asyncio, glob, sys
from playwright.async_api import async_playwright
JS = """() => { const s = document.querySelector('svg.poster'); if (!s) return ['no picture']; const bad = [], B = [...s.querySelectorAll(':scope > rect')].map(r => ({ x: +r.getAttribute('x'), y: +r.getAttribute('y'), w: +r.getAttribute('width'), h: +r.getAttribute('height') })).filter(b => b.x || b.y).reverse();
 for (const t of s.querySelectorAll(':scope > text')) { const b = t.getBBox(), cx = b.x + b.width / 2, cy = b.y + b.height / 2; const R = B.filter(r => cx > r.x && cx < r.x + r.w && cy > r.y && cy < r.y + r.h).sort((p, q) => p.w * p.h - q.w * q.h)[0]; if (R && R.h > 20 && (b.x < R.x + 3 || b.x + b.width > R.x + R.w - 5 || b.y + b.height > R.y + R.h + 1)) bad.push('text leaves its box: ' + t.textContent); if (b.x + b.width > 1272) bad.push('text leaves the picture: ' + t.textContent); }
 const T = [...s.querySelectorAll(':scope > text')].map(t => [t.textContent, t.getBBox()]); T.forEach(([a, p], i) => T.slice(i + 1).forEach(([b, q]) => { if (p.x < q.x + q.width - 1 && q.x < p.x + p.width - 1 && p.y + 4 < q.y + q.height - 4 && q.y + 4 < p.y + p.height - 4) bad.push('texts overlap: ' + a + ' / ' + b); }));
 const C = B.filter(b => b.y > 100 && b.y < 664 && b.h < 170);
 for (const d of s.querySelectorAll(':scope > path')) { const n = d.getTotalLength(); let hit; for (let k = 6; k < n - 6; k += 3) { const q = d.getPointAtLength(k); if (q.y > 664) break; const c = C.find(r => q.x > r.x + 2 && q.x < r.x + r.w - 2 && q.y > r.y + 2 && q.y < r.y + r.h - 2); if (c) { hit = c; break; } } if (hit) bad.push('arrow in a box: ' + d.getAttribute('d') + ' box ' + hit.x + ',' + hit.y); }
 return bad; }"""
async def main():
    names = sys.argv[1:] or sorted(f[:-5] for f in glob.glob('hld-*.html'))
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1360, 'height': 900})
        for n in names:
            import os
            await pg.goto('file://' + os.path.abspath(n + '.html')); await pg.wait_for_timeout(400)
            for x in await pg.evaluate(JS): print(n + ':', x)
        await b.close(); print(len(names), 'pictures checked')
asyncio.run(main())
