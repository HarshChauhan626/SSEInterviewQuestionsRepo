# Turns hld/<name>/dist/index.html into the site pages hld-*.html in the look of Code Monsoon. Run from the root of the repo.
# With names it converts only these: python3 hld/to_site.py dotnet
import re,json,sys
# pages that are not system design guides have their sources in another folder
FOLDER={'dotnet': 'visual/dotnet'}
# source, page, page title, practise link data
G={'crm': 'hld-crm', 'sale': 'hld-flash-sale', 'live': 'hld-live-streaming', 'quick': 'hld-quick-commerce', 'track': 'hld-delivery-tracking', 'flags': 'hld-feature-flags', 'wallet': 'hld-wallet-upi', 'clicks': 'hld-ad-clicks', 'board': 'hld-leaderboard', 'cart': 'hld-cart-coupons', 'short': 'hld-url-shortener', 'stay': 'hld-booking', 'feed': 'hld-social-feed', 'video': 'hld-video-streaming', 'agent': 'hld-ai-agents', 'torrent': 'hld-bittorrent', 'dotnet': 'visual-dotnet'}
DESC={'crm': 'Design a CRM in a system design interview: many companies in one system, custom fields, who sees what, support tickets with a clock, and fair background jobs.', 'sale': 'Design a flash sale in a system design interview: a waiting room, stock that is never sold twice, holds that expire, and what happens when Redis crashes.', 'live': 'Design live cricket streaming in a system design interview: video pieces, the CDN, the live viewer count, sudden crowds and the delay behind the stadium.', 'quick': 'Design ten-minute grocery delivery in a system design interview: which store delivers, reserving a basket, picking, wrong stock and refilling.', 'track': 'Design rider matching and live tracking in a system design interview: positions, map cells, the right moment to ask, open connections, restaurant search and taxi trips.', 'flags': 'Design feature flags and live settings in a system design interview: checks without network, percentages, changes in seconds, bad values and defaults.', 'wallet': 'Design a wallet with UPI payments in a system design interview: two entries for each payment, trying again safely, payments without an answer, cards, fraud checks and reconciliation.', 'clicks': 'Design an ad click counter in a system design interview: minutes with late clicks, one famous advert, counting once after a crash, bots and exact bills.', 'board': 'Design a live leaderboard in a system design interview: sorted sets, one six that changes three million scores, exact places, ties and prizes.', 'cart': 'Design a cart with coupons in a system design interview: guest carts, prices that change, limits for uses and money, and returns that fit to the paisa.', 'short': 'Design a URL shortener in a system design interview: short codes from numbers, codes that are hard to guess, caching, 301 or 302, and counting clicks.', 'stay': 'Design hotel and ticket booking in a system design interview: search, nights, holds, supplier prices, a saga with a way back for each step, an outbox and refunds.', 'feed': 'Design a social media feed in a system design interview: spreading posts, accounts with millions of followers, paging, ranking, like counters and privacy.', 'video': 'Design YouTube or Netflix in a system design interview: uploads in parts, preparing films, changing quality, CDN, locked films and continue watching.', 'agent': 'Design an AI agent platform in a system design interview: the agent loop, runs that survive crashes, human approval, tool permissions, prompt injection and memory.', 'torrent': 'Design BitTorrent in a system design interview: pieces and fingerprints, finding others without a server, rarest first, fairness, and files for thousands of servers.'}
DESC['dotnet']='.NET and C# explained with step-by-step animations: memory, garbage collection, async and await, LINQ, ASP.NET Core, connection pools, ADO.NET, Dapper, EF Core, N+1 and performance.'
LINK={}
WORDS={}
JSWORDS={}
# Dark greys of the template, moved to the storm blue of the site. Diagrams stay dark in both themes.
HEX={'#0d1116':'var(--stage)','#11161c':'var(--stage)','#171d24':'#1a3a53','#36414d':'#46698a','#20272f':'#24485f','#12171d':'#0d2233','#13202b':'#14395a','#3b78a5':'#4b93c8','#231a18':'#3a2c25','#7a4a39':'#a5674f','#12211c':'#123a34','#2c6a53':'#3a8d6f','#1a2114':'#33331a','#64782f':'#a3862f','#161b21':'#122e43','#22202c':'#2f2f52','#665c86':'#8478b5','#2b151b':'#43202b','#12251e':'#123a34','#5b6773':'#6f8aa0','#7b8794':'#8ba0b1','#8c98a4':'#9db1c1','#36404b':'#35546d','#2d3640':'#28475e','#46525f':'#557793','#4a5663':'#5d7f9b','#2f3943':'#2b4c65','#141a21':'#133048','#2d3742':'#35566f','#dfe6ec':'#e6eef4','#c9d3dc':'#d3dfe8','#0b0e12':'#10202e','#c8f54221':'var(--on-line)','#ccd4db':'var(--ink)','#0a0d11':'var(--stage)','#d6dee6':'#e6eef4','#ff9d7e':'var(--code-key)','#c3e88d':'var(--code-str)','#8794a1':'var(--code-com)','#82c9ff':'var(--code-type)','#d3a6f0':'var(--code-key)'}
left={}
PRACT={'crm': [('Next: flash sale', 'hld-flash-sale.html'), ('Patterns for whole systems, animated', 'visual-patterns-2.html')], 'sale': [('Next: live streaming', 'hld-live-streaming.html'), ('Ticket booking, low-level', 'lld-movie-booking.html')], 'live': [('Next: ten-minute delivery', 'hld-quick-commerce.html'), ('System design scenarios', 'scenariobasedsystemdesignquestions.html')], 'quick': [('Next: delivery tracking', 'hld-delivery-tracking.html'), ('PostgreSQL, animated', 'visual-postgresql.html')], 'track': [('Next: feature flags', 'hld-feature-flags.html'), ('Food delivery orders, low-level', 'lld-food-delivery.html')], 'flags': [('Next: wallet and UPI', 'hld-wallet-upi.html'), ('Patterns for whole systems, animated', 'visual-patterns-2.html')], 'wallet': [('Next: ad clicks', 'hld-ad-clicks.html'), ('Expense splitting, low-level', 'lld-expense-splitting.html')], 'clicks': [('Next: leaderboard', 'hld-leaderboard.html'), ('Kafka, animated', 'visual-kafka.html')], 'board': [('Next: cart and coupons', 'hld-cart-coupons.html'), ('Go concurrency, animated', 'visual-go-concurrency.html')], 'cart': [('Next: URL shortener', 'hld-url-shortener.html'), ('System design scenarios', 'scenariobasedsystemdesignquestions.html')], 'short': [('Next: hotel and ticket booking', 'hld-booking.html'), ('Rate limiter, low-level', 'lld-rate-limiter.html')], 'stay': [('Next: social media feed', 'hld-social-feed.html'), ('Movie ticket booking, low-level', 'lld-movie-booking.html')], 'feed': [('Next: video streaming', 'hld-video-streaming.html'), ('Notifications, low-level', 'lld-notifications.html')], 'video': [('Next: AI agent platform', 'hld-ai-agents.html'), ('Live streaming', 'hld-live-streaming.html')], 'agent': [('Next: BitTorrent', 'hld-bittorrent.html'), ('AI, step by step', 'visual-ai.html')], 'torrent': [('First one: CRM', 'hld-crm.html'), ('System design scenarios', 'scenariobasedsystemdesignquestions.html')]}
PRACT['dotnet']=[('.NET quiz','quiz.html?id=dotnet'),('.NET interview questions','questions-viewer.html?t=dotnet'),('PostgreSQL, animated','visual-postgresql.html')]
if sys.argv[1:]: G={k:G[k] for k in sys.argv[1:]}
CSS={}
PAGES={}
def themed(css):
    css=re.sub(r'(?<![\w-])color:var\(--run\)','color:var(--accent)',css); css=re.sub(r'(?<![\w-])color:var\(--err\)','color:var(--bad)',css)
    for a,b in [('outline:2px solid var(--run)','outline:3px solid var(--accent)'),('a.seen::before{background:var(--run);border-color:var(--run)}','a.seen::before{background:var(--accent);border-color:var(--accent)}'),
      ('.segs i{grid-area:1/1;height:5px;border-radius:3px;background:var(--run)','.segs i{grid-area:1/1;height:5px;border-radius:3px;background:var(--accent)'),('border-radius:3px;background:#35546d}','border-radius:3px;background:var(--line)}'),
      ('border-radius:2px;background:var(--run)}','border-radius:2px;background:var(--accent)}'),('border:1.5px solid #6f8aa0','border:1.5px solid var(--mute)'),('height:2px;background:#6f8aa0','height:2px;background:var(--mute)'),
      ('.par button[aria-pressed=true]{background:var(--ink);color:#10202e;border-color:var(--ink)}','.par button[aria-pressed=true]{background:var(--btn);color:var(--on-btn);border-color:var(--btn)}'),
      ('.chap{background:var(--run);color:#10202e;','.chap{background:var(--storm);color:#fff;'),('.code{border:1px solid var(--line);border-radius:16px;background:var(--stage)','.code{border:1px solid var(--line);border-radius:16px;background:var(--code-bg)'),
      ('pre.term{background:var(--stage)','pre.term{background:var(--code-bg)'),('line-height:1.6;color:#e6eef4}','line-height:1.6;color:var(--ink)}')]: css=css.replace(a,b)
    return css
