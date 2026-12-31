# Code Monsoon

Interview practice for software engineers: questions with full answers, quizzes, DSA problems, Go drills and long-form guides. A static site with no build step, deployed to GitHub Pages on every push to `master`.

## Run it

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening the files directly will not work, because pages load their content with `fetch`.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html` | Dashboard |
| `questions-viewer.html`, `dsa-questions-viewer.html` | Practice view for questions and DSA problems (`assets/practice.js`) |
| `dsa-pattern-map.html` | 98 DSA patterns with step-through diagrams (`assets/pattern-map.js`, `assets/pattern-map.css`) |
| `visual-*.html` | Animated guides. Each has its own script in `assets/visual/`; they share `assets/visual-guide.css` |
| `agentic-ai.html`, `agentic-ai-*.html` | The agentic AI course: contents and one page per chapter. Written by `course/build.py` from `course/agentic-ai/*.md` and `course.json`, so edit those. Styles and progress are in `assets/course.css` and `assets/course.js`. The moving diagrams are in `assets/course-motion.js`; `course/agentic-ai/motion.json` says where each one goes |
| `hld-*.html` | System design interview questions, one per page. Their sources and tests are in `hld/`, see `hld/README.md` |
| `lld-*.html` | Low-level design interview questions, one per page. The Go code they show is in `lld/`, with tests: `cd lld && go test -race ./...` |
| `quiz.html`, `custom-test.html` | Quizzes and mixed tests (`assets/quiz.js`) |
| `codechecker.html`, `golang-fill-blanks.html` | Code from memory, Go drills |
| `login.html`, `account.html` | Working login for one user (`assets/account.js`). Change it with `node scripts/set-login.mjs <username>`. No page is locked behind it |
| `signup.html`, `forgot-password.html`, `reset-password.html`, `verify-email.html`, `contact.html` | Placeholders. They send and save nothing |
| `markdownreader.html` | Guides and notes from `docs/` |
| `assets/shell.css` | Colours, type, header and footer |
| `assets/site.css`, `assets/site.js` | Shared page styles and helpers |
| `docs/` | Source notes. Edit these, not the generated JSON |

## Change the content

1. Edit the notes in `docs/` or a quiz in `quiz-data/`.
2. Rebuild, then check for broken links:

```
python3 extract_questions.py
python3 extract_dsa_questions.py
node convert_terminology.js
python3 course/build.py                          # only after a change in course/
node scripts/build-catalog.mjs
node scripts/stamp-assets.mjs
node scripts/check-site.mjs
```

Run `stamp-assets.mjs` after any change in `assets/`, so visitors get the new styles and scripts at once.

`build-catalog.mjs` counts the real content, so the numbers on the site are always right. Progress is kept in the visitor's browser (`localStorage`).
