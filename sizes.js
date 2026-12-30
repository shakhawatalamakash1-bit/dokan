// Print er maap (mm). Customer er pata ar dokan panel duitai eta use kore.
export const SHEETS = { A4: [210, 297], '4x6': [102, 152], '5x7': [127, 178] };
export const SIZES = [
  { id: 'A4', name: 'A4 বড়', w: 210, h: 297, sheet: 'A4' },
  { id: 'A5', name: 'A5 (A4-এর অর্ধেক)', w: 148.5, h: 210, sheet: 'A4' },
  { id: 'A6', name: 'পোস্টকার্ড (A6)', w: 105, h: 148.5, sheet: 'A4' },
  { id: '5x7', name: '৫×৭ ইঞ্চি', w: 127, h: 178, sheet: '5x7' },
  { id: '4x6', name: '৪×৬ ইঞ্চি', w: 102, h: 152, sheet: '4x6' },
  { id: '3R', name: '৩.৫×৫ ইঞ্চি', w: 89, h: 127, sheet: 'A4' },
  { id: '2R', name: 'পকেট ২.৫×৩.৫ ইঞ্চি', w: 64, h: 89, sheet: 'A4' },
  { id: 'pass', name: 'পাসপোর্ট ৪০×৫০ মিমি', w: 40, h: 50, sheet: 'A4', small: true },
  { id: 'stamp', name: 'স্ট্যাম্প ২০×২৫ মিমি', w: 20, h: 25, sheet: 'A4', small: true },
  { id: 'custom', name: 'নিজের মাপ (সেমি)', w: 100, h: 100, sheet: 'A4' },
];
// Kagoje koyta dhore, kagoj khara na shoya. Boro maap e margin chara, choto maap e printer er kinara bad diye.
export function tile(w, h, sheet = 'A4', copies = Infinity) {
  const [s, l] = SHEETS[sheet]; let best = null;
  for (const [pw, ph] of [[s, l], [l, s]]) for (const [m, g] of [[5, 3], [5, 0], ...(Math.max(w, h) >= 100 ? [[0, 0]] : [])]) {
    const cols = Math.floor((pw - 2 * m + g + 0.01) / (w + g)), rows = Math.floor((ph - 2 * m + g + 0.01) / (h + g)), n = Math.max(0, cols) * Math.max(0, rows);
    if (n > (best?.n || 0)) best = { pw, ph, cols, rows, g, n };
  }
  if (!best) return { pw: s, ph: l, n: 0, cells: [] };
  const { pw, ph, cols, rows, g, n } = best, x0 = (pw - cols * w - (cols - 1) * g) / 2, y0 = (ph - rows * h - (rows - 1) * g) / 2;
  return { pw, ph, n, cells: Array.from({ length: Math.min(n, copies) }, (_, i) => ({ x: x0 + (i % cols) * (w + g), y: y0 + Math.floor(i / cols) * (h + g), w, h })) };
}
export const clampCm = (v, max) => Math.min(max, Math.max(15, Math.round((parseFloat(v) || 10) * 10)));
