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
