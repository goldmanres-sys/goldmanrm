// Full range page: label filter and search, picture viewer with zoom, and a quote list sent by WhatsApp.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text) x.textContent = text; return x; };
  const button = (cls, text) => { const b = el('button', cls, text); b.type = 'button'; return b; };
  const fams = $$('.sec:has(> .wrap > .fam)');
  if (!fams.length) return;

  // Filter and search
  const bar = el('div', 'finder'), chips = el('div', 'chips'), status = el('p', 'small found');
  chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', 'Show products by label');
  status.setAttribute('role', 'status');
  const label = el('label', 'find', 'Find a product or size'), box = el('input'); box.type = 'search'; box.placeholder = 'Try kraft box or 12 oz'; label.append(box);
  let want = '';
  [['', 'All products'], ['c', 'Compostable'], ['b', 'Biodegradable'], ['r', 'Recyclable']].forEach(([k, n]) => {
    const b = button('chip', n); b.setAttribute('aria-pressed', !k);
    b.addEventListener('click', () => { want = k; $$('.chip', chips).forEach(c => c.setAttribute('aria-pressed', c === b)); apply(); });
    chips.append(b);
  });
  const wrap = el('div', 'wrap'); wrap.append(chips, label, status); bar.append(wrap); fams[0].before(bar);
  const rows = $$('.sizes > div').map(row => ({row, fam: row.closest('.sec'), text: (row.textContent + ' ' + $('h2', row.closest('.fam')).textContent).toLowerCase()}));
  const apply = () => {
    const words = box.value.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    rows.forEach(o => { const on = (!want || o.row.dataset.t === want) && words.every(w => /^\d/.test(w) ? new RegExp('(^|[^\\d.,])' + w.replace(/[^\w]/g, '\\$&') + '(?![\\d])').test(o.text) : o.text.includes(w)); o.row.hidden = !on; n += on; });
    fams.forEach(f => { f.hidden = !$('.sizes > div:not([hidden])', f); $('.fam details', f).open = !!(want || words.length); });
    status.textContent = want || words.length ? (n ? n + ' product line' + (n > 1 ? 's' : '') + ' found' : 'Nothing found. Ask us on WhatsApp and we will check for you.') : '';
  };
  box.addEventListener('input', apply);
  // A menu link to a hidden group shows everything again
  document.addEventListener('click', e => { const a = e.target.closest('a[href*="#"]'), t = a && a.hash && document.getElementById(a.hash.slice(1)); if (t && t.hidden) { box.value = ''; $('.chip', chips).click(); } }, true);

  // Picture viewer
  const view = el('dialog', 'viewer'); view.setAttribute('aria-label', 'Product picture');
  const pan = el('div', 'pan'), big = el('img'), cap = el('p'), close = button('vclose', 'Close'), prev = button('vnav', 'Previous'), next = button('vnav', 'Next'), zoom = button('vnav', 'Zoom in'), tools = el('div', 'vtools');
  cap.setAttribute('role', 'status'); big.draggable = false; pan.tabIndex = 0; pan.setAttribute('aria-label', 'Picture. When zoomed in, drag or use the arrow keys to look around.'); pan.setAttribute('role', 'group');
  tools.append(prev, zoom, next, close); view.append(pan, cap, tools); document.body.append(view);
  const shots = $$('.gal img'); let at = 0;
  const setZoom = (on, x = .5, y = .5) => { pan.classList.toggle('in', on); zoom.textContent = on ? 'Zoom out' : 'Zoom in'; if (on) { pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) * x; pan.scrollTop = (pan.scrollHeight - pan.clientHeight) * y; } };
  const show = i => { at = (i + shots.length) % shots.length; setZoom(false); big.src = shots[at].src; big.alt = shots[at].alt; if (!big.isConnected) pan.append(big); cap.textContent = shots[at].alt.replace(', serving suggestion', '') + ' (' + (at + 1) + ' of ' + shots.length + ')'; };
  shots.forEach((im, i) => {
    const b = button('shot'); im.replaceWith(b); b.append(im); b.setAttribute('aria-label', 'Enlarge picture: ' + im.alt.replace(', serving suggestion', ''));
    b.addEventListener('click', () => { show(i); view.showModal(); });
  });
  prev.addEventListener('click', () => show(at - 1)); next.addEventListener('click', () => show(at + 1)); close.addEventListener('click', () => view.close());
  zoom.addEventListener('click', () => setZoom(!pan.classList.contains('in')));
  view.addEventListener('click', e => { if (e.target === view) view.close(); });
  view.addEventListener('keydown', e => { if (pan.classList.contains('in')) return; if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  let from = null, moved = false;
  pan.addEventListener('pointerdown', e => { moved = false; from = {x: e.clientX, y: e.clientY, l: pan.scrollLeft, t: pan.scrollTop, mouse: e.pointerType === 'mouse'}; });
  pan.addEventListener('pointermove', e => { if (!from) return; const dx = e.clientX - from.x, dy = e.clientY - from.y; if (Math.abs(dx) + Math.abs(dy) > 8) moved = true; if (from.mouse && pan.classList.contains('in')) { pan.scrollLeft = from.l - dx; pan.scrollTop = from.t - dy; } });
  addEventListener('pointerup', e => { if (from && !pan.classList.contains('in') && Math.abs(e.clientX - from.x) > 60) show(at + (e.clientX < from.x ? 1 : -1)); from = null; });
  pan.addEventListener('click', e => { if (moved) return; const r = big.getBoundingClientRect(); setZoom(!pan.classList.contains('in'), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });

  // Quote list
  let list = {}; try { list = JSON.parse(sessionStorage.getItem('quote')) || {}; } catch (e) {}
  const tray = el('section', 'quote'), sum = button('qsum'), body = el('div', 'qbody'), items = el('ul'), send = el('a', 'btn g', 'Send on WhatsApp'), clear = button('btn line', 'Clear list');
  tray.setAttribute('aria-label', 'Your quote list'); send.target = '_blank'; send.rel = 'noopener'; body.id = 'qbody'; sum.setAttribute('aria-controls', 'qbody'); sum.setAttribute('aria-expanded', 'false'); body.hidden = true;
  const acts = el('div', 'qacts'); acts.append(send, clear); body.append(items); tray.append(sum, body, acts); document.body.append(tray);
  const QTY = ['50', '1,000', '5,000', '10,000', '50,000', '200,000 or a container'], adds = {};
  const link = () => { send.href = 'https://wa.me/60164741930?text=' + encodeURIComponent('Hi Goldman, please quote these items:\n' + Object.entries(list).map(([k, q], i) => (i + 1) + '. ' + k + ', quantity: ' + q).join('\n')); };
  const save = () => { try { sessionStorage.setItem('quote', JSON.stringify(list)); } catch (e) {} };
  const draw = () => {
    const keys = Object.keys(list); document.body.classList.toggle('quoting', keys.length > 0); tray.classList.toggle('on', keys.length > 0);
    sum.textContent = keys.length + ' item' + (keys.length === 1 ? '' : 's') + ' in your quote list'; link(); items.textContent = '';
    keys.forEach(k => {
      const li = el('li'), n = el('span', '', k), q = el('select'), x = button('qx', 'Remove');
      q.setAttribute('aria-label', 'Quantity for ' + k); QTY.forEach(v => { const o = el('option', '', v); o.selected = list[k] === v; q.append(o); });
      q.addEventListener('change', () => { list[k] = q.value; save(); link(); });
      x.setAttribute('aria-label', 'Remove ' + k); x.addEventListener('click', () => { delete list[k]; save(); draw(); sum.focus(); });
      li.append(n, q, x); items.append(li);
    });
    for (const k in adds) { const on = k in list; adds[k].textContent = on ? 'Added' : 'Add'; adds[k].setAttribute('aria-pressed', on); adds[k].setAttribute('aria-label', (on ? 'Added to quote list: ' : 'Add to quote list: ') + adds[k].dataset.n); }
    if (!keys.length) { body.hidden = true; sum.setAttribute('aria-expanded', 'false'); }
  };
  rows.forEach(({row}) => {
    const fam = row.closest('.fam'), key = $('.code', fam).textContent + ' ' + $('dt', row).textContent + (/^Tell us/.test($('dd', row).textContent) ? '' : ' (' + $('dd', row).textContent + ')');
    const b = button('add', 'Add'), cell = el('dd'); b.dataset.n = $('dt', row).textContent; cell.append(b); row.append(cell); adds[key] = b;
    b.addEventListener('click', () => { if (key in list) delete list[key]; else list[key] = '1,000'; save(); draw(); });
  });
  sum.addEventListener('click', () => { body.hidden = !body.hidden; sum.setAttribute('aria-expanded', !body.hidden); });
  clear.addEventListener('click', () => { list = {}; save(); draw(); });
  draw();
})();
