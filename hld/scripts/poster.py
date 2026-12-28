"""Saves the large architecture picture of a finished page as a PNG. Run from the root of the repo:
python3 hld/scripts/poster.py hld-url-shortener"""
import sys, asyncio, threading, functools, http.server
from playwright.async_api import async_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Q); threading.Thread(target=srv.serve_forever, daemon=True).start()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 1400, 'height': 1300}, device_scale_factor=1.5)
        for name in sys.argv[1:]:
            await pg.goto(f'http://127.0.0.1:{srv.server_port}/{name}.html'); await pg.evaluate('document.fonts.ready')
            # the picture alone, at its full size
            await pg.evaluate("""() => { const s = document.querySelector('svg.poster'), w = s.viewBox.baseVal.width, f = getComputedStyle(s).fontFamily; document.body.replaceChildren(s); document.body.style.cssText = 'margin:0;padding:0'; s.style.cssText = `display:block;width:${w}px;font-family:${f}`; }""")
            await pg.wait_for_timeout(300); await pg.locator('svg.poster').screenshot(path=f'images/{name}.png'); print(f'images/{name}.png')
        await b.close()
asyncio.run(main())
