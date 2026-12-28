# Sources of the system design guides

Each folder is one page: `content.mjs` (text), `scenes*.js` (animations and diagrams), `samples/` (the code that the page shows).

```
bash hld/test.sh sale                # runs the samples: PostgreSQL 16, Redis 7, Go, Node.js
cd hld && node kit/build.mjs sale    # writes sale/dist/index.html, a page of its own
python3 scripts/qa.py sale/dist/index.html
cd .. && python3 hld/to_site.py      # needs all of them built. Writes hld-*.html and assets/visual/hld-*.js
node scripts/build-catalog.mjs && node scripts/stamp-assets.mjs && node scripts/check-site.mjs
```

`poster.mjs` in a folder is the large picture of the whole architecture (functions in `kit/poster.mjs`). After `to_site.py`, `python3 hld/scripts/poster.py hld-url-shortener` saves it as a PNG in `images/`.
