/* HTML building blocks for content.mjs. Strings are HTML: escape < and & in code yourself. */
export const table = (head, rows, cls = '') => `<div class="scroll"><table class="${cls}"><thead><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(q => `<tr>${q.map((x, i) => i ? `<td>${x}</td>` : `<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
/* mark a dangerous cell */
export const bad = s => `<em>${s}</em>`;
export const h3 = s => `<h3>${s}</h3>`;
export const note = s => `<p class="note">${s}</p>`;
export const tip = s => `<p class="tip">${s}</p>`;
/* numbered list: [['Name', 'explanation'], ...] */
export const steps = rows => `<ol class="ord">${rows.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ol>`;
/* big figures: [['180 ns', 'one goroutine switch'], ...] */
export const nums = rows => `<dl class="nums">${rows.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join('')}</dl>`;
/* two-column rows for reference sections */
export const pairs = rows => `<ul class="hb">${rows.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul>`;
export const columns = rows => `<div class="two">${rows.map(([b, t]) => `<div><h3>${b}</h3><p>${t}</p></div>`).join('')}</div>`;
/* self-test: [['question', 'answer', 'topic-id'], ...] */
export const quiz = rows => rows.map(([q, a, id]) => `<details><summary>${q}</summary><p>${a}${id ? ` <a href="#${id}">See it again</a>` : ''}</p></details>`).join('');
/* a section without an animation */
export const section = (id, nav, title, html, lead = '') => ({ id, nav, html: `<h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}${html}` });
