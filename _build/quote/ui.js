// Instant quote form on the translation page.
(() => {
  // Every quote goes to Goldman's WhatsApp as a job message, which the client sends with one tap.
  // The emailed copy uses FormSubmit. Set EMAIL to true once Goldman has clicked its activation email; ?setup=1 shows it for testing.
  const params = new URLSearchParams(location.search), EMAIL = false || params.has('setup'), TO = 'https://formsubmit.co/goldmanres@gmail.com';
  const f = document.querySelector('#instant form'); if (!f) return;
  const out = f.querySelector('.qres'), F = f.elements, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const now = new Date(), iso = n => new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() + n)).toISOString().slice(0, 10), today = iso(0);
  F.start.min = F.start.value = today; F.start.max = iso(14);
  const read = () => ({ job: F.job.value, minutes: F.minutes.value, turnaround: F.turnaround.value, from: F.from.value, to: F.to.value, words: F.words.value, certified: F.certified.checked, start: F.start.value, name: F.name.value.trim(), company: F.company.value.trim(), address: F.address.value.trim(), email: F.email.value.trim(), phone: F.phone.value.trim(), website: F.website.value });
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
  let no = '';
  function number() { const t = new Date(), two = n => String(n).padStart(2, '0'); return 'GQ-' + today.slice(2).replace(/-/g, '') + '-' + two(t.getHours()) + two(t.getMinutes()) + two(t.getSeconds()); }
  function job(d) {
    const due = (q.dates.find(x => x[0] === 'Transcript ready by') || ['', 'To be confirmed'])[1];
    return ['*NEW JOB ' + no + '*', '*Due:* ' + due, '*Total:* ' + q.total, '', '*Work*', ...q.rows.map(r => r[0] + ': ' + r[1] + ' = ' + r[2]), '', '*Client*', d.name, ...(d.company ? [d.company] : []), d.address, d.email, ...(d.phone ? [d.phone] : []), '', '*Dates*', ...q.dates.map(x => x.join(': ')), '', 'I will send the file in this chat.'].join('\n');
  }
  function printQuote(d) {
    const w = open('', '_blank'); if (!w) return;
    const table = rows => '<table>' + rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</table>';
    w.document.write('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Goldman quote ' + no + '</title><style>body{font:15px/1.5 Arial,sans-serif;color:#17181A;max-width:680px;margin:30px auto;padding:0 20px}header{border-bottom:4px solid #F6C445;padding-bottom:12px;color:#0F5C3A}header b{font-size:21px}table{width:100%;border-collapse:collapse;margin:18px 0}td{padding:9px 6px;border-bottom:1px solid #ddd;vertical-align:top}td:last-child{text-align:right;font-weight:bold}.t{font-size:20px;text-align:right}address{font-style:normal;white-space:pre-line}small{color:#555}</style><header><b>Goldman Resources &amp; Management</b><br><small>SSM 202503306841 (003793119-T). No. 108 (2nd Floor), Lengkok Cempaka 1, Bandar Amanjaya, 08000 Sungai Petani, Kedah<br>WhatsApp 016-474 1930. goldmanres@gmail.com</small></header><h1>Quote ' + no + '</h1><address>' + esc([d.name, d.company, d.address, d.email, d.phone].filter(Boolean).join('\n')) + '</address>' + table(q.dates) + table(q.rows) + '<p class="t"><b>Total: ' + esc(q.total) + '</b></p><small>' + q.notes.map(esc).join(' ') + '</small></html>');
    w.document.close(); w.focus(); setTimeout(() => w.print(), 300);
  }
  function sendJob() {
    no = number(); const d = read(), wa = 'https://wa.me/60164741930?text=' + encodeURIComponent(job(d));
    say(`<b>Quote ${no} is ready.</b><p>Press send in WhatsApp to give us the job, then share your file in the same chat. If WhatsApp did not open, use the button below.</p><div class="btns" style="margin-top:0"><a class="btn g" target="_blank" rel="noopener">Open WhatsApp</a><button class="btn line" type="button" data-p>Save as PDF</button>${EMAIL ? '<button class="btn line" type="button" data-m>Email me a copy</button>' : ''}</div>`);
    box.querySelector('a').href = wa; box.querySelector('[data-p]').onclick = () => printQuote(d);
    if (EMAIL) box.querySelector('[data-m]').onclick = () => sendQuote(d);
    window.open(wa, '_blank', 'noopener');
  }
  function sendQuote(d) {
    const fields = [['Quote number', no], ['name', d.name], ['Company', d.company], ['Address', d.address], ['email', d.email], ['Phone', d.phone], ...q.dates, ...q.rows.map(r => [r[0], r[1] + ' = ' + r[2]]), ['Total', q.total], ['Notes', q.notes.join(' ')],
      ['_subject', 'Copy of quote ' + no + ', ' + d.name + ', ' + q.total], ['_template', 'table'], ['_honey', d.website],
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
    sendJob();
  });
})();
