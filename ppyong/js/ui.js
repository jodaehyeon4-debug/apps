export const $ = (s, r = document) => r.querySelector(s), h = (t, c = '', html) => { const e = document.createElement(t); if (c) e.className = c; if (html != null) e.innerHTML = html; if (t === 'button') e.type = 'button'; return e; };
export const img = (n, c = '') => `<img class="${c}" src="assets/i/${n}.webp" alt="" draggable="false">`, ui = n => `<img src="assets/ui/${n}.webp" alt="" draggable="false">`, wait = ms => new Promise(r => setTimeout(r, ms));
export const btn = (html, f, c = '') => { const b = h('button', 'b ' + c, html); b.onclick = f; return b; };
