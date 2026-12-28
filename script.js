// Edit the practices here: name, suggested minutes, description, picture.
const practices = [
  ['Meditation', 10, 'Sit comfortably and rest your attention on one thing. When it wanders, come back.', '<circle cx="150" cy="88" r="46" fill="#ffd9a0"/><path d="M150 78a11 11 0 1 1 .1 0ZM150 82c18 0 24 16 25 38 18 4 32 9 32 18H93c0-9 14-14 32-18 1-22 7-38 25-38Z" fill="#12394a"/>', '#ff9c7d'],
  ['Breathing', 5, 'Let each breath out last a little longer than the breath in.', '<g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M50 65h120a20 20 0 1 0-20-20M50 92h170a22 22 0 1 1-22 22M50 119h80"/></g>', '#4f9fb0'],
  ['Walking', 30, 'Leave the headphones at home. Notice what you can hear.', '<path d="M0 105q80-45 160-15t140-10v80H0Z" fill="#2f7d5b"/><path d="M120 160q50-28 20-42t30-26q-8 14 22 26t8 42Z" fill="#ffe3b8"/>', '#a9dbe0'],
  ['Journaling', 15, 'Write one page by hand. Nobody else needs to read it.', '<path d="M75 40h75v90H75Z" fill="#fff"/><path d="M150 40h75v90h-75Z" fill="#e6eef0"/><path d="M90 62h45M90 78h45M90 94h30" stroke="#12394a" stroke-width="4"/><path d="m170 112 52-66 11 9-52 66-15 6Z" fill="#ff7a59"/>', '#12394a'],
  ['Stretching', 15, 'Move slowly through your neck, back and hips. Stop before it hurts.', '<path d="M40 132h220v8H40Z" fill="#12394a"/><path d="m86 126 66-66 58 66" fill="none" stroke="#12394a" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><circle cx="136" cy="112" r="11" fill="#12394a"/>', '#ffc56b'],
  ['Rest', 20, 'Lie down with your phone in another room. Sleep is allowed.', '<path d="M178 40a44 44 0 1 0 28 66 36 36 0 0 1-28-66Z" fill="#ffe3b8"/><g fill="#fff"><circle cx="70" cy="50" r="3"/><circle cx="235" cy="45" r="3"/><circle cx="90" cy="115" r="2.5"/><circle cx="250" cy="120" r="2.5"/></g>', '#0b2733'],
];
const $ = id => document.getElementById(id), pad = n => String(n).padStart(2, '0');

$('chips').innerHTML = practices.map((p, i) => `<label><input type="radio" name="p" value="${i}"${i ? '' : ' checked'}><span>${p[0]}</span></label>`).join('');
$('list').innerHTML = practices.map((p, i) => `<li><svg viewBox="0 0 300 160" aria-hidden="true"><rect width="300" height="160" fill="${p[4]}"/>${p[3]}</svg><h3>${p[0]}</h3><p>${p[2]}</p><button type="button" data-i="${i}">Plan ${p[1]} minutes</button></li>`).join('');
$('stars').innerHTML = Array.from({length: 60}, (_, i) => `<circle cx="${i * 397 % 1200}" cy="${i * 173 % 330}" r="${1 + i % 3 * .6}"/>`).join('');

// Sky colours by hour: top, bottom, far hills, near hills.
const skies = [[0,'#0b2036','#1f4a63','#1c4356','#163847'],[5,'#17395a','#7a8fa6','#3c6477','#1f4a5b'],[6.5,'#6fb0c4','#ffc9a3','#7fa5ad','#3b7180'],[9,'#7cc4dc','#dff3f1','#8dbcc0','#417f84'],[16,'#74bdd8','#e6f4ee','#8dbcc0','#417f84'],[18.5,'#4d8fae','#ffb48a','#7d8f9c','#35606f'],[20,'#1c4465','#c98276','#3f5e73','#214b5c'],[22,'#0b2036','#1f4a63','#1c4356','#163847'],[24,'#0b2036','#1f4a63','#1c4356','#163847']];
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');

