#!/usr/bin/env python3
"""Builds the course pages from the chapters in course/agentic-ai/. Run from the root of the repo:
    python3 course/build.py
Needs Python Playwright and Chrome. It uses the site's own copies of marked, highlight.js and mermaid.
The words of a chapter are never changed here: only the layout around them, and links between chapters.
After it: node scripts/build-catalog.mjs && node scripts/stamp-assets.mjs && node scripts/check-site.mjs"""
import functools, html, http.server, json, os, re, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); os.chdir(ROOT)
C = json.load(open('course/agentic-ai/course.json'))
CH = [c for p in C['parts'] for c in p['chapters']]
MOVE = json.load(open('course/agentic-ai/motion.json'))
READY = [c for c in CH if c.get('file')]
esc = html.escape

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory='.'))
threading.Thread(target=srv.serve_forever, daemon=True).start()

HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} - Code Monsoon</title>
<meta name="description" content="{desc}">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/shell.css">
<link rel="stylesheet" href="assets/visual-guide.css">
<link rel="stylesheet" href="assets/course.css">
<script src="assets/site.js"></script>
</head>
<body class="course">
<script>CM.header('guides')</script>
'''
FOOT = '''
<script>CM.footer()</script>
<script src="assets/course.js"></script>
</body>
</html>
'''

def chapter_links(now=None):
    out = ''
    for p in C['parts']:
        for c in p['chapters']:
            if c.get('file'):
                cur = ' aria-current="page"' if c['n'] == now else ''
                out += f'<li><a href="{c["file"]}" data-ch="{c["n"]}"{cur}>{c["n"]}. {esc(c["name"])}</a></li>'
    return f'<ul>{out}</ul>'

def nav(c, r):
    s = ''
    for label, items in r['nav']:
        s += f'<h3>{esc(label)}</h3><ul>' + ''.join(f'<li><a href="#{i}">{esc(t)}</a></li>' for i, t in items) + '</ul>'
    return s + '<h3>All chapters</h3>' + chapter_links(c['n'])

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None, args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 1280, 'height': 900})
    pg.goto(f'http://127.0.0.1:{srv.server_port}/course/render.html')
    pg.evaluate('ready()')
    for k, c in enumerate(READY):
        md = open(f'course/agentic-ai/{c["n"]:02d}.md').read()
        r = pg.evaluate('([md, n, files, m]) => render(md, n, files, m)', [md, c['n'], {str(x['n']): x['file'] for x in READY}, [m for m in MOVE if m['n'] == c['n']]])
        assert not r['errors'], (c['n'], r['errors'])
        c['minutes'] = int(re.search(r'\*\*Reading time:\*\* about (\d+) minutes', md).group(1)); c['lead'] = r['lead']
        prev, nxt = READY[k - 1] if k else None, READY[k + 1] if k + 1 < len(READY) else None
        n = nav(c, r)
        step = (f'<a href="{prev["file"]}"><span>Previous</span><b>{prev["n"]}. {esc(prev["name"])}</b></a>' if prev else '<a href="agentic-ai.html"><span>Back to</span><b>All chapters</b></a>') + \
               (f'<a class="next" href="{nxt["file"]}"><span>Next</span><b>{nxt["n"]}. {esc(nxt["name"])}</b></a>' if nxt else '<a class="next" href="agentic-ai.html"><span>You are at the end</span><b>All chapters</b></a>')
        page = HEAD.format(title=esc(r['title']), desc=esc(r['lead'][0].upper() + r['lead'][1:])) + f'''<div class="top"><b>Chapter {c["n"]}</b><button type="button" id="open">Contents</button></div>
<dialog id="menu" aria-label="Contents"><div><button type="button" class="x" aria-label="Close">×</button><b><a class="home" href="agentic-ai.html">{esc(C["name"])}</a></b><nav>{n}</nav></div></dialog>
<div class="wrap" data-chapter="{c["n"]}"><aside id="side"><b><a class="home" href="agentic-ai.html">{esc(C["name"])}</a></b><p class="prog"></p><nav aria-label="Contents">{n}</nav></aside><main id="main">
{r['html']}
<nav class="practise" aria-label="Chapters"><button type="button" class="mark" id="mark" aria-pressed="false">Mark chapter {c["n"]} as read</button><div class="steps">{step}</div></nav>
</main></div>''' + FOOT.replace('</body>', '<script src="assets/course-motion.js"></script>\n</body>')
        open(c['file'], 'w').write(page)
        print(c['file'], f'{len(page) // 1024} KB,', r['figures'], 'diagrams')
    b.close()

rows = ''
for i, p in enumerate(C['parts'], 1):
    rows += f'<section class="topic part"><div><h2>{esc(p["name"])}</h2><p class="lead">{esc(p["about"])}</p></div><ol class="chlist">'
    for c in p['chapters']:
        if c.get('file'):
            rows += f'<li><a href="{c["file"]}" data-ch="{c["n"]}"><i>{c["n"]}</i><span><b>{esc(c["name"])}</b><span>{esc(c["about"])}</span></span><em>{c["minutes"]} min</em></a></li>'
        else:
            rows += f'<li class="soon"><div><i>{c["n"]}</i><span><b>{esc(c["name"])}</b><span>{esc(c["about"])}</span></span><em>Coming later</em></div></li>'
    rows += '</ol></section>'
hours = round(sum(c['minutes'] for c in READY) / 60)
index = HEAD.format(title=esc(C['name']), desc=esc(C['description'])) + f'''<main id="main" class="cindex">
<section class="hero"><div class="ci"><h1>{esc(C["title"])}</h1><p class="lead">{esc(C["lead"])}</p>
<p class="go"><a class="start" id="start" href="{READY[0]["file"]}">Start with chapter 1</a><span id="count" data-total="{len(READY)}">{len(READY)} chapters, about {hours} hours of reading</span></p></div></section>
{rows}
<nav class="practise" aria-label="Practise this topic"><h2>Now practise it</h2><p>{"".join(f'<a href="{h}">{esc(t)}</a>' for t, h in C["practise"])}</p></nav>
</main>''' + FOOT
open('agentic-ai.html', 'w').write(index)
