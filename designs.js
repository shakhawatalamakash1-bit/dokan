// Design collection. Shob maap mm e. Notun design jog korte DESIGNS (ba trend.js) e ekta line barao.
import { TREND } from './trend.js';
import { SIZES, tile, clampCm } from './sizes.js';
import { GALLERY, thumbUrl, searchPhotos } from './photos.js';
const SANS = '"Noto Sans Bengali","Nirmala UI","Bangla Sangam MN","Segoe UI",system-ui,sans-serif';
const SERIF = '"Noto Serif Bengali","Tiro Bangla",Georgia,"Nirmala UI","Bangla Sangam MN",serif';
export const THEMES = [
  { name: 'নীল', a: '#0b4f78', b: '#e3eff6', c: '#f2b632' },
  { name: 'লাল', a: '#a3242f', b: '#fbeceb', c: '#e8a93a' },
  { name: 'সবুজ', a: '#17603f', b: '#e6f2ea', c: '#d99a2b' },
  { name: 'বেগুনি', a: '#5b2f78', b: '#f1e9f6', c: '#e58fa8' },
  { name: 'কালো', a: '#22272b', b: '#f1f1ef', c: '#c79a4b' },
  { name: 'গোলাপি', a: '#a83262', b: '#fdeef3', c: '#e6a23c' },
  { name: 'টিল', a: '#0b7565', b: '#e4f3f0', c: '#f0a93b' },
];
const RED = '#c4232c';
const bn = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const DAYS = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];
const DAY1 = ['র', 'সো', 'ম', 'বু', 'বৃ', 'শু', 'শ'];
const now = new Date();
export const YEAR = now.getFullYear() + (now.getMonth() >= 9 ? 1 : 0); // October theke porer bochor

// Aka-r helper
export const paperOf = (d) => { const [s, l] = d.size || [210, 297]; return d.land ? [l, s] : [s, l]; };
class G {
  constructor(canvas, d, k, { theme, text, photos, focus, dims }) {
    [this.W, this.H] = dims || paperOf(d);
    canvas.width = Math.round(this.W * k); canvas.height = Math.round(this.H * k);
    Object.assign(this, { k, t: theme, f: text, photos, focus });
    this.x = canvas.getContext('2d');
    this.x.scale(k, k); this.x.imageSmoothingQuality = 'high';
    this.rect(0, 0, this.W, this.H, '#fff');
  }
  rect(x, y, w, h, fill, r = 0) { this.shape(x, y, w, h, r); this.x.fillStyle = fill; this.x.fill(); }
  line(x, y, w, h, color, lw = 0.3, r = 0, dash = []) { this.shape(x, y, w, h, r); this.x.setLineDash(dash); this.x.strokeStyle = color; this.x.lineWidth = lw; this.x.stroke(); this.x.setLineDash([]); }
  shape(x, y, w, h, r) {
    const c = this.x; r = Math.min(r, w / 2, h / 2); c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  // y = lekhar majhkhan. Jayga na hole lekha nije choto hoy
  text(s, x, y, size, { max = 999, color = '#1d2429', bold = false, align = 'center', font = SANS } = {}) {
    if (!s) return;
    const c = this.x, k = this.k; c.save(); c.scale(1 / k, 1 / k);
    c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color;
    const set = (z) => { c.font = `${bold ? 700 : 400} ${z * k}px ${font}`; };
    set(size); const w = c.measureText(s).width; if (w > max * k) set((size * max * k) / w);
    c.fillText(s, x * k, y * k); c.restore();
  }
  // Onek line er lekha; box e na dhorle choto hoy
  para(s, x, y, w, h, size, o = {}) {
    const c = this.x, k = this.k; let lines;
    for (; ; size *= 0.92) {
      c.font = `${o.bold ? 700 : 400} ${size * k}px ${o.font || SANS}`; lines = [];
      for (const p of String(s || '').split('\n')) {
        let l = '';
        for (const word of p.split(' ')) { const n = l ? `${l} ${word}` : word; if (l && c.measureText(n).width > w * k) { lines.push(l); l = word; } else l = n; }
        lines.push(l);
      }
      if (lines.length * size * 1.5 <= h || size < 1.5) break;
    }
    const y0 = y + (h - lines.length * size * 1.5) / 2 + size * 0.75, ax = o.align === 'left' ? x : x + w / 2;
    lines.forEach((l, i) => this.text(l, ax, y0 + i * size * 1.5, size, { ...o, max: w }));
  }
  // Khoborer kagojer moto koyek kolam
  cols(s, x, y, w, h, size, n, gap, o = {}) {
    const c = this.x, k = this.k, cw = (w - gap * (n - 1)) / n; let lines, per;
    for (; ; size *= 0.94) {
      c.font = `400 ${size * k}px ${o.font || SANS}`; lines = []; let l = '';
      for (const word of String(s || '').split(/\s+/)) { const t = l ? `${l} ${word}` : word; if (l && c.measureText(t).width > cw * k) { lines.push(l); l = word; } else l = t; }
      lines.push(l); per = Math.ceil(lines.length / n); if (per * size * 1.5 <= h || size < 2) break;
    }
    lines.forEach((l, i) => this.text(l, x + Math.floor(i / per) * (cw + gap), y + ((i % per) + 0.5) * size * 1.5, size, { ...o, align: 'left', max: cw }));
  }
  photo(i, x, y, w, h, { r = 0, tone } = {}) {
    const c = this.x; c.save(); this.shape(x, y, w, h, r); c.clip();
    const p = this.photos.length && this.photos[i % this.photos.length];
    if (p) {
      const s = Math.max(w / p.width, h / p.height), sw = w / s, sh = h / s;
      c.drawImage(tone ? toned(p, tone) : p, (p.width - sw) / 2, (p.height - sh) * this.focus, sw, sh, x, y, w, h);
    } else { // namuna: akash ar pahar
      const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#c9dbe4'); g.addColorStop(1, '#eef3f3'); c.fillStyle = g; c.fillRect(x, y, w, h);
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x + w * 0.72, y + h * 0.28, Math.min(w, h) * 0.1, 0, 7); c.fill();
      for (const [col, a, b, z] of [['#9db7c0', -0.1, 0.35, 0.45], ['#7f9da6', 0.25, 0.7, 0.55]]) { c.fillStyle = col; c.beginPath(); c.moveTo(x + w * a, y + h); c.lineTo(x + w * b, y + h * z); c.lineTo(x + w * (b + 0.5), y + h); c.fill(); }
    }
    c.restore();
  }
  month(m, x, y, w, h, { head = this.t.a, box } = {}) {
    if (box) this.rect(x, y, w, h, box, 2);
    const p = box ? 2 : 0, cw = (w - 2 * p) / 7, th = h * 0.16, rh = (h - th - p) / 7, s = Math.min(rh * 0.68, cw * 0.62);
    if (box) { this.rect(x, y, w, th, head, 2); this.text(MONTHS[m], x + w / 2, y + th / 2, th * 0.58, { color: '#fff', bold: true }); }
    else this.text(MONTHS[m], x + p + cw * 0.2, y + th / 2, th * 0.68, { color: head, bold: true, align: 'left' });
    DAY1.forEach((d, i) => this.text(d, x + p + cw * (i + 0.5), y + th + rh * 0.55, s * 0.85, { color: i > 4 ? RED : '#66727a' }));
    this.dates(m, (n, col, row) => this.text(bn(n), x + p + cw * (col + 0.5), y + th + rh * (row + 1.5), s, { color: col > 4 ? RED : '#1d2429' }));
  }
  dates(m, fn, y = YEAR) { const f = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate(); for (let d = 1; d <= n; d++) fn(d, (f + d - 1) % 7, Math.floor((f + d - 1) / 7)); }
  // Ek pata y onek gulo: kather (cut) dag shoho
  grid(cols, rows, w, h, gap, fn, cut = true) {
    const x0 = (this.W - cols * w - (cols - 1) * gap) / 2, y0 = (this.H - rows * h - (rows - 1) * gap) / 2;
    for (let i = 0; i < cols * rows; i++) { const x = x0 + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * (h + gap); this.x.save(); fn(x, y, i); this.x.restore(); if (cut) this.line(x, y, w, h, '#b9c0c4', 0.12); }
  }
  star(x, y, r, color, n = 5, inner = 0.45) { const c = this.x; c.fillStyle = color; c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = (Math.PI * i) / n - Math.PI / 2, q = i % 2 ? r * inner : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); }
  circle(x, y, r, color) { this.x.fillStyle = color; this.x.beginPath(); this.x.arc(x, y, r, 0, 7); this.x.fill(); }
  moon(x, y, r, color, back) { this.circle(x, y, r, color); this.circle(x + r * 0.42, y - r * 0.16, r * 0.82, back); }
}
const toneCache = new WeakMap();
function toned(p, tone) { // Safari te canvas filter nai, tai pixel dhore
  const all = toneCache.get(p) || {}; toneCache.set(p, all);
  if (all[tone]) return all[tone];
  const c = document.createElement('canvas'), s = Math.min(1, 1300 / Math.max(p.width, p.height)); c.width = p.width * s; c.height = p.height * s;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(p, 0, 0, c.width, c.height);
  const im = x.getImageData(0, 0, c.width, c.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = [d[i], d[i + 1], d[i + 2]], l = 0.3 * r + 0.59 * g + 0.11 * b;
    if (tone === 'bw') d[i] = d[i + 1] = d[i + 2] = (l - 128) * 1.12 + 132;
    else if (tone === 'old') { d[i] = l * 0.95 + 38; d[i + 1] = l * 0.84 + 24; d[i + 2] = l * 0.66 + 14; }
    else { d[i] = l + (r - l) * 1.35 + 6; d[i + 1] = l + (g - l) * 1.35 + 4; d[i + 2] = l + (b - l) * 1.35; }
  }
  x.putImageData(im, 0, 0);
  return (all[tone] = c);
}

