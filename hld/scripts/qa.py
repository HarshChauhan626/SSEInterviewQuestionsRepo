"""Check a built guide and make pictures of it.
Usage: python3 scripts/qa.py <project>/dist/index.html [--only id,id] [--out qa] [--pages id,id]
Prints problems (exit 1 if any) and writes:
  sheetN.png   one row per animation, one picture per step (what is on stage when the step has finished)
  diagramsN.png  the still diagrams
  page.png     the page on desktop and phone
Needs: pip install playwright pillow, and Chrome or Playwright's Chromium."""
import sys, asyncio, io, os, glob, subprocess, pathlib, shutil
from playwright.async_api import async_playwright
from PIL import Image
arg = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
page_path = pathlib.Path(sys.argv[1]).resolve(); out = pathlib.Path(arg('--out', page_path.parent.parent / 'qa')); out.mkdir(parents=True, exist_ok=True)
only = (arg('--only') or '').split(',') if arg('--only') else None

def fonts():
    """Real fonts from npm, because Google Fonts is often unreachable in a sandbox and text widths matter."""
    d = pathlib.Path.home() / '.cache/topic-guide-fonts'
    if not (d / 'node_modules/@fontsource/inter').exists():
        d.mkdir(parents=True, exist_ok=True)
        subprocess.run(['npm', 'i', '--no-save', '--prefix', str(d), '@fontsource/space-grotesk', '@fontsource/inter', '@fontsource/jetbrains-mono'], capture_output=True)
    css = ''
    for fam, pk, ws in (('Space Grotesk', 'space-grotesk', (500, 700)), ('Inter', 'inter', (400, 500, 600)), ('JetBrains Mono', 'jetbrains-mono', (500, 700))):
        for w in ws:
            f = d / f'node_modules/@fontsource/{pk}/files/{pk}-latin-{w}-normal.woff2'
            if f.exists(): css += f"@font-face{{font-family:'{fam}';font-weight:{w};src:url({f.as_uri()})}}\n"
    if not css: print('note: test fonts missing, text widths are approximate')
    return css

