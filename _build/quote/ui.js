// Instant quote form on the translation page.
(() => {
  // Paste the web app address from Google Apps Script here to send quotes by email automatically.
  const SEND = '';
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
  f.addEventListener('submit', async e => {
    e.preventDefault(); show(); if (q.error) return say(`<b>${q.error}</b>`);
    if (!SEND) return byHand('Your quote is ready.');
    const b = f.querySelector('[type=submit]'), label = b.textContent; b.disabled = true; b.textContent = 'Sending your quote';
    try {
      const r = await (await fetch(SEND, { method: 'POST', body: JSON.stringify(read()) })).json();
      if (r.ok) say(`<b>Quote ${esc(r.no)} is on its way to ${esc(F.email.value)}.</b><p>Check your spam folder if it is not there in a few minutes. Reply to that email to accept the quote or ask a question.</p>`);
      else byHand(esc(r.error || 'We could not email your quote.'));
    } catch (x) { byHand('We could not email your quote just now.'); }
    b.disabled = false; b.textContent = label;
  });
})();
