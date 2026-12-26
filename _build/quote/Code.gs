// Goldman quote rules. The website and the Gmail script both use this file, so prices always match.
function goldmanQuote(q, today) {
  const DAYS = { '4 weeks': [28, 4], '3 weeks': [21, 5], '2 weeks': [14, 6], '7 days': [7, 7], 'Under 7 days': [0, 0] };
  const MAIN = ['English', 'Malay', 'Mandarin', 'Tamil', 'Malay and English mixed', 'Mixed with Mandarin or Tamil'];
  const VALID_DAYS = 14, WPM = [100, 140];
  const add = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
  const day = d => { const x = new Date(d + 'T00:00:00Z'); return x.getUTCDate() + ' ' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][x.getUTCMonth()] + ' ' + x.getUTCFullYear(); };
  const rm = n => 'RM' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
  const recording = q.job !== 'Document translation', translate = q.job !== 'Transcription';
  const minutes = recording ? Math.ceil(Number(q.minutes)) : 0, words = translate ? Math.round(Number(q.words)) || 0 : 0;
  if (recording && !(minutes >= 1 && minutes <= 6000)) return { error: 'Enter the length of the recording in minutes.' };
  if (words < 0 || words > 1e6) return { error: 'Check the number of words.' };
  if (!recording && !words) return { error: 'Enter the number of words in the document.' };
  if (recording && !DAYS[q.turnaround]) return { error: 'Choose how soon you need it.' };
  const rows = [], notes = [], valid = add(today, VALID_DAYS);
  let total = 0, high = 0, open = false;
  const start = /^\d{4}-\d\d-\d\d$/.test(q.start || '') && q.start >= today && q.start <= valid ? q.start : today;
  const dates = [['Quote date', day(today)], ['Quote valid until', day(valid)], ['You send the file by', day(start)]];
  if (recording) {
    const [n, rate] = DAYS[q.turnaround], fixed = rate && q.from !== 'Another language';
    if (fixed) { total = high = minutes * rate; rows.push(['Transcription, ' + q.from, minutes + ' min x ' + rm(rate), rm(total)]); }
    else { open = true; rows.push(['Transcription, ' + q.from, minutes + ' min', 'Quoted separately']); }
    dates.push(['Transcript ready by', n ? day(add(start, n)) + ' (' + q.turnaround + ')' : 'To be confirmed (under 7 days)']);
    notes.push('Part minutes are rounded up to the next minute.');
  }
  if (translate) {
    if (q.from === q.to) return { error: 'Choose two different languages for the translation.' };
    const both = [q.from, q.to], label = 'Translation, ' + q.from + ' to ' + q.to;
    const rate = q.certified || !both.every(l => MAIN.includes(l)) ? 0 : both.some(l => /Mandarin|Tamil/.test(l)) ? 0.5 : 0.4;
    if (!rate) { open = true; rows.push([label + (q.certified ? ' (certified or sworn)' : ''), words ? num(words) + ' words' : 'By word count', 'Quoted separately']); }
    else if (words) { total += words * rate; high += words * rate; rows.push([label, num(words) + ' words x ' + rm(rate), rm(words * rate)]); }
    else {
      const [a, b] = WPM.map(w => minutes * w * rate); total += a; high += b;
      rows.push([label, 'About ' + num(minutes * WPM[0]) + ' to ' + num(minutes * WPM[1]) + ' words x ' + rm(rate), rm(a) + ' to ' + rm(b) + ' (estimate)']);
      notes.push('The translation price is an estimate from the length of the recording. You pay for the actual number of words, counted after the transcript is done.');
    }
    dates.push(['Translation ready by', 'Confirmed when you accept this quote']);
  }
  if (open) notes.push('We will email you the price for the items marked "Quoted separately".');
  notes.push('This is a quote, not an invoice. Work starts after you accept it in writing.');
  const sum = total ? (high > total ? rm(total) + ' to ' + rm(high) : rm(total)) : '';
  return { rows, dates, notes, open, total: open ? (sum ? sum + ' plus items quoted separately' : 'Quoted separately') : sum };
}