for k,page in G.items():
    s=open(FOLDER.get(k,'hld/'+k)+'/dist/index.html').read(); JS=f'assets/visual/{k if k in FOLDER else "hld-"+k}.js'
    css='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',s,re.S)).strip()
    js=re.search(r'<script>(.*)</script>\s*</body>',s,re.S).group(1)
    title=re.search(r'<title>([^<]*)',s).group(1)
    body=s[s.index('<body>')+6:s.rindex('<script>')]; body=re.sub(r'<style[^>]*>.*?</style>\s*','',body,flags=re.S)
    # ── styles
    css=re.sub(r':root\{color-scheme:dark.*?monospace\}\n','',css,count=1,flags=re.S); assert ':root{' not in css
    css=re.sub(r'/\* Graphite and lime.*?\*/\n','',css)
    css=re.sub(r"pre \.n\{color:#ffd166\}",'pre .n{color:var(--code-num)}',css)
    for a,b in HEX.items(): css=re.sub(re.escape(a)+r'(?![0-9a-fA-F])',b,css)
    css=re.sub(r'(?<![\w-])nav (h3|ul|a)',r':is(#side,#menu) \1',css); css=re.sub(r'(?m)^footer\{','.gfoot{',css).replace('}footer p{','}.gfoot p{')
    css=themed(css)
    CSS[k]=css.split('\n')
    # ── words
    for a,b in WORDS.get(k,[]):
        assert a in body,(k,a); body=body.replace(a,b)
    j0=js
    for a,b in JSWORDS.get(k,[]): assert js.count(a)==1; js=js.replace(a,b)
    n=len(re.findall(r'(?i)\blime\b',body))+len(re.findall(r'(?i)\blime\b',js))
    f=lambda t:re.sub(r'\blime\b','yellow',re.sub(r'\bLime\b','Yellow',t)); body=f(body); js=f(js)
    old="document.querySelectorAll('nav a[aria-current]')"; assert js.count(old)==1; js=js.replace(old,"document.querySelectorAll('#side a[aria-current],#menu a[aria-current]')")
    assert body.count('<main>')==1; body=body.replace('<main>','<main id="main">')
    for a,b in LINK.items(): body=body.replace('https://claude.ai/artifact/'+a,b); js=js.replace('https://claude.ai/artifact/'+a,b)
    assert 'claude.ai' not in body+js,k
    assert body.count('<footer')==1; body=body.replace('<footer','<nav class="practise" aria-label="Practise this topic"><h2>Now practise it</h2><p>'+''.join(f'<a href="{h}">{t}</a>' for t,h in PRACT[k])+'<a href="markdownreader.html">All guides</a></p></nav><footer class="gfoot"',1)
    open(JS,'w').write(js.strip()+'\n')
    left[k]=(n,sorted(set(re.findall(r'#[0-9a-fA-F]{6}\b',css))),sum(a!=b for a,b in zip(j0.split('\n'),js.split('\n'))))
    PAGES[k]=(page,f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} - Code Monsoon</title>
<meta name="description" content="{DESC[k]}">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/shell.css">
<link rel="stylesheet" href="assets/visual-guide.css">
@@EXTRA@@<script src="assets/site.js"></script>
</head>
<body>
<script>CM.header('guides')</script>
{body.strip()}
<script>CM.footer()</script>
<script src="assets/catalog.js"></script>
<script src="{JS}"></script>
</body>
</html>
''')


shared=open('assets/visual-guide.css').read().split('\n'); new=[]
for k,(page,html) in PAGES.items():
    extra=[l for l in CSS[k] if l.strip() and l not in shared]
    if not new: new=extra
    assert extra==new,k
    open(page+'.html','w').write(html.replace('@@EXTRA@@',''))
print('extra css',len(new)); print('\n'.join(l[:160] for l in new)); print({k:v[0] for k,v in left.items()})