const F = (id, label, sample, o = {}) => ({ id, label, sample, ...o });
export const CATS = [['trend', 'ট্রেন্ডি'], ['wed', 'বিয়ে'], ['photo', 'ছবি'], ['cal', `ক্যালেন্ডার ${bn(YEAR)}`], ['card', 'কার্ড'], ['label', 'স্টিকার ও লেবেল'], ['more', 'আরও']];

export const DESIGNS = [
  ...TREND,
  { id: 'cal-photo', cat: 'cal', name: 'ছবির ক্যালেন্ডার', photos: 1, fields: [F('name', 'নিচের লেখা', 'আমাদের পরিবার')], draw(g) {
    g.photo(0, 0, 0, 210, 128); g.rect(0, 128, 210, 20, g.t.a);
    g.text(g.f.name, 10, 138, 8, { color: '#fff', align: 'left', max: 135 }); g.text(bn(YEAR), 200, 138, 14, { color: g.t.c, bold: true, align: 'right' });
    for (let m = 0; m < 12; m++) g.month(m, 10 + (m % 4) * 48.5, 153 + Math.floor(m / 4) * 46, 44, 43);
  } },
  { id: 'cal-side', cat: 'cal', name: 'আড়াআড়ি ক্যালেন্ডার', land: true, photos: 1, fields: [F('name', 'ছবির নিচের লেখা', 'প্রিয় মুখ')], draw(g) {
    g.rect(0, 0, 297, 210, g.t.b); g.rect(0, 0, 96, 210, g.t.a); g.photo(0, 9, 9, 78, 118);
    g.text(bn(YEAR), 48, 151, 27, { color: g.t.c, bold: true }); g.para(g.f.name, 9, 168, 78, 32, 8, { color: '#fff' });
    for (let m = 0; m < 12; m++) g.month(m, 103 + (m % 3) * 63, 8 + Math.floor(m / 3) * 49.5, 59, 45.5, { box: '#fff' });
  } },
  { id: 'cal-round', cat: 'cal', name: 'গোল ছবির ক্যালেন্ডার', photos: 1, fields: [F('name', 'বড় লেখা', 'শুভ নববর্ষ'), F('sub', 'ছোট লেখা', 'সবার জন্য শুভকামনা')], draw(g) {
    g.rect(0, 0, 210, 297, g.t.b); g.rect(0, 0, 210, 62, g.t.a); g.circle(56, 62, 46, '#fff'); g.photo(0, 13, 19, 86, 86, { r: 43 });
    g.text(g.f.name, 112, 27, 11, { color: '#fff', bold: true, align: 'left', max: 88 }); g.text(g.f.sub, 112, 44, 6, { color: '#fff', align: 'left', max: 88 });
    g.text(bn(YEAR), 112, 86, 28, { color: g.t.a, bold: true, align: 'left' });
    for (let m = 0; m < 12; m++) g.month(m, 10 + (m % 3) * 65, 116 + Math.floor(m / 3) * 44, 60, 41, { box: '#fff' });
  } },
  { id: 'cal-shop', cat: 'cal', name: 'দোকানের ক্যালেন্ডার', fields: [F('name', 'দোকানের নাম', 'রহমান স্টোর'), F('sub', 'কী পাওয়া যায়', 'চাল, ডাল, তেল ও মুদি মালামাল'), F('tel', 'ফোন ও ঠিকানা', '০১৭০০-০০০০০০, গাজীপুর')], draw(g) {
    g.rect(0, 0, 210, 66, g.t.a); g.text(g.f.name, 105, 25, 20, { color: '#fff', bold: true, max: 186 }); g.text(g.f.sub, 105, 47, 7.5, { color: g.t.c, max: 186 });
    g.text(bn(YEAR), 105, 79, 17, { color: g.t.a, bold: true });
    for (let m = 0; m < 12; m++) g.month(m, 10 + (m % 3) * 65, 91 + Math.floor(m / 3) * 45.5, 60, 42.5, { box: g.t.b });
    g.rect(0, 275, 210, 22, g.t.a); g.text(g.f.tel, 105, 283.5, 7, { color: '#fff', max: 186 });
  } },
  { id: 'cal-month', cat: 'cal', name: 'এক মাসের প্ল্যানার', land: true, fields: [F('month', 'মাস', String((now.getMonth() + 1) % 12), { options: MONTHS })], draw(g) {
    const m = +g.f.month || 0; g.rect(0, 0, 297, 32, g.t.a);
    g.text(MONTHS[m], 10, 16.5, 16, { color: '#fff', bold: true, align: 'left' }); g.text(bn(YEAR), 287, 16.5, 16, { color: g.t.c, bold: true, align: 'right' });
    const w = 277 / 7; DAYS.forEach((d, i) => g.text(d, 10 + w * (i + 0.5), 39, 5.5, { bold: true, color: i > 4 ? RED : g.t.a }));
    const rows = Math.ceil((new Date(YEAR, m, 1).getDay() + new Date(YEAR, m + 1, 0).getDate()) / 7), h = 157 / rows;
    g.dates(m, (n, c, r) => { g.rect(10 + c * w, 45 + r * h, w - 1.5, h - 1.5, c > 4 ? '#fdf0ef' : g.t.b, 1.5); g.text(bn(n), 13 + c * w, 50.5 + r * h, 7, { align: 'left', bold: true, color: c > 4 ? RED : g.t.a }); });
  } },

  { id: 'any', cat: 'photo', free: true, start: '4x6', name: 'শুধু ছবি, যেকোনো মাপে', photos: 1, fields: [F('edge', 'কিনারা', '0', { options: ['ছবি পুরো কাগজে', 'সাদা কিনারা'] }), F('name', 'নিচে লেখা (না দিলেও চলে)', '', { optional: true })], draw(g) {
    const e = g.f.edge === '1' ? Math.min(g.W, g.H) * 0.05 : 0, cap = g.f.name ? g.H * 0.12 : 0; g.photo(0, e, e, g.W - 2 * e, g.H - 2 * e - (cap && e ? cap - e : cap));
    g.text(g.f.name, g.W / 2, g.H - cap / 2, cap * 0.5, { font: SERIF, max: g.W * 0.9 });
  } },
  { id: 'p46-name', cat: 'photo', size: [102, 152], start: '4x6', name: 'ছবি, নিচে নামসহ', photos: 1, fields: [F('name', 'নিচের লেখা', 'সুন্দর মুহূর্ত')], draw(g) {
    g.photo(0, 6, 6, 89.6, 118); g.text(g.f.name, 50.8, 137, 8.5, { font: SERIF, bold: true, color: g.t.a, max: 86 });
  } },
  { id: 'p46-frame', cat: 'photo', size: [102, 152], start: '4x6', name: 'রঙিন ফ্রেমে ছবি', photos: 1, fields: [F('name', 'নাম', 'আয়ান'), F('sub', 'তারিখ বা কথা', 'প্রথম জন্মদিন')], draw(g) {
    g.rect(0, 0, 101.6, 152.4, g.t.a); g.line(4.5, 4.5, 92.6, 143.4, g.t.c, 0.5, 2); g.photo(0, 9, 9, 83.6, 108, { r: 3 });
    g.text(g.f.name, 50.8, 127, 8.5, { color: '#fff', bold: true, font: SERIF, max: 80 }); g.text(g.f.sub, 50.8, 138.5, 5, { color: g.t.c, max: 80 });
  } },
  { id: 'p46-two', cat: 'photo', size: [102, 152], start: '4x6', land: true, name: 'এক পাতায় দুই ছবি', photos: 2, fields: [], draw(g) {
    g.photo(0, 5, 5, 69.7, 91.6); g.photo(1, 77.7, 5, 69.7, 91.6);
  } },
  { id: 'polaroid', sheet: true, cat: 'photo', name: 'পোলারয়েড ছবি (৯টা)', photos: 9, fields: [F('name', 'ছবির নিচে লেখা', 'সুন্দর স্মৃতি')], draw(g) {
    g.grid(3, 3, 62, 88, 3, (x, y, i) => { g.photo(i, x + 4, y + 4, 54, 62); g.text(g.f.name, x + 31, y + 77, 6, { max: 54, font: SERIF, color: g.t.a }); });
  } },
  { id: 'versions', cat: 'photo', name: 'এক ছবি, চার রকম', photos: 1, fields: [], draw(g) {
    ['', 'bw', 'old', 'bright'].forEach((tone, i) => g.photo(0, 8 + (i % 2) * 98.5, 8 + Math.floor(i / 2) * 142, 95.5, 139, { tone }));
  } },
  { id: 'collage', cat: 'photo', name: 'ছবির কোলাজ', photos: 6, fields: [F('name', 'শিরোনাম', 'আমাদের গল্প')], draw(g) {
    g.rect(0, 0, 210, 297, g.t.b);
    [[8, 8, 126, 118], [138, 8, 64, 57], [138, 69, 64, 57], [8, 171, 64, 118], [76, 171, 126, 57], [76, 232, 126, 57]].forEach((b, i) => g.photo(i, ...b));
    g.text(g.f.name, 105, 148.5, 17, { color: g.t.a, bold: true, font: SERIF, max: 190 });
  } },
  { id: 'frame', cat: 'photo', name: 'ফ্রেম করা ছবি', photos: 1, fields: [F('name', 'নাম', 'আয়ান'), F('sub', 'তারিখ বা কথা', 'প্রথম জন্মদিন')], draw(g) {
    g.rect(0, 0, 210, 297, g.t.a); g.rect(8, 8, 194, 281, '#fff'); g.line(12, 12, 186, 273, g.t.c, 0.8); g.photo(0, 22, 22, 166, 206);
    g.text(g.f.name, 105, 247, 17, { bold: true, color: g.t.a, font: SERIF, max: 160 }); g.text(g.f.sub, 105, 267, 8, { max: 160, color: '#55616a' });
  } },
  { id: 'strip', sheet: true, cat: 'photo', name: 'ফটো স্ট্রিপ (৪টা)', photos: 4, fields: [F('name', 'নিচের লেখা', 'বন্ধুরা')], draw(g) {
    g.grid(4, 1, 48, 200, 1, (x, y) => { g.rect(x, y, 48, 200, g.t.a); for (let i = 0; i < 4; i++) g.photo(i, x + 4, y + 4 + i * 43.5, 40, 40.5); g.text(g.f.name, x + 24, y + 189, 7, { color: '#fff', max: 40 }); });
  } },

  { id: 'visit-1', sheet: true, cat: 'card', name: 'ভিজিটিং কার্ড (১০টা)', fields: [F('name', 'নাম', 'মোঃ আব্দুর রহমান'), F('sub', 'পদবি বা ব্যবসা', 'স্বত্বাধিকারী, রহমান স্টোর'), F('tel', 'ফোন', '০১৭০০-০০০০০০'), F('addr', 'ঠিকানা', 'সদর রোড, গাজীপুর')], draw(g) {
    g.grid(2, 5, 90, 54, 0, (x, y) => {
      g.rect(x, y, 90, 54, '#fff'); g.rect(x, y, 5, 54, g.t.a); g.rect(x + 5, y, 1.2, 54, g.t.c);
      g.text(g.f.name, x + 12, y + 14, 6.4, { bold: true, align: 'left', color: g.t.a, max: 72 }); g.text(g.f.sub, x + 12, y + 23, 3.9, { align: 'left', max: 72, color: '#55616a' });
      g.rect(x + 12, y + 30, 14, 0.6, g.t.c); g.text(g.f.tel, x + 12, y + 37.5, 4.3, { align: 'left', bold: true, max: 72 }); g.text(g.f.addr, x + 12, y + 45, 3.7, { align: 'left', max: 72 });
    });
  } },
  { id: 'visit-2', sheet: true, cat: 'card', name: 'ছবিসহ ভিজিটিং কার্ড (১০টা)', photos: 1, fields: [F('name', 'নাম', 'ফারহানা ইসলাম'), F('sub', 'পেশা', 'শিক্ষক'), F('tel', 'ফোন', '০১৭০০-০০০০০০'), F('addr', 'ঠিকানা', 'গাজীপুর')], draw(g) {
    g.grid(2, 5, 90, 54, 0, (x, y) => {
      g.rect(x, y, 90, 54, g.t.a); g.circle(x + 20, y + 27, 15.2, g.t.c); g.photo(0, x + 5.8, y + 12.8, 28.4, 28.4, { r: 14.2 });
      const o = { align: 'left', color: '#fff', max: 45 }; g.text(g.f.name, x + 40, y + 16, 6, { ...o, bold: true }); g.text(g.f.sub, x + 40, y + 24, 3.9, { ...o, color: g.t.c });
      g.text(g.f.tel, x + 40, y + 35, 4.3, o); g.text(g.f.addr, x + 40, y + 42, 3.7, o);
    });
  } },
  { id: 'birthday', cat: 'card', name: 'জন্মদিনের কার্ড', photos: 1, fields: [F('name', 'কার জন্মদিন', 'আয়ান'), F('sub', 'কথা', 'অনেক অনেক ভালোবাসা ও শুভকামনা')], draw(g) {
    g.rect(0, 0, 210, 297, g.t.b); for (let i = 0; i < 46; i++) { const x = (i * 67) % 210, y = (i * 41) % 92; [g.t.a, g.t.c, '#fff'].forEach((c, j) => i % 3 === j && (i % 2 ? g.circle(x, y, 2, c) : g.star(x, y, 3, c))); }
    g.circle(105, 134, 66, g.t.c); g.photo(0, 43, 72, 124, 124, { r: 62 });
    g.text('শুভ জন্মদিন', 105, 222, 23, { bold: true, color: g.t.a, max: 180 }); g.text(g.f.name, 105, 248, 17, { bold: true, color: RED, max: 180 }); g.para(g.f.sub, 20, 261, 170, 24, 7.5);
  } },
  { id: 'invite', sheet: true, cat: 'wed', name: 'দাওয়াত কার্ড (২টা)', land: true, fields: [F('name', 'কীসের দাওয়াত', 'শুভ বিবাহ'), F('who', 'কাদের', 'রাকিব ও সুমাইয়া'), F('sub', 'কথা', 'আপনি সপরিবারে আমন্ত্রিত', { area: true }), F('when', 'তারিখ ও সময়', 'শুক্রবার, দুপুর ১টা'), F('addr', 'জায়গা', 'কমিউনিটি সেন্টার, গাজীপুর')], draw(g) {
    g.grid(2, 1, 148.5, 210, 0, (x, y) => {
      g.rect(x, y, 148.5, 210, g.t.b); g.rect(x + 9, y + 9, 130.5, 192, '#fff', 3); g.line(x + 12, y + 12, 124.5, 186, g.t.c, 0.7, 2); g.line(x + 14, y + 14, 120.5, 182, g.t.a, 0.25, 1);
      const c = x + 74.25; g.star(c, y + 33, 7, g.t.c, 8, 0.6); g.text(g.f.name, c, y + 57, 14, { bold: true, color: g.t.a, font: SERIF, max: 108 });
      g.text(g.f.who, c, y + 86, 11, { color: RED, bold: true, font: SERIF, max: 108 }); g.para(g.f.sub, x + 22, y + 101, 104, 36, 6.5);
      g.rect(c - 14, y + 143, 28, 0.6, g.t.c); g.text(g.f.when, c, y + 156, 7, { bold: true, max: 108 }); g.text(g.f.addr, c, y + 169, 6, { max: 108 });
    });
  } },
  { id: 'eid', sheet: true, cat: 'card', name: 'ঈদ কার্ড (৪টা)', fields: [F('sub', 'কথা', 'আপনার ও পরিবারের জন্য শুভেচ্ছা'), F('name', 'কার পক্ষ থেকে', 'রহমান পরিবার')], draw(g) {
    g.grid(2, 2, 105, 148.5, 0, (x, y) => {
      g.rect(x, y, 105, 148.5, g.t.a); g.line(x + 7, y + 7, 91, 134.5, g.t.c, 0.5, 4); g.moon(x + 49, y + 42, 17, g.t.c, g.t.a); g.star(x + 64, y + 38, 6, g.t.c);
      for (const [a, b] of [[20, 24], [84, 22], [24, 62], [86, 60]]) g.star(x + a, y + b, 2, '#fff');
      g.text('ঈদ মোবারক', x + 52.5, y + 82, 13, { color: '#fff', bold: true, max: 82 }); g.para(g.f.sub, x + 14, y + 93, 77, 24, 5.5, { color: '#fff' }); g.text(g.f.name, x + 52.5, y + 126, 6, { color: g.t.c, max: 80 });
    });
  } },

  { id: 'book', sheet: true, cat: 'label', name: 'বইখাতার লেবেল (১০টা)', fields: [F('name', 'নাম', 'আয়ান রহমান'), F('cls', 'শ্রেণি', 'তৃতীয়'), F('roll', 'রোল', '১২'), F('sub', 'স্কুল', 'গাজীপুর সরকারি প্রাথমিক বিদ্যালয়')], draw(g) {
    g.grid(2, 5, 94, 54, 2, (x, y) => {
      g.rect(x, y, 94, 54, g.t.b); g.rect(x + 3, y + 3, 88, 48, '#fff', 3); g.rect(x + 3, y + 3, 88, 11, g.t.a, 3); g.text(g.f.sub, x + 47, y + 8.7, 4.6, { color: '#fff', bold: true, max: 80 });
      const o = { align: 'left', max: 60 }, l = { align: 'left', color: '#66727a' };
      g.text('নাম', x + 8, y + 21, 4, l); g.text(g.f.name, x + 24, y + 21, 5.4, { ...o, bold: true }); g.text('শ্রেণি', x + 8, y + 31, 4, l); g.text(g.f.cls, x + 24, y + 31, 4.8, { ...o, max: 24 });
      g.text('রোল', x + 52, y + 31, 4, l); g.text(g.f.roll, x + 66, y + 31, 4.8, { ...o, max: 20 }); g.text('বিষয়', x + 8, y + 42, 4, l); g.rect(x + 24, y + 44.5, 60, 0.3, '#8b979e');
    });
  } },
  { id: 'thanks', sheet: true, cat: 'label', name: 'ধন্যবাদ স্টিকার (১২টা)', fields: [F('name', 'পেজ বা দোকানের নাম', 'আমার শপ'), F('sub', 'ছোট লেখা', 'আবার আসবেন')], draw(g) {
    g.grid(3, 4, 60, 60, 4, (x, y) => {
      g.circle(x + 30, y + 30, 30, g.t.a); g.circle(x + 30, y + 30, 27, g.t.b); g.star(x + 30, y + 13, 4, g.t.c);
      g.text('ধন্যবাদ', x + 30, y + 26, 10, { bold: true, color: g.t.a, max: 44 }); g.text(g.f.name, x + 30, y + 38, 5.5, { bold: true, max: 44 }); g.text(g.f.sub, x + 30, y + 46, 3.8, { max: 34 });
    }, false);
  } },
  { id: 'photo-sticker', sheet: true, cat: 'label', name: 'গোল ছবির স্টিকার (১২টা)', photos: 12, fields: [F('name', 'নাম (না দিলেও চলে)', '', { optional: true })], draw(g) {
    g.grid(3, 4, 60, 60, 4, (x, y, i) => { g.circle(x + 30, y + 30, 30, g.t.c); g.photo(i, x + 2, y + 2, 56, 56, { r: 28 }); if (g.f.name) { g.rect(x + 9, y + 43, 42, 10, g.t.a, 5); g.text(g.f.name, x + 30, y + 48.2, 5.4, { color: '#fff', bold: true, max: 36 }); } }, false);
  } },
  { id: 'price', sheet: true, cat: 'label', name: 'প্যাকেটের লেবেল (১৮টা)', fields: [F('name', 'পণ্যের নাম', 'খাঁটি সুন্দরবনের মধু'), F('sub', 'ওজন ও দাম', '৫০০ গ্রাম, ৬০০ টাকা'), F('tel', 'দোকান ও ফোন', 'রহমান স্টোর, ০১৭০০-০০০০০০')], draw(g) {
    g.grid(3, 6, 63, 44, 1.5, (x, y) => { g.rect(x, y, 63, 44, '#fff'); g.rect(x, y, 63, 21, g.t.a); g.para(g.f.name, x + 4, y + 2, 55, 17, 6, { bold: true, color: '#fff' }); g.text(g.f.sub, x + 31.5, y + 29, 5, { bold: true, max: 56 }); g.text(g.f.tel, x + 31.5, y + 37.5, 3.6, { max: 56, color: '#55616a' }); });
  } },

  { id: 'bookmark', sheet: true, cat: 'more', name: 'ছবির বুকমার্ক (৪টা)', photos: 4, fields: [F('name', 'লেখা', 'পড়তে থাকো')], draw(g) {
    g.grid(4, 1, 47, 160, 2, (x, y, i) => { g.rect(x, y, 47, 160, g.t.b); g.photo(i, x, y, 47, 112); g.rect(x, y + 112, 47, 1.5, g.t.c); g.para(g.f.name, x + 4, y + 117, 39, 36, 8, { bold: true, color: g.t.a, font: SERIF }); });
  } },
  { id: 'cert', cat: 'more', name: 'সনদ / সার্টিফিকেট', land: true, fields: [F('org', 'প্রতিষ্ঠানের নাম', 'আলোর পাঠশালা'), F('name', 'যাকে দেওয়া হবে', 'আয়ান রহমান'), F('sub', 'কেন দেওয়া হলো', 'চিত্রাঙ্কন প্রতিযোগিতায় প্রথম স্থান অর্জনের জন্য', { area: true }), F('sign', 'কে সই করবেন', 'প্রধান শিক্ষক')], draw(g) {
    g.rect(0, 0, 297, 210, g.t.a); g.rect(9, 9, 279, 192, '#fff'); g.line(13, 13, 271, 184, g.t.c, 1.1); g.line(16, 16, 265, 178, g.t.a, 0.3);
    g.text(g.f.org, 148.5, 36, 10, { bold: true, max: 230 }); g.text('সনদপত্র', 148.5, 63, 24, { bold: true, color: g.t.a, font: SERIF });
    g.text('এই সনদ দেওয়া হলো', 148.5, 85, 6.5, { color: '#55616a' }); g.text(g.f.name, 148.5, 104, 17, { bold: true, color: RED, font: SERIF, max: 220 }); g.rect(78, 114, 141, 0.4, '#8b979e'); g.para(g.f.sub, 43, 119, 211, 30, 7.5);
    g.star(148.5, 172, 13, g.t.c, 14, 0.82); g.star(148.5, 172, 6.5, '#fff');
    for (const [x, s] of [[65, 'তারিখ'], [232, g.f.sign]]) { g.rect(x - 28, 175, 56, 0.4, '#44505a'); g.text(s, x, 182, 5.5, { max: 60 }); }
  } },
  { id: 'routine', cat: 'more', name: 'ক্লাস রুটিন', land: true, fields: [F('name', 'নাম', 'আয়ানের রুটিন')], draw(g) {
    g.rect(0, 0, 297, 210, g.t.b); g.text(g.f.name, 148.5, 21, 15, { bold: true, color: g.t.a, max: 270 });
    const w = 38, h = 24, d = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতি', 'শনিবার'];
    g.rect(10, 37, 39, 13, g.t.a, 2); g.text('দিন', 29.5, 43.5, 6, { color: '#fff', bold: true });
    for (let i = 0; i < 6; i++) { const x = 50.5 + i * 39.7; g.rect(x, 37, w, 13, g.t.a, 2); g.text(['১ম', '২য়', '৩য়', '৪র্থ', '৫ম', '৬ষ্ঠ'][i], x + w / 2, 43.5, 6, { color: '#fff', bold: true }); for (let r = 0; r < 6; r++) g.rect(x, 52 + r * 25.2, w, h, '#fff', 2); }
    d.forEach((s, r) => { g.rect(10, 52 + r * 25.2, 39, h, g.t.c, 2); g.text(s, 29.5, 52 + r * 25.2 + h / 2, 6.5, { bold: true, max: 35 }); });
  } },
  { id: 'notice', cat: 'more', name: 'দোকানের নোটিশ', fields: [F('name', 'বড় লেখা', 'বিশেষ ছাড়'), F('sub', 'বিস্তারিত', 'এই সপ্তাহে সব পণ্যে ১০% ছাড়', { area: true }), F('tel', 'দোকান ও ফোন', 'রহমান স্টোর, ০১৭০০-০০০০০০')], draw(g) {
    g.rect(0, 0, 210, 297, g.t.a); g.rect(10, 10, 190, 277, '#fff', 5); g.rect(10, 38, 190, 72, g.t.c); g.text(g.f.name, 105, 74, 34, { bold: true, color: '#1d2429', max: 174 });
    g.para(g.f.sub, 24, 122, 162, 112, 19, { bold: true }); g.rect(24, 245, 162, 0.6, g.t.a); g.text(g.f.tel, 105, 263, 9, { max: 166, color: g.t.a, bold: true });
  } },
];

