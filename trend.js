// Trendy ar biyer design. Kono company r logo ba nokol code use kora hoy nai.
const F = (id, label, sample, o = {}) => ({ id, label, sample, ...o });
const SERIF = '"Noto Serif Bengali","Tiro Bangla",Georgia,"Nirmala UI","Bangla Sangam MN",serif';
const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const day = (s, g) => { const [y, m, d] = (s || '2027-02-14').split('-').map(Number); return { y, m: m - 1, d, text: `${g.n(d)} ${g.tr(MONTHS[m - 1])} ${g.n(y)}` }; };
const DATE = (label = 'তারিখ') => F('date', label, '2027-02-14', { date: true });
const fade = (g, y, h, from, to) => { const q = g.x.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, from); q.addColorStop(1, to); g.x.fillStyle = q; g.x.fillRect(0, y, g.W, h); };
const tri = (g, x, y, r, dir, color) => { const c = g.x; c.fillStyle = color; c.beginPath(); c.moveTo(x + r * dir, y); c.lineTo(x - r * 0.7 * dir, y - r); c.lineTo(x - r * 0.7 * dir, y + r); c.fill(); };
export function heart(g, x, y, r, color, outline) {
  const c = g.x; c.beginPath(); c.moveTo(x, y + r); c.bezierCurveTo(x - r * 2, y - r * 0.3, x - r * 0.9, y - r * 1.5, x, y - r * 0.4); c.bezierCurveTo(x + r * 0.9, y - r * 1.5, x + r * 2, y - r * 0.3, x, y + r); c.closePath();
  if (outline) { c.strokeStyle = color; c.lineWidth = outline; c.stroke(); } else { c.fillStyle = color; c.fill(); }
}
function flower(g, x, y, r, color, mid, n = 6) { const c = g.x; c.fillStyle = color; for (let i = 0; i < n; i++) { const a = (i * 2 * Math.PI) / n; c.beginPath(); c.ellipse(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.55, r * 0.34, a, 0, 7); c.fill(); } g.circle(x, y, r * 0.24, mid); }
function leaf(g, x, y, r, a, color) { const c = g.x; c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = color; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(r * 0.5, -r * 0.35, r, 0); c.quadraticCurveTo(r * 0.5, r * 0.35, 0, 0); c.fill(); c.restore(); }
// Kona y ful er toka
function corner(g, x, y, sx, sy, s = 1) {
  const c = g.x; c.save(); c.translate(x, y); c.scale(sx * s, sy * s);
  for (const [a, b, r, t] of [[30, 6, 24, 0.1], [44, 14, 20, 0.5], [6, 30, 24, 1.45], [14, 44, 20, 1.05], [22, 22, 26, 0.8], [58, 5, 16, -0.1], [5, 58, 16, 1.7]]) leaf(g, a, b, r, t, g.t.a);
  flower(g, 17, 17, 16, g.t.c, '#fff', 8); flower(g, 41, 11, 10, '#fff', g.t.c); flower(g, 11, 41, 10, '#fff', g.t.c); flower(g, 60, 9, 6, g.t.c, '#fff'); flower(g, 9, 60, 6, g.t.c, '#fff');
  c.restore();
}

