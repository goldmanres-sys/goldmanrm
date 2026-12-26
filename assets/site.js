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