const OPTIONS = {"job": ["Transcription", "Transcription and translation", "Document translation"], "turnaround": ["4 weeks", "3 weeks", "2 weeks", "7 days", "Under 7 days"], "from": ["English", "Malay", "Mandarin", "Tamil", "Malay and English mixed", "Mixed with Mandarin or Tamil", "Hokkien", "Cantonese", "Teochew", "Another language"], "to": ["Malay", "English", "Mandarin", "Tamil", "Another language"]};

// Goldman quote emails. Runs in Goldman's own Google account (script.google.com).
// It checks the form, works out the price again, emails the client and sends Goldman an urgent copy.
const GOLDMAN = 'goldmanres@gmail.com', SITE = 'https://goldmanres-sys.github.io/goldmanrm/', DAILY_LIMIT = 40, PER_CLIENT = 3;

function doGet() { return reply({ ok: true, service: 'Goldman quotes' }); }
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function safe(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
// Names and addresses are repeated in the client's email, so links are not allowed in them.
function clean(s, max) { return String(s || '').replace(/[\u0000-\u0009\u000b-\u001f<>]/g, ' ').replace(/https?:|www\.|:\/\//gi, '').replace(/\.(?=\S)/g, '. ').trim().slice(0, max); }

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    if (q.website) return reply({ ok: true, no: '' }); // hidden box that only robots fill in
    const c = { name: clean(q.name, 80).replace(/\n/g, ' '), company: clean(q.company, 100).replace(/\n/g, ' '), address: clean(q.address, 250), email: String(q.email || '').trim(), phone: clean(q.phone, 30).replace(/\n/g, ' ') };
    if (!c.name || !c.address) return reply({ ok: false, error: 'Please fill in your name and address.' });
    if (c.email.length > 120 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[a-z]{2,}$/i.test(c.email)) return reply({ ok: false, error: 'Please check your email address.' });
    ['job', 'turnaround', 'from', 'to'].forEach(k => { if (!OPTIONS[k].includes(q[k])) throw new Error('Unknown ' + k); });
    const today = Utilities.formatDate(new Date(), 'Asia/Kuala_Lumpur', 'yyyy-MM-dd'), r = goldmanQuote(q, today);
    if (r.error) return reply({ ok: false, error: r.error });

    const lock = LockService.getScriptLock(); lock.waitLock(15000);
    let no;
    try {
      const store = PropertiesService.getScriptProperties(), sent = JSON.parse(store.getProperty('sent') || '{}'), day = sent.day === today ? sent : { day: today, n: 0, to: {} }, who = c.email.toLowerCase();
      if (day.n >= DAILY_LIMIT || (day.to[who] || 0) >= PER_CLIENT || MailApp.getRemainingDailyQuota() < 2) return reply({ ok: false, error: 'We cannot email more quotes to you today.' });
      day.n++; day.to[who] = (day.to[who] || 0) + 1; store.setProperty('sent', JSON.stringify(day));
      const n = Number(store.getProperty('number') || 0) + 1; store.setProperty('number', String(n));
      no = 'GQ-' + today.slice(0, 4) + '-' + ('000' + n).slice(-4);
    } finally { lock.releaseLock(); }

    const html = letter(no, c, r), pdf = Utilities.newBlob(html, 'text/html', no + '.html').getAs('application/pdf').setName('Goldman quote ' + no + '.pdf');
    MailApp.sendEmail({ to: c.email, subject: 'Your Goldman quote ' + no, body: plain(no, c, r), htmlBody: html, attachments: [pdf], name: 'Goldman Resources & Management', replyTo: GOLDMAN });
    const head = 'URGENT: new website quote\n\nClient: ' + c.name + '\nEmail: ' + c.email + '\nPhone: ' + (c.phone || 'not given') + '\n' + (r.open ? 'ACTION: some items need your price.\n' : '') + '\nReply to this email to write to the client. Copy of the quote:\n\n';
    MailApp.sendEmail({ to: GOLDMAN, subject: 'URGENT: quote ' + no + ', ' + c.name + ', ' + r.total, body: head + plain(no, c, r), htmlBody: '<div style="font:15px Arial,sans-serif;background:#F6C445;color:#17181A;padding:16px 20px;white-space:pre-line">' + safe(head) + '</div>' + html, attachments: [pdf], name: 'Goldman website', replyTo: c.email });
    return reply({ ok: true, no: no });
  } catch (err) { console.error(err); return reply({ ok: false, error: 'We could not email your quote just now.' }); }
}

function plain(no, c, r) {
  return ['Goldman Resources & Management', 'Quote ' + no, '', 'Prepared for: ' + c.name, c.company, c.address, c.email, c.phone, ''].filter((x, i) => x || i === 2 || i === 8)
    .concat(r.dates.map(d => d[0] + ': ' + d[1]), '', r.rows.map(x => x[0] + ' (' + x[1] + '): ' + x[2]), 'Total: ' + r.total, '', r.notes, '', 'To accept, reply to this email with the file and the words "I accept quote ' + no + '".', 'WhatsApp 016-474 1930 | ' + GOLDMAN, SITE).join('\n');
}

function letter(no, c, r) {
  const td = 'padding:10px 8px;border-bottom:1px solid #E7E2D3;vertical-align:top;';
  return '<div style="max-width:640px;margin:0 auto;font:15px/1.5 Arial,sans-serif;color:#17181A">'
    + '<div style="background:#0F5C3A;color:#fff;padding:22px 24px"><div style="font-size:20px;font-weight:bold;color:#F6C445">Goldman Resources &amp; Management</div><div style="font-size:13px">SSM 202503306841 (003793119-T)</div></div>'
    + '<div style="padding:24px"><h1 style="font-size:24px;margin:0 0 16px">Quote ' + no + '</h1>'
    + '<p style="margin:0 0 18px"><b>Prepared for</b><br>' + [c.name, c.company, c.address, c.email, c.phone].filter(String).map(x => safe(x).replace(/\n/g, '<br>')).join('<br>') + '</p>'
    + '<table style="border-collapse:collapse;width:100%;margin-bottom:20px">' + r.dates.map(d => '<tr><td style="' + td + 'color:#55564F">' + d[0] + '</td><td style="' + td + 'font-weight:bold">' + safe(d[1]) + '</td></tr>').join('') + '</table>'
    + '<table style="border-collapse:collapse;width:100%"><tr style="background:#FFF6E3"><td style="' + td + '"><b>Service</b></td><td style="' + td + '"><b>Quantity and rate</b></td><td style="' + td + 'text-align:right"><b>Amount</b></td></tr>'
    + r.rows.map(x => '<tr><td style="' + td + '">' + safe(x[0]) + '</td><td style="' + td + '">' + safe(x[1]) + '</td><td style="' + td + 'text-align:right">' + safe(x[2]) + '</td></tr>').join('')
    + '<tr><td colspan="2" style="padding:14px 8px;font-size:18px"><b>Total</b></td><td style="padding:14px 8px;font-size:18px;text-align:right"><b>' + safe(r.total) + '</b></td></tr></table>'
    + '<ul style="padding-left:18px;color:#55564F;font-size:13px">' + r.notes.map(n => '<li>' + safe(n) + '</li>').join('') + '</ul>'
    + '<p style="background:#FFF6E3;padding:14px 16px"><b>To accept:</b> reply to this email with your file and the words "I accept quote ' + no + '".</p>'
    + '<p style="font-size:13px;color:#55564F">WhatsApp 016-474 1930 | ' + GOLDMAN + '<br>No. 108 (2nd Floor), Lengkok Cempaka 1, Bandar Amanjaya, 08000 Sungai Petani, Kedah<br><a href="' + SITE + '" style="color:#0F5C3A">Goldman website</a><br><br>You received this because this address was entered in the quote form on our website. If that was not you, please ignore it.</p></div></div>';
}