export function render(canvas, d, k, opt) { const g = new G(canvas, d, k, opt); g.x.lineJoin = 'round'; d.draw(g); }
// Baccha maape kete purno kagoj banay. t = tile(); sheet design er t nai, sorasori A4
export function compose(d, t, k, opt) {
  const out = document.createElement('canvas');
  if (!t) { render(out, d, k, opt); return out; }
  const { w, h } = t.cells[0], [dw, dh] = opt.dims || paperOf(d), s = Math.min(w / dw, h / dh), one = document.createElement('canvas');
  render(one, d, s * k, opt); out.width = Math.round(t.pw * k); out.height = Math.round(t.ph * k);
  const x = out.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, out.width, out.height); x.strokeStyle = '#b9c0c4'; x.lineWidth = 0.12 * k;
  for (const c of t.cells) { x.drawImage(one, (c.x + (w - dw * s) / 2) * k, (c.y + (h - dh * s) / 2) * k); if (t.cells.length > 1) x.strokeRect(c.x * k, c.y * k, w * k, h * k); }
  one.width = one.height = 0; return out;
}
export const sampleText = (d) => Object.fromEntries(d.fields.map((f) => [f.id, f.sample]));

/* ---------- Pata ---------- */
const el = (tag, p = {}, ...kids) => { const e = Object.assign(document.createElement(tag), p); e.append(...kids); return e; };
const toCanvas = (b, max) => { const s = Math.min(1, max / Math.max(b.width, b.height)), c = el('canvas'); c.width = Math.round(b.width * s); c.height = Math.round(b.height * s); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, c.width, c.height); b.close(); return c; };
const themeOf = (d) => THEMES[d.th ?? DESIGNS.indexOf(d) % THEMES.length];