function start() {
  const [y, m, d] = $('date').value.split('-').map(Number), t = +$('time').value;
  return new Date(y, m - 1, d, t / 60 | 0, t % 60);
}
const stamp = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
const chosen = () => practices[document.querySelector('[name=p]:checked').value];

function draw() {
  const h = $('time').value / 60, k = skies.findIndex(s => s[0] > h), a = skies[k - 1], b = skies[k], t = (h - a[0]) / (b[0] - a[0]);
  const c = [1, 2, 3, 4].map(i => mix(a[i], b[i], t));
  $('s1').setAttribute('stop-color', c[0]); $('s2').setAttribute('stop-color', c[1]); $('w1').setAttribute('stop-color', c[1]);
  $('far').setAttribute('fill', c[2]); $('mid').setAttribute('fill', c[3]);
  const day = h >= 6 && h < 19.5, f = day ? (h - 6) / 13.5 : ((h - 19.5 + 24) % 24) / 10.5;
  const x = 760 + f * 250, y = 368 - Math.sin(f * Math.PI) * 85;
  $('sun').setAttribute('transform', `translate(${x} ${y})`);
  $('disc').setAttribute('fill', day ? (y > 325 ? '#ff7a59' : '#ffe08a') : '#f4f1e4');
  $('stars').style.opacity = h < 5 || h > 21 ? .9 : h < 6.5 ? .3 : h > 19.5 ? .5 : 0;
  $('shine').innerHTML = [0, 1, 2, 3, 4].map(i => `<rect x="${x - 60 + i * 9}" y="${476 + i * 22}" width="${120 - i * 18}" height="5" rx="2.5" fill="#fff" opacity="${.6 - i * .1}"/>`).join('');
  document.querySelector('.title').style.color = h >= 6 && h < 18 ? '#0b2733' : '#fff';

  const label = new Date(2000, 0, 1, h | 0, h % 1 * 60).toLocaleTimeString([], {hour: 'numeric', minute: '2-digit'});
  $('clock').textContent = label; $('time').setAttribute('aria-valuetext', label);
  if (!$('date').value) { $('sum').textContent = 'Choose a day to finish your plan.'; $('gcal').removeAttribute('href'); return; }
  const s = start(), e = new Date(+s + $('len').value * 6e4), r = $('rep').value, p = chosen();
  const day2 = s.toLocaleDateString([], {weekday: 'long', day: 'numeric', month: 'long'});
  $('sum').textContent = `${p[0]}, ${$('len').selectedOptions[0].text}, ${day2} at ${label}${r ? ', then ' + $('rep').selectedOptions[0].text.toLowerCase() : ''}.`;
  $('gcal').href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({action: 'TEMPLATE', text: p[0], details: p[2], dates: stamp(s) + '/' + stamp(e), ...(r && {recur: 'RRULE:FREQ=' + r})});
}

$('form').addEventListener('submit', ev => {
  ev.preventDefault();
  const s = start(), e = new Date(+s + $('len').value * 6e4), r = $('rep').value, p = chosen();
  const esc = t => t.replace(/[\\,;]/g, '\\$&');
  const now = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Soulsched//EN', 'BEGIN:VEVENT', `UID:${Date.now()}@soulsched.com`, 'DTSTAMP:' + now, 'DTSTART:' + stamp(s), 'DTEND:' + stamp(e), ...(r ? ['RRULE:FREQ=' + r] : []), 'SUMMARY:' + p[0], 'DESCRIPTION:' + esc(p[2]).replace(/(.{55})/g, '$1\r\n '), 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], {type: 'text/calendar'})); a.download = 'soulsched.ics'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
});
$('form').addEventListener('input', ev => {
  if (ev.target.name === 'p') $('len').value = chosen()[1];
  draw();
});
$('list').addEventListener('click', ev => {
  const i = ev.target.dataset.i;
  if (!i) return;
  document.querySelectorAll('[name=p]')[i].checked = true; $('len').value = practices[i][1]; draw();
  $('plan').scrollIntoView();
});

const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
$('date').value = `${tomorrow.getFullYear()}-${pad(tomorrow.getMonth() + 1)}-${pad(tomorrow.getDate())}`;
$('len').value = 10; $('time').value = 420;
draw();
