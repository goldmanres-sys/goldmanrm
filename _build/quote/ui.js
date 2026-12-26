// Instant quote form on the translation page.
(() => {
  // FormSubmit emails the quote to the client and to Goldman. Set LIVE to true once Goldman has clicked the activation email.
  // Before that, only the setup link (?setup=1) sends, so no client lands on an activation page.
  const LIVE = false, TO = 'https://formsubmit.co/goldmanres@gmail.com', params = new URLSearchParams(location.search), SEND = LIVE || params.has('setup');
  const f = document.querySelector('#instant form'); if (!f) return;
  const out = f.querySelector('.qres'), F = f.elements, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const now = new Date(), iso = n => new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() + n)).toISOString().slice(0, 10), today = iso(0);
  F.start.min = F.start.value = today; F.start.max = iso(14);
  const read = () => ({ job: F.job.value, minutes: F.minutes.value, turnaround: F.turnaround.value, from: F.from.value, to: F.to.value, words: F.words.value, certified: F.certified.checked, start: F.start.value, name: F.name.value.trim(), company: F.company.value.trim(), address: F.address.value.trim(), email: F.email.value.trim(), phone: F.phone.value.trim(), website: F.website.value });
  if (SEND) f.querySelector('[type=submit]').textContent = 'Email me this quote';
  let q;
  function show() {
    const rec = F.job.value !== 'Document translation', tr = F.job.value !== 'Transcription';
    f.querySelectorAll('[data-if]').forEach(x => { x.hidden = !(x.dataset.if === 'rec' ? rec : tr); });
    F.minutes.required = rec; F.words.required = !rec;
    f.querySelector('.wopt').hidden = !rec;
    q = goldmanQuote(read(), today);
    out.innerHTML = q.error ? `<p>${q.error}</p>` : `<ul class="qrows">${q.rows.map(r => `<li><span>${esc(r[0])}<small>${esc(r[1])}</small></span><b>${esc(r[2])}</b></li>`).join('')}</ul><p class="qtotal"><span>Total</span><b>${esc(q.total)}</b></p><dl>${q.dates.map(d => `<div><dt>${d[0]}</dt><dd>${esc(d[1])}</dd></div>`).join('')}</dl><p class="small">${q.notes.map(esc).join(' ')}</p>`;
  }
  f.addEventListener('input', show); f.addEventListener('change', show); show();
  const box = f.querySelector('.sent'), say = html => { box.hidden = false; box.innerHTML = html; box.focus(); };
  function byHand(why) {
    const d = read(), text = ['Hi Goldman, please confirm this quote.', '', 'Name: ' + d.name, d.company && 'Company: ' + d.company, 'Address: ' + d.address, 'Email: ' + d.email, d.phone && 'Phone: ' + d.phone, '', ...q.rows.map(r => r.join(' | ')), 'Total: ' + q.total, '', ...q.dates.map(x => x.join(': '))].filter(x => x !== '' && x !== false || x === '').join('\n');
    say(`<b>${why}</b><p>Send it to us on WhatsApp or by email and we will confirm it.</p><div class="btns" style="margin-top:0"><a class="btn g" target="_blank" rel="noopener">Send on WhatsApp</a><a class="btn line">Send by email</a></div>`);
    const [a, b] = box.querySelectorAll('a'); a.href = 'https://wa.me/60164741930?text=' + encodeURIComponent(text); b.href = 'mailto:goldmanres@gmail.com?subject=' + encodeURIComponent('URGENT: quote request from ' + d.name) + '&body=' + encodeURIComponent(text);
  }
  function sendQuote() {
    const d = read(), t = new Date(), two = n => String(n).padStart(2, '0');
    const no = 'GQ-' + today.slice(2).replace(/-/g, '') + '-' + two(t.getHours()) + two(t.getMinutes()) + two(t.getSeconds());
    const fields = [['Quote number', no], ['name', d.name], ['Company', d.company], ['Address', d.address], ['email', d.email], ['Phone', d.phone], ...q.dates, ...q.rows.map(r => [r[0], r[1] + ' = ' + r[2]]), ['Total', q.total], ['Notes', q.notes.join(' ')],
      ['_subject', 'URGENT: quote ' + no + ', ' + d.name + ', ' + q.total], ['_template', 'table'], ['_honey', d.website],
      ['_autoresponse', 'Thank you for asking Goldman Resources & Management for a quote. Your quote ' + no + ' is below. Total: ' + q.total + '. To accept it, send your file and the quote number to goldmanres@gmail.com or WhatsApp 016-474 1930.'],
      ['_next', location.origin + location.pathname + '?quote=sent']];
    try { sessionStorage.setItem('quote', JSON.stringify([no, d.email])); } catch (x) {}
    const g = document.createElement('form'); g.method = 'POST'; g.action = TO; g.hidden = true;
    fields.filter(x => x[1]).forEach(([k, v]) => { const i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = v; g.append(i); });
    document.body.append(g); g.submit();
  }
  if (params.get('quote') === 'sent') {
    let s = []; try { s = JSON.parse(sessionStorage.getItem('quote')) || []; } catch (x) {}
    say(`<b>Quote ${esc(s[0] || '')} is on its way${s[1] ? ' to ' + esc(s[1]) : ''}.</b><p>Check your spam folder if it is not there in a few minutes. To accept, send us your file and the quote number.</p>`);
    const go = () => box.scrollIntoView({ block: 'center' }); document.readyState === 'complete' ? go() : addEventListener('load', () => setTimeout(go, 100));
  }
  f.addEventListener('submit', e => {
    e.preventDefault(); show(); if (q.error) return say(`<b>${q.error}</b>`);
    if (SEND) sendQuote(); else byHand('Your quote is ready.');
  });
})();