export function setupDesigns({ root, gallery, onAdd, onMode }) {
  const $ = (s) => root.querySelector(s);
  let cat = CATS[0][0], cur = null, theme = THEMES[0], photos = [], text = {}, raf = 0, job = 0, size = SIZES[0];
  const cats = CATS.map(([id, name]) => { const b = el('button', { type: 'button', textContent: name, id: `cat-${id}` }); b.onclick = () => { cat = id; list(); }; return b; });
  $('.cats').append(...cats);
  async function list() {
    for (const b of cats) b.setAttribute('aria-pressed', b.id === `cat-${cat}`);
    const mine = ++job, cards = DESIGNS.filter((d) => d.cat === cat).map((d) => { const c = el('canvas'), b = el('button', { type: 'button', className: 'design' }, el('span', { className: 'pic' }, c), el('b', { textContent: d.name })); [c.width, c.height] = paperOf(d); b.onclick = () => open(d); return [d, c, b]; });
    $('.grid').replaceChildren(...cards.map((x) => x[2]));
    for (const [d, c] of cards) { await new Promise((r) => setTimeout(r)); if (mine !== job) return; render(c, d, 340 / paperOf(d)[0], { theme: themeOf(d), text: sampleText(d), photos: [], focus: 0.35 }); }
  }
  /* Maap: free = chobi oi maape kata hoy; onno design puro ta rekhe choto-boro hoy */
  const isLand = () => (cur.free ? !!photos[0] && photos[0].width > photos[0].height : !!cur.land);
  function cell() {
    if (size.id === 'custom') return [clampCm($('.cw').value, 210), clampCm($('.ch').value, 297)];
    return isLand() ? [size.h, size.w] : [size.w, size.h];
  }
  const opt = () => ({ theme, text, photos, focus: +$('.focus').value / 100, dims: cur.free ? cell() : undefined });
  function draw() {
    cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      if (!cur) return; const o = opt(), [w] = o.dims || paperOf(cur); render($('.preview'), cur, Math.min(24, 760 / w), o);
      const t = cur.sheet ? null : tile(...cell(), size.sheet);
      $('.sizeMsg').textContent = !t ? 'A4 কাগজে, কেটে নেওয়ার দাগসহ' : !t.n ? 'এই মাপ A4 কাগজে ধরে না' : t.n === 1 ? 'এক কাগজে ১টা' : `এক কাগজে একই রকম ${bn(t.n)}টা`;
    });
  }
  const say = (m) => { $('.derr').textContent = m || ''; $('.derr').hidden = !m; };
  function drawSizes() {
    const show = SIZES.filter((s) => cur.free || !s.small);
    $('.sizes').replaceChildren(...show.map((s) => { const b = el('button', { type: 'button', textContent: s.name }); b.dataset.size = s.id; b.setAttribute('aria-pressed', s === size); b.onclick = () => { size = s; drawSizes(); draw(); }; return b; }));
    $('.customSize').hidden = size.id !== 'custom';
  }
  function open(d) {
    cur = d; theme = themeOf(d); text = sampleText(d); say(''); size = SIZES.find((s) => s.id === (d.start || 'A4'));
    $('.browse').hidden = true; $('.edit').hidden = false; $('.edit h2').textContent = d.name;
    $('.photoPick').hidden = $('.fromFree').hidden = !d.photos; $('.themes').hidden = !!d.free; $('.sizeBox').hidden = !!d.sheet;
    $('.photoPick strong').textContent = d.photos > 1 ? `নিজের ছবি (${bn(d.photos)}টা পর্যন্ত)` : 'নিজের ছবি বাছুন';
    $('.dfiles').multiple = d.photos > 1; count(); drawSizes();
    const marks = () => { for (const b of $('.themes').children) b.setAttribute('aria-pressed', b.t === theme); };
    $('.themes').replaceChildren(...THEMES.map((t) => { const b = el('button', { type: 'button', title: t.name, t }); b.style.background = t.a; b.setAttribute('aria-label', t.name); b.onclick = () => { theme = t; marks(); draw(); }; return b; })); marks();
    // Namuna lekha shudhu dekhate; customer na likhle order e jay na
    $('.fields').replaceChildren(...d.fields.map((f) => {
      const i = f.options ? el('select', {}, ...f.options.map((o, n) => el('option', { value: n, textContent: o }))) : el(f.area ? 'textarea' : 'input', { placeholder: f.sample && !f.date ? `যেমন: ${f.sample.replace(/\n/g, ' ')}` : '', maxLength: f.max || (f.area ? 160 : 60) });
      if (f.options) i.value = f.sample; else if (!f.area) i.type = f.date ? 'date' : 'text';
      if (f.area && f.max) i.rows = 5;
      i.dataset.f = f.id; i.oninput = () => { text[f.id] = i.value.trim() || f.sample; say(''); draw(); };
      return el('label', { textContent: f.label }, i);
    }));
    draw(); scrollTo(0, 0);
  }
  function count() { $('.focusRow').hidden = !cur.photos || !photos.length; $('.photoPick span').textContent = photos.length ? `${bn(Math.min(photos.length, cur.photos || 1))}টা ছবি নেওয়া হয়েছে` : 'ফোনের গ্যালারি থেকে নিন'; }
  $('.dfiles').onchange = async (e) => {
    const fs = [...e.target.files].slice(0, cur.photos || 1), out = []; e.target.value = ''; say('');
    for (const f of fs) try { out.push(toCanvas(await createImageBitmap(f), fs.length > 1 ? 1300 : 2400)); } catch { say(`"${f.name}" খোলা গেল না। JPG বা PNG দিন।`); }
    if (out.length) photos = out;
    count(); draw();
  };
  $('.focus').oninput = $('.cw').oninput = $('.ch').oninput = draw;
  const close = () => { cur = null; $('.edit').hidden = true; $('.browse').hidden = false; if (!$('.grid').children.length) list(); scrollTo(0, 0); };
  $('.dback').onclick = close;
  $('.dadd').onclick = async () => {
    if (cur.photos && !photos.length) return say('আগে ছবি বাছুন।');
    const empty = cur.fields.find((f) => !f.options && !f.optional && !$(`[data-f="${f.id}"]`).value.trim());
    if (empty) { say(`"${empty.label}" লিখুন।`); return $(`[data-f="${empty.id}"]`).focus(); }
    const t = cur.sheet ? null : tile(...cell(), size.sheet); if (t && !t.n) return say('এই মাপ A4 কাগজে ধরে না। ছোট মাপ দিন।');
    const b = $('.dadd'); let c; b.disabled = true; b.textContent = 'তৈরি হচ্ছে…';
    try {
      await new Promise((r) => setTimeout(r, 30)); c = compose(cur, t, t && size.sheet !== 'A4' ? 13 : 10, opt());
      const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.92)); if (!blob) throw 0;
      const [w, h] = t ? cell() : [], label = cur.sheet ? '' : size.id === 'custom' ? ` ${w / 10}x${h / 10}cm` : size.id === size.sheet ? '' : ` ${size.id}`;
      const name = `Design${!t || size.sheet === 'A4' ? '' : size.sheet}-${cur.name.replace(/[\/\\"]/g, '')}${label}.jpg`;
      close(); onAdd(new File([blob], name, { type: 'image/jpeg' }));
    } catch { say('ডিজাইন তৈরি হলো না। আবার চেষ্টা করুন।'); } finally { if (c) c.width = c.height = 0; b.disabled = false; b.textContent = 'অর্ডারে যোগ করুন'; }
  };

  /* ---------- Free chobi ---------- */
  const g$ = (s) => gallery.querySelector(s); let forEdit = false, gjob = 0;
  const gcats = GALLERY.map((g) => { const b = el('button', { type: 'button', textContent: g.name }); b.onclick = () => { g$('.gq').value = ''; showPhotos(g.photos, b); }; return b; });
  g$('.cats').append(...gcats);
  function showPhotos(items, btn) {
    ++gjob; for (const b of gcats) b.setAttribute('aria-pressed', b === btn); g$('.gmsg').hidden = true;
    g$('.photos').replaceChildren(...items.map((p) => { const b = el('button', { type: 'button' }, el('img', { src: thumbUrl(p, 330), alt: p.name, loading: 'lazy' })); b.setAttribute('aria-label', `এই ছবি নিন: ${p.name}`); b.onclick = () => take(p, b); return b; }));
  }
  const gsay = (m) => { g$('.gmsg').textContent = m; g$('.gmsg').hidden = false; };
  async function take(p, b) {
    if (g$('.busy')) return; b.classList.add('busy'); gsay('ছবি আসছে…');
    try {
      const many = forEdit && cur.photos > 1, r = await fetch(thumbUrl(p, many ? 1280 : p.w > 1920 ? 1920 : 1280)); if (!r.ok) throw 0;
      const c = toCanvas(await createImageBitmap(await r.blob()), 2400);
      photos = many ? [...photos, c].slice(-cur.photos) : [c]; const back = forEdit; onMode('designs', true);
      if (back) { count(); draw(); } else open(DESIGNS.find((d) => d.free));
    } catch { gsay('ছবি আনা গেল না। নেট দেখে আবার চেষ্টা করুন।'); } finally { b.classList.remove('busy'); }
  }
  g$('form').onsubmit = async (e) => {
    e.preventDefault(); const q = g$('.gq').value.trim(); if (!q) return;
    const mine = ++gjob; for (const b of gcats) b.setAttribute('aria-pressed', false); g$('.photos').replaceChildren(); gsay('খুঁজছি…');
    const r = await searchPhotos(q); if (mine !== gjob) return;
    if (r === null) return gsay('ছবির সাইট এখন ব্যস্ত। একটু পরে আবার খুঁজুন, বা উপরের বিষয় থেকে নিন।');
    if (!r.length) return gsay('কিছু পাওয়া যায়নি। ইংরেজিতে লিখে দেখুন, যেমন: flower');
    showPhotos(r);
  };
  $('.fromFree').onclick = () => onMode('free', true);
  return { start: (mode, keep) => {
    if (mode === 'free') { forEdit = !!keep && !!cur; if (!g$('.photos').children.length) showPhotos(GALLERY[0].photos, gcats[0]); } else if (!keep && !$('.grid').children.length) list();
  } };
}
