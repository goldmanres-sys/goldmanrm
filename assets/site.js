// Goldman site behaviour: menu, page sections, phone bar and WhatsApp forms.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const top = $('.top'), burger = $('.burger'), groups = $$('.menu > li:has(> .panel)');
  const wide = matchMedia('(min-width:981px)');
  const shut = except => groups.forEach(g => { if (g !== except) { g.classList.remove('open'); $('button', g).setAttribute('aria-expanded', 'false'); } });
  const drawer = on => { top.classList.toggle('menuopen', on); burger.setAttribute('aria-expanded', on); burger.lastElementChild.textContent = on ? 'Close' : 'Menu'; document.documentElement.style.overflow = on ? 'hidden' : ''; shut(); if (on && groups[0]) { groups[0].classList.add('open'); $('button', groups[0]).setAttribute('aria-expanded', 'true'); } };
  // One timer for the whole menu, so moving between two items can never close the one you moved to
  let timer, byHover = null;
  const open = g => { clearTimeout(timer); shut(g); if (g) { g.classList.add('open'); $('button', g).setAttribute('aria-expanded', 'true'); } };
  const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms); };
  groups.forEach(g => {
    const b = $('button', g);
    b.addEventListener('click', () => { const keep = byHover === g; byHover = null; open(g.classList.contains('open') && !keep ? null : g); });
    g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) { if (g.classList.contains('open')) clearTimeout(timer); else later(() => { byHover = g; open(g); }, 90); } });
    g.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && wide.matches) later(() => { byHover = null; open(null); }, 260); });
    g.addEventListener('focusout', e => { if (wide.matches && e.relatedTarget && !g.contains(e.relatedTarget) && g.classList.contains('open')) open(null); });
  });
  burger.addEventListener('click', () => drawer(!top.classList.contains('menuopen')));
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const g = $('.menu > .open'); if (g && wide.matches) { shut(); $('button', g).focus(); } else if (top.classList.contains('menuopen')) { drawer(false); burger.focus(); } });
  document.addEventListener('click', e => { if (!top.contains(e.target)) shut(); else if (e.target.closest('.menu a')) drawer(false); });
  wide.addEventListener('change', () => { shut(); drawer(false); });

  // Highlight the section being read
  const links = $$('.toc a');
  if (links.length) {
    const secs = links.map(a => document.getElementById(a.hash.slice(1)));
    const mark = () => { let n = -1; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .35) n = i; }); links.forEach((a, i) => { if (i === n) { if (!a.hasAttribute('aria-current')) { a.setAttribute('aria-current', 'true'); const bar = a.closest('.toc'); bar.scrollTo({left: a.offsetLeft - 40, behavior: 'smooth'}); } } else a.removeAttribute('aria-current'); }); };
    let busy; addEventListener('scroll', () => { if (!busy) busy = requestAnimationFrame(() => { busy = 0; mark(); }); }, {passive: true}); mark();
  }
  // Phone action bar: after the first screen, out of the way of forms and the footer
  const dock = $('.dock');
  if (dock) { const near = new Set(), show = () => dock.classList.toggle('on', scrollY > innerHeight * .7 && !near.size); new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? near.add(e.target) : near.delete(e.target)); show(); }).observe($('.foot')); $$('form').forEach(f => new IntersectionObserver(es => { es[0].isIntersecting ? near.add(f) : near.delete(f); show(); }).observe(f)); addEventListener('scroll', show, {passive: true}); }

  // Animated drawings: play once when seen, then wait for a tap
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  $$('.scene').forEach(s => {
    const fr = $$('.f', s), caps = $$('.caps button', s), notes = $$('.sn', s), play = $('.play', s); let at = 0, timer, done = false;
    const show = i => { at = i; fr.forEach(f => f.classList.remove('on')); void s.offsetWidth; fr[i].classList.add('on'); caps.forEach((c, n) => c.setAttribute('aria-pressed', n === i)); notes.forEach((c, n) => c.classList.toggle('on', n === i)); };
    const label = t => { if (play) { play.hidden = false; play.classList.toggle('on', t === 'Pause'); play.setAttribute('aria-label', t + ' the animation'); } };
    const stop = () => { clearInterval(timer); timer = 0; label('Play'); };
    const run = () => { clearInterval(timer); done = true; show(0); label('Pause'); timer = setInterval(() => { if (at + 1 < fr.length) show(at + 1); else stop(); }, 3200); };
    caps.forEach((c, i) => c.addEventListener('click', () => { done = true; stop(); show(i); }));
    if (!play) return;
    play.addEventListener('click', () => timer ? stop() : run());
    if (calm.matches) return label('Play');
    new IntersectionObserver(es => { if (es[0].isIntersecting) { if (!done) run(); } else if (timer) { stop(); done = false; } }, {threshold: .5}).observe($('.stage', s));
  });

  // Pickers: one choice, one short answer
  $$('.pick').forEach(p => {
    const tabs = $$('[role=tab]', p), panes = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
    const pick = i => { tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; panes[n].classList.toggle('on', n === i); }); };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { pick(i); if (panes[i].getBoundingClientRect().bottom > innerHeight || panes[i].getBoundingClientRect().top < 0) panes[i].scrollIntoView({block: innerWidth < 801 ? 'start' : 'nearest', behavior: calm.matches ? 'auto' : 'smooth'}); });
      t.addEventListener('keydown', e => { const n = {ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1}[e.key]; if (n === undefined) return; e.preventDefault(); const j = (n + tabs.length) % tabs.length; pick(j); tabs[j].focus(); });
    });
  });

  // HR price slider
  $$('.calc').forEach(c => {
    const r = $('input', c), out = $('output', c), n = $('b', c), a = $('a', c);
    const set = () => { n.textContent = r.value; out.textContent = 'From RM' + (r.value * 15).toLocaleString('en-MY') + ' a month'; a.href = 'https://wa.me/60164741930?text=' + encodeURIComponent('Hi Goldman, please quote HR and payroll for ' + r.value + ' staff.'); };
    r.addEventListener('input', set); set();
  });

  // Forms write a WhatsApp message (or an email) that the visitor sends
  $$('form[data-intro]').forEach(f => {
    const pick = new URLSearchParams(location.search).get('service'), sel = f.elements.service; if (pick && sel) { const o = [...sel.options].find(o => o.dataset.k === pick); if (o) sel.value = o.value; }
    f.addEventListener('submit', e => {
      e.preventDefault();
      const rows = $$('[data-l]', f).map(x => [x.dataset.l, x.type === 'checkbox' ? (x.checked ? 'yes' : 'no') : x.value.trim()]).filter(r => r[1]);
      const text = f.dataset.intro + '\n' + rows.map(r => r[0] + ': ' + r[1]).join('\n');
      const wa = 'https://wa.me/60164741930?text=' + encodeURIComponent(text), mail = 'mailto:goldmanres@gmail.com?subject=' + encodeURIComponent(f.dataset.subject) + '&body=' + encodeURIComponent(text);
      let box = $('.sent', f); if (!box) { box = document.createElement('div'); box.className = 'sent'; box.setAttribute('role', 'status'); box.tabIndex = -1; f.append(box); }
      box.innerHTML = '<b>Your message is ready.</b><p>Press send in WhatsApp to finish. If it did not open, use one of these.</p><div class="btns" style="margin-top:0"><a class="btn g" target="_blank" rel="noopener">Open WhatsApp</a><a class="btn line">Send by email</a></div>';
      const [a, b] = $$('a', box); a.href = wa; b.href = mail; box.focus(); window.open(wa, '_blank', 'noopener');
    });
  });
})();