CHECK = r'''id=>{const D=id.startsWith('diagram:'),el=document.querySelector(D?`.dia[data-dia="${id.slice(8)}"]`:`.player[data-scene="${id}"]`),out=[];if(D&&!el.s.marks.length)el.s.marks=[{ta:1e-3,cap:''}];const p=D?{s:el.s,def:{}}:el.p;
const run=tag=>{for(let i=0;i<p.s.marks.length;i++){const m=p.s.marks[i];p.s.draw(m.ta-1e-4);const svg=p.s.svg,S=svg.getBoundingClientRect(),k=S.width/400,zoom=Math.abs(p.s.root.at('s',m.ta-1e-4)-1)>.01;
 const vis=e=>{for(let n=e;n!==svg;n=n.parentNode)if(+(n.getAttribute('opacity')??1)<.3||n.getAttribute('visibility')==='hidden')return 0;return 1};
 const R=(e,s,a=0,b=0)=>{const r=e.getBoundingClientRect();return{e,s,x:(r.left-S.left)/k,y:(r.top-S.top)/k+a,X:(r.right-S.left)/k,Y:(r.bottom-S.top)/k-b}};
 const T=[...svg.querySelectorAll('text')].filter(e=>e.textContent.trim()&&vis(e)).map(e=>R(e,e.textContent,2,3)), C=[...svg.querySelectorAll('.tok circle,.it rect')].filter(vis).map(e=>R(e,'('+e.parentNode.textContent+')')), H=S.height/k;
 const hit=(a,b,g)=>Math.min(a.X,b.X)-Math.max(a.x,b.x)>g&&Math.min(a.Y,b.Y)-Math.max(a.y,b.y)>g, say=s=>out.push(`${id}${tag} step ${i+1}: ${s}`), off=a=>a.X<0||a.x>400||a.Y<0||a.y>H;
 T.forEach((a,n)=>{if(!zoom&&!off(a)&&(a.x<-.5||a.X>400.5||a.Y>H||a.y<-2))say(`text cut off at the edge: "${a.s}"`);T.slice(n+1).forEach(b=>hit(a,b,1.5)&&say(`texts overlap: "${a.s}" and "${b.s}"`));C.forEach(c=>c.e.parentNode!==a.e.parentNode&&hit(a,c,1.5)&&say(`"${c.s}" covers "${a.s}"`))});
 C.forEach((a,n)=>{if(!zoom&&!off(a)&&(a.x<-.5||a.X>400.5))say(`item cut off: ${a.s}`);C.slice(n+1).forEach(b=>hit(a,b,5)&&say(`items overlap: ${a.s} and ${b.s}`))});
 [...svg.querySelectorAll('.bx')].filter(vis).forEach(b=>{const r=b.querySelector(':scope>rect').getBoundingClientRect();b.querySelectorAll('text').forEach(t=>{const q=t.getBoundingClientRect();if(vis(t)&&t.textContent&&(q.left<r.left-1||q.right>r.right+1))say(`text wider than its box: "${t.textContent}"`)})});
 /* lines that lie behind an opaque box for most of their length */
 const BX=[...svg.querySelectorAll('.bx')].filter(vis).map(b=>b.querySelector(':scope>rect').getBoundingClientRect());
 [...svg.querySelectorAll('.wr')].filter(e=>vis(e)&&e.parentNode===svg.querySelector('g').children[0]).forEach(e=>{const q=e.querySelector('path'),n=q.getTotalLength();if(n<26||e.classList.contains('pipe'))return;const M=q.getScreenCTM();let h=0;for(let j=0;j<=12;j++){const o=q.getPointAtLength(n*j/12).matrixTransform(M);if(BX.some(r=>o.x>r.left&&o.x<r.right&&o.y>r.top&&o.y<r.bottom))h++}if(h>=9&&!(out.H||=new Set()).has(q)&&out.H.add(q))say(`a line is hidden behind a box, use s.over(): ${q.getAttribute('d').slice(0,40)}`)});
 const w=m.cap.split(' ').length;if(w>38)say(`caption has ${w} words, aim for 30 or fewer`);}};
run('');if(D)return out;for(const q of p.def.params||[])for(const v of q.opts)if(v!==q.def){p.params[q.k]=v;p.build();run(` (${q.k}=${v})`);p.params[q.k]=q.def;}
p.build();
/* controls: next, next, back, play to the end */
const n=p.s.marks.length;p.next();p.time=p.stop;p.tick(0);if(p.idx!==0)out.push(id+': Next does not finish step 1');if(n>1){p.next();p.tick(99);for(let i=0;i<900&&p.playing;i++)p.tick(.05);if(p.idx!==1)out.push(id+': Next does not reach step 2');p.back();if(p.idx!==0)out.push(id+': Back does not return to step 1')}
p.play();for(let i=0;i<9000&&p.playing;i++)p.tick(.05);if(p.time<p.s.dur-.02)out.push(id+': does not play to the end');
if(p.s.dur>75)out.push(`${id}: ${p.s.dur.toFixed(0)}s long, split it`);p.build();return out}'''