export const TREND = [
  { id: 'music', cat: 'trend', name: 'মিউজিক প্লেয়ার ছবি', photos: 1, fields: [F('name', 'গানের নাম বা কথা', 'আমাদের গান'), F('sub', 'কার জন্য', 'রাকিব ও সুমাইয়া'), F('time', 'বিশেষ সময় বা তারিখ', '১৪:০২')], draw(g) {
    g.rect(0, 0, 210, 297, g.t.a); g.photo(0, 18, 18, 174, 174, { r: 5 });
    g.text(g.f.name, 18, 211, 13, { bold: true, color: '#fff', align: 'left', max: 145 }); g.text(g.f.sub, 18, 226, 8, { color: '#ffffffb8', align: 'left', max: 145 }); heart(g, 184, 215, 7, g.t.c);
    g.rect(18, 240, 174, 1.8, '#ffffff55', 1); g.rect(18, 240, 104, 1.8, '#fff', 1); g.circle(122, 240.9, 3, '#fff');
    g.text(g.n('0:00'), 18, 249, 5, { color: '#ffffffb8', align: 'left' }); g.text(g.f.time, 192, 249, 5, { color: '#ffffffb8', align: 'right' });
    g.circle(105, 267, 14, '#fff'); g.rect(99.5, 260.5, 3.6, 13, g.t.a, 0.8); g.rect(106.9, 260.5, 3.6, 13, g.t.a, 0.8);
    tri(g, 65, 267, 7, -1, '#fff'); g.rect(57, 260, 1.8, 14, '#fff'); tri(g, 145, 267, 7, 1, '#fff'); g.rect(151.2, 260, 1.8, 14, '#fff');
  } },
  { id: 'loveday', cat: 'trend', name: 'বিশেষ দিনের ক্যালেন্ডার', photos: 1, fields: [F('name', 'নাম বা কথা', 'রাকিব ও সুমাইয়া'), DATE('বিশেষ তারিখ')], draw(g) {
    const t = day(g.f.date, g); g.rect(0, 0, 210, 297, g.t.b); g.photo(0, 14, 14, 182, 134);
    g.text(g.f.name, 105, 165, 14, { bold: true, color: g.t.a, font: SERIF, max: 180 }); g.text(`${g.tr(MONTHS[t.m])} ${g.n(t.y)}`, 105, 183, 8.5, { color: '#55616a' });
    const w = 24; ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'].forEach((s, i) => g.text(g.tr(s), 21 + w * (i + 0.5), 197, 5.2, { bold: true, color: g.t.a }));
    g.dates(t.m, (n, c, r) => { const x = 21 + w * (c + 0.5), y = 210 + r * 14.5, on = n === t.d; if (on) heart(g, x, y, 7.6, '#d3264a'); g.text(g.n(n), x, y - (on ? 0.8 : 0), 7.5, { bold: on, color: on ? '#fff' : '#1d2429' }); }, t.y);
  } },
  { id: 'post', cat: 'trend', name: 'সোশ্যাল পোস্ট ফ্রেম', photos: 1, fields: [F('name', 'নাম', 'সুমাইয়া'), F('place', 'জায়গা', 'কক্সবাজার'), F('sub', 'ছবির কথা', 'জীবনের সেরা দিন', { area: true })], draw(g) {
    g.circle(26, 24, 11, g.t.c); g.circle(26, 24, 9.8, '#fff'); g.photo(0, 17.2, 15.2, 17.6, 17.6, { r: 8.8 });
    g.text(g.f.name, 42, 20, 7.5, { bold: true, align: 'left', max: 130 }); g.text(g.f.place, 42, 30, 5.5, { align: 'left', color: '#66727a', max: 130 }); for (const i of [0, 1, 2]) g.circle(184 + i * 5, 24, 1.3, '#1d2429');
    g.photo(0, 0, 42, 210, 190); heart(g, 21, 247, 7, '#d3264a');
    const c = g.x; c.strokeStyle = '#1d2429'; c.lineWidth = 1.3; c.beginPath(); c.arc(43, 246, 7, 0.9, 6.7); c.lineTo(49.5, 253.5); c.closePath(); c.stroke();
    c.beginPath(); c.moveTo(60, 240); c.lineTo(75, 240); c.lineTo(66, 254); c.lineTo(64.5, 246); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(185, 239); c.lineTo(196, 239); c.lineTo(196, 254); c.lineTo(190.5, 249); c.lineTo(185, 254); c.closePath(); c.stroke();
    g.text(g.f.name, 14, 265, 6.5, { bold: true, align: 'left', max: 180 }); g.para(g.f.sub, 14, 270, 182, 20, 6.5, { align: 'left' });
  } },
  { id: 'movie', cat: 'trend', name: 'সিনেমার পোস্টার', photos: 1, fields: [F('name', 'সিনেমার নাম', 'আমাদের গল্প'), F('sub', 'অভিনয়ে', 'রাকিব ও সুমাইয়া'), F('line', 'উপরের কথা', 'একটি সত্যি ভালোবাসার কাহিনি'), F('when', 'কবে', 'শুভমুক্তি ১৪ ফেব্রুয়ারি')], draw(g) {
    g.photo(0, 0, 0, 210, 297); fade(g, 0, 70, '#000000b0', '#00000000'); fade(g, 130, 167, '#00000000', '#000000f2');
    g.text(g.f.line, 105, 20, 7.5, { color: '#fff', max: 186 }); g.text(g.f.name, 105, 222, 31, { bold: true, color: g.t.c, font: SERIF, max: 186 });
    g.text(g.f.sub, 105, 249, 9.5, { color: '#fff', max: 186 }); g.rect(75, 261, 60, 0.5, '#ffffff88'); g.text(g.f.when, 105, 274, 8, { bold: true, color: '#fff', max: 186 });
  } },
  { id: 'magazine', cat: 'trend', name: 'ম্যাগাজিনের কভার', photos: 1, fields: [F('name', 'ম্যাগাজিনের নাম', 'তারকা'), F('who', 'কার ছবি', 'আয়ান রহমান'), F('l1', 'প্রথম খবর', 'বছরের সেরা মুখ'), F('l2', 'দ্বিতীয় খবর', 'সফলতার গোপন কথা')], draw(g) {
    g.photo(0, 0, 0, 210, 297); fade(g, 0, 85, '#000000a0', '#00000000'); fade(g, 170, 127, '#00000000', '#000000d8');
    g.text(g.f.name, 105, 38, 50, { bold: true, color: '#fff', max: 188 }); g.text(g.f.who, 12, 226, 19, { bold: true, color: '#fff', align: 'left', max: 186 });
    g.rect(12, 241, 24, 1.4, g.t.c); g.text(g.f.l1, 12, 254, 10, { color: '#fff', align: 'left', max: 186 }); g.text(g.f.l2, 12, 272, 10, { color: '#fff', align: 'left', max: 186 });
  } },
  { id: 'news', cat: 'trend', name: 'খবরের কাগজ', photos: 1, fields: [F('paper', 'কাগজের নাম', 'দৈনিক ভালোবাসা'), F('name', 'শিরোনাম', 'অবশেষে এক হলেন রাকিব ও সুমাইয়া'), DATE(), F('sub', 'খবর', 'দীর্ঘ অপেক্ষার পর দুই পরিবারের সম্মতিতে শুভ কাজ সম্পন্ন হলো। আত্মীয়-স্বজন ও বন্ধুরা সবাই মিলে দিনটি উদযাপন করেন।', { area: true, max: 500 })], draw(g) {
    g.rect(0, 0, 210, 297, '#f6f1e4'); g.text(g.f.paper, 105, 29, 27, { bold: true, font: SERIF, max: 186 }); g.rect(10, 48, 190, 0.9, '#1d2429'); g.text(day(g.f.date, g).text, 12, 54, 5, { align: 'left' }); g.text(g.tr('বিশেষ সংখ্যা'), 198, 54, 5, { align: 'right' }); g.rect(10, 59, 190, 0.4, '#1d2429');
    g.para(g.f.name, 10, 63, 190, 40, 16, { bold: true, font: SERIF }); g.photo(0, 10, 106, 190, 116, { tone: 'bw' }); g.cols(g.f.sub, 10, 228, 190, 60, 7, 2, 8, { font: SERIF });
  } },
  { id: 'wanted', cat: 'trend', name: 'মজার "খোঁজা হচ্ছে" পোস্টার', photos: 1, fields: [F('name', 'কাকে', 'আয়ান রহমান'), F('sub', 'অপরাধ', 'সবার মন চুরি করার জন্য'), F('prize', 'পুরস্কার', 'এক প্লেট বিরিয়ানি')], draw(g) {
    g.rect(0, 0, 210, 297, '#e2c896'); g.rect(8, 8, 194, 281, '#efdcb2'); g.line(12, 12, 186, 273, '#59391b', 1.2); const o = { color: '#472a12', font: SERIF, max: 172 };
    g.text(g.tr('খোঁজা হচ্ছে'), 105, 42, 32, { ...o, bold: true }); g.rect(24, 64, 162, 0.8, '#59391b'); g.photo(0, 37, 72, 136, 128, { tone: 'old' }); g.line(37, 72, 136, 128, '#59391b', 1.2);
    g.text(g.f.name, 105, 217, 17, { ...o, bold: true }); g.text(g.f.sub, 105, 236, 9, o); g.text(`${g.tr('পুরস্কার')}: ${g.f.prize}`, 105, 263, 13, { ...o, bold: true });
  } },
  { id: 'quote', cat: 'trend', name: 'ছবির উপর কথা', photos: 1, fields: [F('sub', 'কথা বা কবিতা', 'স্বপ্ন দেখো,\nকারণ স্বপ্নই পথ দেখায়', { area: true }), F('name', 'নিচে নাম (না দিলেও চলে)', '', { optional: true })], draw(g) {
    g.photo(0, 0, 0, 210, 297); g.rect(0, 0, 210, 297, '#0000006b'); g.line(14, 14, 182, 269, '#ffffffb0', 0.7); g.para(g.f.sub, 26, 60, 158, 170, 19, { bold: true, color: '#fff', font: SERIF }); g.text(g.f.name, 105, 262, 8, { color: '#fff', max: 150 });
  } },
  { id: 'baby', cat: 'trend', name: 'নবজাতকের পোস্টার', photos: 1, fields: [F('name', 'শিশুর নাম', 'আয়ান রহমান'), DATE('জন্ম তারিখ'), F('time', 'সময়', 'সকাল ৮:৩০'), F('kg', 'ওজন', '৩.২ কেজি'), F('sub', 'বাবা-মা', 'রাকিব ও সুমাইয়া')], draw(g) {
    g.rect(0, 0, 210, 297, g.t.b); for (const [x, y, r] of [[24, 26, 5], [186, 30, 6], [18, 118, 4], [192, 124, 5], [40, 8, 3], [168, 10, 3]]) g.star(x, y, r, g.t.c); g.moon(22, 62, 8, g.t.c, g.t.b);
    g.circle(105, 82, 68, '#fff'); g.photo(0, 41, 18, 128, 128, { r: 64 }); g.text(g.f.name, 105, 171, 19, { bold: true, color: g.t.a, font: SERIF, max: 180 });
    [['জন্ম', day(g.f.date, g).text], ['সময়', g.f.time], ['ওজন', g.f.kg]].forEach(([a, b], i) => { const x = 14 + i * 62; g.rect(x, 191, 58, 42, '#fff', 4); g.text(g.tr(a), x + 29, 203, 5.5, { color: '#66727a' }); g.text(b, x + 29, 218, 8, { bold: true, color: g.t.a, max: 52 }); });
    g.text(g.tr('বাবা-মা'), 105, 250, 5.5, { color: '#66727a' }); g.text(g.f.sub, 105, 264, 9.5, { max: 180 });
  } },
  { id: 'ticket', cat: 'trend', sheet: true, name: 'ভ্রমণ টিকিট গিফট (৩টা)', fields: [F('name', 'যাত্রীর নাম', 'রাকিব ও সুমাইয়া'), F('from', 'কোথা থেকে', 'গাজীপুর'), F('to', 'কোথায়', 'কক্সবাজার'), DATE()], draw(g) {
    g.grid(1, 3, 190, 84, 7, (x, y) => {
      g.rect(x, y, 190, 84, g.t.b, 5); g.rect(x, y, 190, 18, g.t.a, 5); g.rect(x, y + 10, 190, 8, g.t.a); g.text(g.tr('ভ্রমণ টিকিট'), x + 9, y + 9.5, 8, { bold: true, color: '#fff', align: 'left' });
      g.text(g.f.from, x + 34, y + 37, 11, { bold: true, color: g.t.a, max: 52 }); g.text(g.f.to, x + 106, y + 37, 11, { bold: true, color: g.t.a, max: 52 }); g.rect(x + 62, y + 36.6, 12, 0.7, g.t.c); tri(g, x + 76, y + 37, 3, 1, g.t.c);
      const o = { align: 'left', color: '#66727a' }; g.text(g.tr('যাত্রী'), x + 9, y + 56, 4.5, o); g.text(g.f.name, x + 9, y + 67, 7, { align: 'left', bold: true, max: 70 }); g.text(g.tr('তারিখ'), x + 86, y + 56, 4.5, o); g.text(day(g.f.date, g).text, x + 86, y + 67, 6.5, { align: 'left', bold: true, max: 50 });
      g.line(x + 141, y + 20, 0.01, 62, '#8b979e', 0.5, 0, [2, 2]); g.text(g.f.name, x + 166, y + 33, 6, { bold: true, max: 42 }); heart(g, x + 166, y + 52, 8, g.t.c); g.text(g.f.to, x + 166, y + 71, 6, { max: 42 });
    });
  } },

  { id: 'wed-flower', cat: 'wed', name: 'ফুলের বিয়ের পোস্টার', fields: [F('name', 'বর', 'রাকিব হাসান'), F('name2', 'কনে', 'সুমাইয়া আক্তার'), DATE('বিয়ের তারিখ'), F('addr', 'জায়গা', 'কমিউনিটি সেন্টার, গাজীপুর')], draw(g) {
    g.rect(0, 0, 210, 297, g.t.b); g.rect(12, 12, 186, 273, '#fff'); g.line(16, 16, 178, 265, g.t.c, 0.7); corner(g, 6, 6, 1, 1, 1.05); corner(g, 204, 6, -1, 1, 1.05); corner(g, 6, 291, 1, -1, 1.05); corner(g, 204, 291, -1, -1, 1.05);
    g.text(g.tr('শুভ বিবাহ'), 105, 88, 15, { color: g.t.c, bold: true, font: SERIF }); g.text(g.f.name, 105, 122, 21, { bold: true, color: g.t.a, font: SERIF, max: 160 }); heart(g, 105, 143, 5, '#c4304b'); g.text(g.f.name2, 105, 165, 21, { bold: true, color: g.t.a, font: SERIF, max: 160 });
    g.rect(75, 186, 60, 0.6, g.t.c); g.text(day(g.f.date, g).text, 105, 200, 10, { bold: true, max: 150 }); g.text(g.f.addr, 105, 216, 7.5, { max: 130, color: '#55616a' });
  } },
  { id: 'wed-photo', cat: 'wed', name: 'ছবিসহ বিয়ের পোস্টার', photos: 1, fields: [F('name', 'বর ও কনে', 'রাকিব ও সুমাইয়া'), F('sub', 'কথা', 'আমাদের নতুন জীবনের জন্য দোয়া করবেন'), DATE('বিয়ের তারিখ')], draw(g) {
    g.rect(0, 0, 210, 297, g.t.a); g.rect(34, 20, 142, 190, g.t.c, 71); g.photo(0, 37, 23, 136, 184, { r: 68 }); flower(g, 44, 196, 17, '#fff', g.t.c, 8); flower(g, 64, 206, 11, g.t.b, g.t.c); flower(g, 166, 196, 17, '#fff', g.t.c, 8); flower(g, 146, 206, 11, g.t.b, g.t.c);
    g.text(g.f.name, 105, 232, 19, { bold: true, color: '#fff', font: SERIF, max: 186 }); g.text(day(g.f.date, g).text, 105, 251, 9.5, { color: g.t.c, bold: true }); g.para(g.f.sub, 20, 260, 170, 24, 7.5, { color: '#fff' });
  } },
  { id: 'wed-holud', cat: 'wed', name: 'গায়ে হলুদের পোস্টার', fields: [F('name', 'কার গায়ে হলুদ', 'সুমাইয়া আক্তার'), DATE(), F('time', 'সময়', 'সন্ধ্যা ৭টা'), F('addr', 'জায়গা', 'নিজ বাসভবন, গাজীপুর')], draw(g) {
    g.rect(0, 0, 210, 297, '#fbd04a'); g.rect(0, 0, 210, 297, '#ffffff22'); // gada fuler mala
    for (let i = 0; i < 14; i++) { const x = 8 + i * 15, n = 4 + Math.round(3.4 * Math.abs(i - 6.5) / 1.7); for (let j = 0; j < n; j++) { const r = j === n - 1 ? 7 : 5.6; flower(g, x, 5 + j * 9.6, r, (i + j) % 2 ? '#e8590c' : '#f08c00', '#fff3bf', 10); } }
    g.circle(105, 172, 72, '#fff8e1'); g.circle(105, 172, 68, '#c2255c'); g.circle(105, 172, 66.5, '#fff8e1');
    for (let i = 0; i < 36; i++) { const a = (i * Math.PI) / 18; g.circle(105 + Math.cos(a) * 75, 172 + Math.sin(a) * 75, 2.2, '#c2255c'); }
    g.text(g.tr('শুভ গায়ে হলুদ'), 105, 148, 15, { bold: true, color: '#c2255c', font: SERIF, max: 112 }); g.text(g.f.name, 105, 177, 16, { bold: true, color: '#7a3b00', font: SERIF, max: 120 }); g.rect(85, 193, 40, 0.8, '#e8590c'); g.text(day(g.f.date, g).text, 105, 206, 8, { max: 96, color: '#7a3b00' });
    g.text(g.f.time, 105, 266, 11, { bold: true, color: '#7a3b00', max: 180 }); g.text(g.f.addr, 105, 282, 7.5, { color: '#7a3b00', max: 180 });
  } },
];