async def main():
    css = fonts(); problems = []
    async with async_playwright() as pw:
        exe = next((x for x in ('/usr/bin/google-chrome', '/usr/bin/chromium', shutil.which('chromium') or '') if x and os.path.exists(x)), None)
        b = await pw.chromium.launch(executable_path=exe, args=['--no-sandbox', '--allow-file-access-from-files'])
        async def tab(w, h):
            pg = await b.new_page(viewport={'width': w, 'height': h}); pg.on('pageerror', lambda e: problems.append(f'script error at {w}px: {e}'))
            await pg.route('**/*googleapis*/**', lambda r: r.fulfill(content_type='text/css', body=css)); return pg
        pg = await tab(416, 860); await pg.goto(page_path.as_uri() + '#x'); await pg.wait_for_timeout(500); await pg.evaluate('document.fonts.ready')
        for w in await pg.evaluate("[...(window.__late||[]).slice(0,8).map(x=>'keyframes added out of order (use one cursor, rising times): '+x),...(window.__nocode||[]).map(x=>`${x[0]}: no code line contains \"${x[1]}\"`),...(window.__noicon||[]).map(x=>'unknown icon: '+x)]"): problems.append(w)
        ids = await pg.evaluate("[...document.querySelectorAll('.player')].map(e=>e.dataset.scene)")
        if only: ids = [i for i in ids if i in only]
        rows = []
        for i in ids:
            for l in dict.fromkeys(await pg.evaluate(CHECK, i)): problems.append(l)
            n = await pg.evaluate("i=>document.querySelector(`.player[data-scene=\"${i}\"]`).p.s.marks.length", i); el = pg.locator(f'.player[data-scene="{i}"] .stage').first; await el.scroll_into_view_if_needed(); ims = []
            for k in range(n):
                await pg.evaluate("([i,k])=>{const q=document.querySelector(`.player[data-scene=\"${i}\"]`).p;q.s.draw(q.s.marks[k].ta-1e-4)}", [i, k]); await pg.wait_for_timeout(290)
                ims.append(Image.open(io.BytesIO(await el.screenshot())).convert('RGB'))
            rows.append(ims)
        for f in glob.glob(str(out / 'sheet*.png')): os.remove(f)
        for s in range(0, len(rows), 4):
            R = rows[s:s + 4]; w = 330; cols = max(len(r) for r in R); H = [int(r[0].height * w / r[0].width) + 6 for r in R]; im = Image.new('RGB', (cols * (w + 6), sum(H)), (70, 70, 70)); y = 0
            for ims, h in zip(R, H):
                for c, a in enumerate(ims): im.paste(a.resize((w, h - 6), Image.LANCZOS), (c * (w + 6), y))
                y += h
            im.save(out / f'sheet{s // 4}.png'); print(f'{out}/sheet{s // 4}.png:', ', '.join(ids[s:s + 4]))
        dias = await pg.evaluate("[...document.querySelectorAll('.dia')].map(e=>e.dataset.dia)"); dias = [d for d in dias if not only or d in only]; ims = []
        for i in dias:
            for l in dict.fromkeys(await pg.evaluate(CHECK, 'diagram:' + i)): problems.append(l.replace(' step 1', ''))
            ims.append(Image.open(io.BytesIO(await pg.locator(f'.dia[data-dia="{i}"]').first.screenshot())).convert('RGB'))
        for f in glob.glob(str(out / 'diagrams*.png')): os.remove(f)
        for s in range(0, len(ims), 12):
            hs = [0] * 4; pos = []
            for a in ims[s:s + 12]: c = hs.index(min(hs)); pos.append((c * 424, hs[c])); hs[c] += a.height + 10
            im = Image.new('RGB', (424 * 4, max(hs)), (70, 70, 70)); [im.paste(a, q) for a, q in zip(ims[s:s + 12], pos)]; im.save(out / f'diagrams{s // 12}.png'); print(f'{out}/diagrams{s // 12}.png:', ', '.join(dias[s:s + 12]))
        await pg.close(); shots = []; pages = (arg('--pages') or ids[min(1, len(ids) - 1)]).split(',')[:2]
        for w, h in ((1360, 850), (720, 850), (390, 850)):
            pg = await tab(w, h); await pg.goto(page_path.as_uri()); await pg.wait_for_timeout(3500); sw = await pg.evaluate('document.documentElement.scrollWidth')
            if sw > w: problems.append(f'page scrolls sideways at {w}px (content is {sw}px wide)')
            if w != 720:
                shots.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
                for i in pages:
                    await pg.evaluate("i=>{document.documentElement.style.scrollBehavior='auto';document.querySelector(`.player[data-scene=\"${i}\"]`).closest('section').scrollIntoView()}", i); await pg.locator(f'.player[data-scene="{i}"] .nx').first.click(); await pg.wait_for_timeout(2500)
                    shots.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
            await pg.close()
        im = Image.new('RGB', (sum(s.width + 10 for s in shots), 850), (70, 70, 70)); x = 0
        for s in shots: im.paste(s, (x, 0)); x += s.width + 10
        im.resize((int(im.width * .62), int(850 * .62)), Image.LANCZOS).save(out / 'page.png'); print(f'{out}/page.png'); await b.close()
    print(f'\n{len(ids)} animations and {len(dias)} diagrams checked, {len(problems)} problem(s)'); [print('- ' + p) for p in problems[:60]]; sys.exit(bool(problems))
asyncio.run(main())
