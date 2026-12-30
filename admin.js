import { sheetLayout, PAPERS } from './layout.js';
import { SIZES, SHEETS, tile, clampCm } from './sizes.js';
import { createClient } from './vendor/supabase.js';
import * as config from './config.js';
const { SUPABASE_URL, SUPABASE_KEY, SHOP_NAME, PASSPORT = false } = config;

const $ = (id) => document.getElementById(id);
const sb = SUPABASE_URL ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;
const store = sb?.storage.from('uploads');
// Customer er lekha shob shomoy text hishebe boshe, HTML hishebe na
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k in e ? (e[k] = v) : e.setAttribute(k, v);
  e.append(...kids.filter((k) => k != null));
  return e;
}
const netErr = (e) => new Error(e.code === 'P0001' || e.code === '42501' ? e.message : 'নেট সমস্যা, আবার চেষ্টা করুন');
async function rpc(name, args) {
  const { data, error } = await sb.rpc(name, args);
  if (error) throw netErr(error);
  return data;
}
let toastT;
function toast(msg, bad) {
  $('toast').textContent = msg; $('toast').className = bad ? 'bad' : ''; $('toast').hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => ($('toast').hidden = true), bad ? 7000 : 3500);
}
async function busy(btn, label, fn) {
  const old = btn.textContent;
  btn.disabled = true; btn.textContent = label;
  try { await fn(); } catch (e) { toast(e.message, true); } finally { btn.disabled = false; btn.textContent = old; }
}

/* ---------- Tab ---------- */
function tab(name) {
  for (const b of document.querySelectorAll('[data-tab]')) b.setAttribute('aria-current', b.dataset.tab === name);
  for (const t of ['orders', 'pass', 'qr']) $(`tab-${t}`).hidden = t !== name;
}
document.querySelector('[data-tab=pass]').hidden = !PASSPORT;
for (const b of document.querySelectorAll('[data-tab]')) b.onclick = () => tab(b.dataset.tab);

/* ---------- Login ---------- */
$('shop').textContent = SHOP_NAME;
function loginError(m) { $('loginErr').textContent = m || ''; $('loginErr').hidden = !m; }
let timer;
async function showApp(session) {
  $('login').hidden = !!session; $('app').hidden = !session;
  clearInterval(timer);
  if (!session) { orders = []; current = known = null; lastJson = ''; blobs.clear(); return; }
  await refresh();
  timer = setInterval(() => { if (!document.hidden) refresh(); }, 8000);
}
$('login').onsubmit = async (e) => {
  e.preventDefault(); loginError('');
  const btn = $('login').querySelector('button');
  await busy(btn, 'ঢুকছে…', async () => {
    const { data, error } = await sb.auth.signInWithPassword({ email: $('email').value.trim(), password: $('pw').value });
    if (error) return loginError(error.status === 400 ? 'ইমেইল বা পাসওয়ার্ড ভুল' : 'ঢোকা গেল না। নেট দেখে আবার চেষ্টা করুন।');
    $('pw').value = '';
    await showApp(data.session);
  });
};
$('logout').onclick = async () => { await sb.auth.signOut({ scope: 'local' }); showApp(null); };

const customerLink = new URL('./', location.href).href;
$('url').textContent = customerLink;
import('./vendor/qr.js').then((q) => q.toDataURL(customerLink, { width: 600, margin: 2 })).then((u) => { $('qrImg').src = u; });
$('printQr').onclick = () => { document.body.classList.remove('printing'); print(); };

/* ---------- Print ---------- */
// Android e PDF sorasori print window te dey na, tai page gulo chobi baniye print hoy
const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));

// pages: [[{ url, x, y, w, h, border }]] shob maap mm e
async function printPages(pw, ph, pages) {
  document.getElementById('pageSize')?.remove();
  document.head.append(el('style', { id: 'pageSize', textContent: `@page { size: ${pw}mm ${ph}mm; margin: 0 }` }));
  $('printArea').replaceChildren(...pages.map((cells) => {
    const page = el('div', { className: 'page' }, ...cells.map((c) => {
      const i = el('img', { src: c.url, alt: '' });
      i.style.cssText = `left:${c.x}mm;top:${c.y}mm;width:${c.w}mm;height:${c.h}mm;${c.border ? 'outline:0.15mm solid #8c8c8c;' : ''}`;
      return i;
    }));
    page.style.cssText = `width:${pw}mm;height:${ph - 0.5}mm`;
    return page;
  }));
  await Promise.all([...$('printArea').querySelectorAll('img')].map((i) => i.decode()));
  document.body.classList.add('printing');
  print();
}
let printUrls = [];
function freshUrls() { printUrls.forEach((u) => URL.revokeObjectURL(u)); printUrls = []; }
const blobUrl = (b) => { const u = URL.createObjectURL(b); printUrls.push(u); return u; };
function fitCell(url, iw, ih, pw, ph, m) {
  const s = Math.min((pw - 2 * m) / iw, (ph - 2 * m) / ih);
  return { url, w: iw * s, h: ih * s, x: (pw - iw * s) / 2, y: (ph - ih * s) / 2 };
}
async function printImage(blob, sheet) { // sheet: design er kagoj; tokhon maap 100% thakte hobe
  freshUrls();
  const bmp = await createImageBitmap(blob);
  const [s, l] = SHEETS[sheet || 'A4'], [pw, ph] = bmp.width > bmp.height ? [l, s] : [s, l];
  const cell = fitCell(blobUrl(blob), bmp.width, bmp.height, pw, ph, sheet ? 0 : 5);
  bmp.close();
  await printPages(pw, ph, [[cell]]);
}
/* Chobite click -> maap -> print */
let sz = null; // { blob, bmp, size, full }
async function openSizer(blob) {
  sz = { blob, bmp: await createImageBitmap(blob), size: SIZES.find((s) => s.id === '4x6') };
  $('szFit').checked = false; $('sizer').showModal(); drawSizer(true);
}
const szCell = () => sz.size.id === 'custom' ? [clampCm($('szW').value, 210), clampCm($('szH').value, 297)] : sz.bmp.width > sz.bmp.height ? [sz.size.h, sz.size.w] : [sz.size.w, sz.size.h];
// Ek ta chobi thik maape: kete bhora, ba puro rekhe shada
function szOne(k) {
  const [w, h] = szCell(), c = el('canvas', { width: Math.round(w * k), height: Math.round(h * k) }), x = c.getContext('2d'), { bmp } = sz;
  const s = Math[$('szFit').checked ? 'min' : 'max'](c.width / bmp.width, c.height / bmp.height);
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high';
  x.drawImage(bmp, (c.width - bmp.width * s) / 2, (c.height - bmp.height * s) * ($('szFit').checked ? 0.5 : 0.35), bmp.width * s, bmp.height * s); return c;
}
function drawSizer(fresh) {
  $('szSizes').replaceChildren(...SIZES.filter((s) => PASSPORT || !s.small).map((s) => { const b = el('button', { textContent: s.name }); b.setAttribute('aria-pressed', s === sz.size); b.onclick = () => { sz.size = s; drawSizer(true); }; return b; }));
  $('szCustom').hidden = sz.size.id !== 'custom';
  const all = tile(...szCell(), sz.size.sheet); if (fresh) $('szN').value = all.n || 1; $('szN').max = all.n;
  const t = sz.tile = tile(...szCell(), sz.size.sheet, Math.max(1, Math.min(all.n, Math.floor(+$('szN').value) || 1)));
  const k = 2, c = $('szCanvas'), x = c.getContext('2d'); c.width = t.pw * k; c.height = t.ph * k; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  if (t.n) { const one = szOne(Math.min(4, 900 / Math.max(...szCell()))); x.imageSmoothingQuality = 'high'; for (const q of t.cells) x.drawImage(one, q.x * k, q.y * k, q.w * k, q.h * k); }
  $('szPrint').disabled = !t.n;
  $('szMsg').textContent = !t.n ? 'এই মাপ A4 কাগজে ধরে না' : `প্রিন্টারে ${{ A4: 'A4', '4x6': '৪×৬ ইঞ্চি', '5x7': '৫×৭ ইঞ্চি' }[sz.size.sheet]} কাগজ দিন। এক কাগজে সর্বোচ্চ ${all.n.toLocaleString("bn-BD")}টা।`;
}
for (const i of ['szW', 'szH']) $(i).oninput = () => drawSizer(true);
$('szN').oninput = $('szFit').onchange = () => drawSizer();
$('szClose').onclick = () => $('sizer').close();
$('sizer').onclose = () => { sz?.bmp.close(); sz = null; };
$('szPrint').onclick = () => busy($('szPrint'), 'খুলছে…', async () => {
  const { tile: t } = sz, one = szOne(Math.min(12, 2600 / Math.max(...szCell()))), b = await new Promise((r) => one.toBlob(r, 'image/jpeg', 0.94));
  freshUrls(); const url = blobUrl(b); $('sizer').close();
  await printPages(t.pw, t.ph, [t.cells.map((c) => ({ ...c, url, border: t.cells.length > 1 }))]);
});
async function printPdf(blob, progress) {
  freshUrls();
  if (!isPhone) {
    document.getElementById('pf')?.remove();
    const f = el('iframe', { id: 'pf', src: blobUrl(new Blob([blob], { type: 'application/pdf' })) });
    f.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0';
    f.onload = () => setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); }, 400);
    document.body.append(f);
    return;
  }
  const lib = await import('./vendor/pdf.min.js');
  const base = new URL('./vendor/', import.meta.url).href;
  lib.GlobalWorkerOptions.workerSrc = `${base}pdf.worker.min.js`;
  const task = lib.getDocument({ data: await blob.arrayBuffer(), standardFontDataUrl: `${base}standard_fonts/`, wasmUrl: `${base}wasm/` });
  task.onPassword = () => { task.destroy(); };
  try {
    const doc = await task.promise.catch(() => { throw new Error('এই PDF খোলা গেল না। ডাউনলোড করে দেখুন।'); });
    if (doc.numPages > 40) throw new Error('৪০ পৃষ্ঠার বেশি। "শেয়ার" চেপে Epson অ্যাপ থেকে প্রিন্ট করুন।');
    const pages = []; let land = false;
    for (let n = 1; n <= doc.numPages; n++) {
      progress(`${n}/${doc.numPages} পৃষ্ঠা…`);
      const page = await doc.getPage(n), v1 = page.getViewport({ scale: 1 });
      if (n === 1) land = v1.width > v1.height;
      const v = page.getViewport({ scale: Math.min(200 / 72, 2400 / Math.max(v1.width, v1.height)) });
      const c = el('canvas', { width: Math.round(v.width), height: Math.round(v.height) });
      await page.render({ canvas: c, viewport: v, intent: 'print' }).promise;
      const b = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.9));
      const [pw, ph] = land ? [297, 210] : [210, 297];
      pages.push([fitCell(blobUrl(b), c.width, c.height, pw, ph, 0)]);
      c.width = c.height = 0; page.cleanup();
    }
    await printPages(...(land ? [297, 210] : [210, 297]), pages);
  } finally { task.destroy(); }
}

/* ---------- Order ---------- */
let orders = [], current = null, known = null, lastJson = '';
const when = (d) => new Date(d).toLocaleString('bn-BD', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });

function beep() {
  try {
    const a = new AudioContext(), o = a.createOscillator(), g = a.createGain();
    o.connect(g).connect(a.destination); o.frequency.value = 880; g.gain.setValueAtTime(0.2, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.6); o.start(); o.stop(a.currentTime + 0.6);
    o.onended = () => a.close();
  } catch {}
}
const blobs = new Map(); // khola order er file, bar bar na namanor jonno
function getBlob(f) {
  if (!blobs.has(f.path)) {
    const p = store.download(f.path).then(({ data, error }) => { if (error) throw new Error('ফাইল নামানো গেল না'); return data; });
    p.catch(() => blobs.delete(f.path));
    blobs.set(f.path, p);
  }
  return blobs.get(f.path);
}
async function removeOrder(o) {
  const { error } = await store.remove(o.files.map((f) => f.path));
  if (error) throw new Error('ফাইল মোছা গেল না');
  await rpc('delete_order', { p_id: o.id });
}
const WEEK = 7 * 864e5;
const oldOrders = () => orders.filter((o) => Date.now() - new Date(o.created_at) > WEEK);
$('clean').onclick = () => {
  const old = oldOrders();
  if (confirm(`৭ দিনের পুরনো ${old.length}টা অর্ডারের সব ফাইল একেবারে মুছে যাবে। মুছবেন?`))
    busy($('clean'), 'মুছছে…', async () => { for (const o of old) await removeOrder(o); await refresh(); });
};
async function refresh() {
  let data;
  try { data = await rpc('list_orders'); } catch (e) { return toast(e.message, true); }
  for (const o of data.stale) removeOrder(o).catch(() => {}); // majhpothe chhere deya upload
  const text = JSON.stringify(data);
  if (text === lastJson) return;
  lastJson = text;
  orders = data.orders;
  const fresh = known && orders.filter((o) => !known.has(o.code));
  if (fresh?.length) { beep(); navigator.vibrate?.(300); toast(`নতুন অর্ডার: ${fresh[0].code} - ${fresh[0].folder}`); }
  known = new Set(orders.map((o) => o.code));
  const waiting = orders.filter((o) => o.status === 'new').length;
  document.title = waiting ? `(${waiting}) দোকান প্যানেল` : 'দোকান প্যানেল';
  $('used').textContent = `জায়গা: ${Math.round(data.used / 1e6)} / 1000 MB`;
  $('clean').hidden = !oldOrders().length;
  $('clean').textContent = `পুরনো ${oldOrders().length}টা মুছুন`;
  drawList();
  if (!current || !known.has(current)) { current = null; $('tab-orders').classList.remove('open'); drawDetail(); }
}
function drawList() {
  const q = $('search').value.trim().toLowerCase().replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
  const show = orders.filter((o) => !q || o.code.includes(q) || o.folder.toLowerCase().includes(q));
  $('orderList').replaceChildren(...(show.length ? show.map((o) => {
    const b = el('button', { className: `item ${o.status}` },
      el('b', { textContent: o.code }), el('span', { textContent: o.folder }),
      el('small', { className: 'muted', textContent: `${o.files.length}টা ফাইল, ${when(o.created_at)}${o.status === 'done' ? ', শেষ' : ''}` }));
    b.setAttribute('aria-current', o.code === current);
    b.onclick = () => select(o.code);
    return b;
  }) : [el('p', { className: 'empty', textContent: q ? 'এই কোড বা নামে কিছু নেই' : 'এখনো কোনো অর্ডার আসেনি' })]));
}
function select(code) { if (code !== current) blobs.clear(); current = code; $('tab-orders').classList.toggle('open', !!code); drawList(); drawDetail(); scrollTo(0, 0); }
$('search').oninput = drawList;
$('search').onkeydown = (e) => { if (e.key === 'Enter') $('orderList').querySelector('.item')?.click(); };

function drawDetail() {
  const o = orders.find((x) => x.code === current);
  if (!o) return $('detail').replaceChildren(el('p', { className: 'empty', textContent: 'কাস্টমারের কোড খুঁজে অর্ডার খুলুন' }));
  const back = el('button', { className: 'back', textContent: '← সব অর্ডার' });
  back.onclick = () => select(null);
  const doneBtn = el('button', { textContent: o.status === 'done' ? 'আবার চালু করুন' : 'কাজ শেষ' });
  doneBtn.onclick = () => busy(doneBtn, '…', async () => {
    await rpc('set_status', { p_id: o.id, p_status: o.status === 'done' ? 'new' : 'done' });
    await refresh(); drawDetail();
  });
  const delBtn = el('button', { className: 'danger', textContent: 'ডিলিট' });
  delBtn.onclick = () => {
    if (confirm(`"${o.code} - ${o.folder}" এর ${o.files.length}টা ফাইল একেবারে মুছে যাবে। মুছবেন?`))
      busy(delBtn, '…', async () => { await removeOrder(o); select(null); await refresh(); });
  };
  const rows = o.files.map((f) => {
    let p = null, sizeBtn = null, pass = null, thumb;
    const m = /^Design(4x6|5x7)?-/.exec(f.name), sheet = m && (m[1] || 'A4'); // kon kagoje
    if (f.kind !== 'word') {
      p = el('button', { className: 'main', textContent: 'প্রিন্ট' });
      p.onclick = () => busy(p, 'খুলছে…', async () => {
        const b = await getBlob(f);
        await (f.kind === 'image' ? printImage(b, sheet) : printPdf(b, (t) => { p.textContent = t; }));
      });
    }
    if (sheet && sheet !== 'A4') p.textContent = `প্রিন্ট (${sheet} কাগজ)`;
    if (f.kind === 'image') {
      sizeBtn = el('button', { textContent: 'মাপ বেছে প্রিন্ট' });
      sizeBtn.onclick = () => busy(sizeBtn, 'খুলছে…', async () => openSizer(await getBlob(f)));
    }
    if (f.kind === 'image') {
      if (PASSPORT) pass = el('button', { textContent: 'পাসপোর্ট ছবি' });
      if (pass) pass.onclick = () => { tab('pass'); loadCutout(() => getBlob(f), `${o.code}-${o.folder}`); };
      const pic = el('img', { alt: '' });
      thumb = el('button', { className: 'thumb', title: 'মাপ বেছে প্রিন্ট' }, pic); thumb.setAttribute('aria-label', `${f.name}: মাপ বেছে প্রিন্ট`); thumb.onclick = () => sizeBtn.click();
      getBlob(f).then((b) => { pic.src = URL.createObjectURL(b); pic.onload = () => URL.revokeObjectURL(pic.src); }).catch(() => {});
    } else thumb = el('div', { className: 'thumb', textContent: f.kind === 'pdf' ? 'PDF' : 'Word' });
    // Phone e share kore Word ba Epson app e khola jay
    const probe = new File(['x'], 'a.pdf', { type: 'application/pdf' });
    let share = null;
    if (isPhone && navigator.canShare?.({ files: [probe] })) {
      share = el('button', { textContent: 'শেয়ার' });
      share.onclick = () => busy(share, 'খুলছে…', async () => {
        const b = await getBlob(f), file = new File([b], f.name, { type: b.type });
        if (!navigator.canShare({ files: [file] })) throw new Error('এই ফাইল শেয়ার হয় না, ডাউনলোড করুন');
        try { await navigator.share({ files: [file] }); } catch (e) {
          if (e.name === 'NotAllowedError') throw new Error('ফাইল নেমেছে, আবার "শেয়ার" চাপুন');
          if (e.name !== 'AbortError') throw e;
        }
      });
    }
    const d = el('button', { textContent: 'ডাউনলোড' });
    d.onclick = () => busy(d, 'নামছে…', async () => {
      const u = URL.createObjectURL(await getBlob(f));
      el('a', { href: u, download: f.name }).click();
      setTimeout(() => URL.revokeObjectURL(u), 60_000);
    });
    return el('div', { className: 'file' }, thumb, el('div', { className: 'name', textContent: f.name }), el('div', { className: 'acts' }, ...[p, sizeBtn, pass, share, d].filter(Boolean)));
  });
  const want = `${o.copies} কপি, ${o.color === 'color' ? 'রঙিন' : 'সাদা-কালো'}, ${o.sides === 'double' ? 'দুই পিঠ' : 'এক পিঠ'}`;
  $('detail').replaceChildren(...[
    back,
    el('div', { className: 'dhead' }, el('h2', { textContent: `${o.code} - ${o.folder}` }), doneBtn, delBtn),
    el('p', { className: 'note', textContent: `কাস্টমার চায়: ${want}${o.note ? `\n${o.note}` : ''}` }),
    ...rows]);
}

/* ---------- Passport ---------- */
const photo = $('photo'), pctx = photo.getContext('2d');
let img = null, fit = null, view = null, bg = '#ffffff', loadId = 0, photoName = 'passport';
const PX = 300 / 25.4; // 300 DPI
const clampN = (v, lo, hi, d) => (Number.isFinite(+v) && v !== '' ? Math.min(hi, Math.max(lo, +v)) : d);
function size() {
  if ($('size').value === 'custom') return [clampN($('cw').value, 10, 198, 40), clampN($('ch').value, 10, 280, 50)];
  return $('size').value.split('x').map(Number);
}

// Kata chobir alpha theke matha ar ghar (neck) khuje frame bosay
function autoFit() {
  const W = 240, H = Math.round((W * img.height) / img.width);
  const c = el('canvas', { width: W, height: H }), x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, W, H);
  const a = x.getImageData(0, 0, W, H).data;
  const rows = [];
  for (let y = 0; y < H; y++) {
    let l = -1, r = -1;
    for (let i = 0; i < W; i++) if (a[(y * W + i) * 4 + 3] > 128) { if (l < 0) l = i; r = i; }
    rows.push(l < 0 ? null : { l, r, w: r - l + 1 });
  }
  const top = rows.findIndex((r) => r && r.w > W * 0.03);
  const [w, h] = size(), k = img.width / W;
  if (top < 0) return { cx: img.width / 2, top: 0, h: img.height };
  let bottom = H - 1;
  while (bottom > top && !rows[bottom]) bottom--;
  let max = 0, neck = -1, min = Infinity;
  for (let y = top; y <= bottom; y++) {
    const r = rows[y]; if (!r) continue;
    if (neck < 0 && r.w >= max) { max = r.w; continue; }
    if (r.w < max * 0.8 && r.w < min) { min = r.w; neck = y; }
    if (neck > 0 && r.w > min * 1.35) break;
  }
  const headH = neck - top;
  let cropH, cx;
  if (neck > 0 && headH > max * 0.8 && headH < max * 2.2) {
    const hr = rows.slice(top, neck).filter(Boolean);
    cx = hr.reduce((s, r) => s + (r.l + r.r) / 2, 0) / hr.length;
    cropH = headH / 0.66;
  } else { // lomba chul, orna, topi: puro manush dhore
    const all = rows.slice(top, bottom + 1).filter(Boolean);
    const l = Math.min(...all.map((r) => r.l)), r = Math.max(...all.map((q) => q.r));
    cx = (l + r) / 2;
    cropH = Math.min((bottom - top) / 0.92, ((r - l) * h) / w);
  }
  cropH = Math.min(cropH, (bottom - top) / 0.91); // niche faka na thake
  return { cx: cx * k, top: (top - cropH * 0.09) * k, h: cropH * k };
}
function refit() { fit = autoFit(); view = { ...fit }; $('zoom').value = 100; drawPhoto(); }

function drawPhoto() {
  const [w, h] = size();
  photo.width = Math.round(w * PX); photo.height = Math.round(h * PX);
  pctx.fillStyle = bg; pctx.fillRect(0, 0, photo.width, photo.height);
  if (img) {
    const s = photo.height / view.h;
    pctx.imageSmoothingQuality = 'high';
    const layer = el('canvas', { width: photo.width, height: photo.height }), lx = layer.getContext('2d', { willReadFrequently: true });
    lx.imageSmoothingQuality = 'high';
    lx.drawImage(img, photo.width / 2 - view.cx * s, -view.top * s, img.width * s, img.height * s);
    const light = +$('light').value / 100;
    if (light !== 1) { // iPhone er purono Safari te canvas filter nai
      const d = lx.getImageData(0, 0, layer.width, layer.height), p = d.data;
      for (let i = 0; i < p.length; i += 4) if (p[i + 3]) { p[i] *= light; p[i + 1] *= light; p[i + 2] *= light; }
      lx.putImageData(d, 0, 0);
    }
    pctx.drawImage(layer, 0, 0);
  }
  drawSheet();
}
const copiesN = () => Math.floor(clampN($('passCopies').value, 1, 500, 1));
function drawSheet() {
  const [w, h] = size(), copies = copiesN();
  const L = sheetLayout({ paper: $('paper').value, w, h, copies });
  const c = $('sheetCanvas'), k = 4, x = c.getContext('2d');
  c.width = L.pw * k; c.height = L.ph * k;
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  x.imageSmoothingQuality = 'high';
  for (const q of L.cells) {
    if (img) x.drawImage(photo, q.x * k, q.y * k, q.w * k, q.h * k);
    if ($('border').checked || !img) { x.strokeStyle = '#8c8c8c'; x.lineWidth = 1; x.strokeRect(q.x * k, q.y * k, q.w * k, q.h * k); }
  }
  $('sheetMsg').textContent = !L.perSheet ? 'এই সাইজ কাগজে ধরে না'
    : `${copies} কপি, ${Math.ceil(copies / L.perSheet)} পাতা কাগজ (এক পাতায় ${L.perSheet}টা ধরে)`;
  const ok = !!img && L.perSheet > 0;
  $('passPrint').disabled = !ok; $('refit').disabled = $('saveJpg').disabled = !img;
}

// Chobi ei device ei thake; shudhu AI model ta prothom bar internet theke name
async function cutout(blob, say) {
  const { removeBackground } = await import('./vendor/bgremove.js');
  const src = await createImageBitmap(blob);
  const s = Math.min(1, 1600 / Math.max(src.width, src.height));
  const c = el('canvas', { width: Math.round(src.width * s), height: Math.round(src.height * s) });
  c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
  src.close();
  const small = await new Promise((r) => c.toBlob(r, 'image/png'));
  return removeBackground(small, {
    model: 'isnet_fp16', // choto quint8 model e background e dag theke jay
    progress: (key, done, total) => { if (key.startsWith('fetch') && total) say(`প্রথমবার প্রোগ্রাম নামছে… ${Math.round((done / total) * 100)}%`); else say('ব্যাকগ্রাউন্ড মুছছে, একটু সময় লাগবে…'); },
  });
}
async function loadCutout(get, name) {
  const id = ++loadId, say = (t) => { if (id === loadId) $('passMsg').textContent = t; };
  img = null; photoName = name; drawPhoto();
  say('ছবি খুলছে…');
  try {
    const bmp = await createImageBitmap(await cutout(await get(), say));
    if (id !== loadId) return; // er moddhe onno chobi neya hoyeche
    img = bmp; $('light').value = 100;
    say(isPhone ? 'আঙুল দিয়ে টেনে সরান' : 'টেনে সরান, চাকা ঘুরিয়ে ছোট-বড় করুন');
    refit();
  } catch (e) { console.error(e); if (id === loadId) { say('হয়নি। আবার ছবি বাছুন।'); toast('ব্যাকগ্রাউন্ড মোছা গেল না। নেট দেখে আবার চেষ্টা করুন।', true); } }
}
function pickPhoto(f) {
  if (!f) return;
  loadCutout(async () => f, f.name.replace(/\.[^.]+$/, ''));
}
$('passFile').onchange = (e) => { pickPhoto(e.target.files[0]); e.target.value = ''; };
for (const t of ['dragover', 'dragleave', 'drop']) $('passDrop').addEventListener(t, (e) => {
  e.preventDefault(); $('passDrop').classList.toggle('over', t === 'dragover');
  if (t === 'drop') pickPhoto(e.dataTransfer.files[0]);
});

function setZoom() {
  if (!img) return;
  const nh = fit.h / ($('zoom').value / 100);
  view.top += (view.h - nh) * 0.4; view.h = nh; drawPhoto();
}
$('zoom').oninput = setZoom;
photo.addEventListener('wheel', (e) => { if (!img) return; e.preventDefault(); $('zoom').value = +$('zoom').value + (e.deltaY < 0 ? 4 : -4); setZoom(); }, { passive: false });
let drag = null;
photo.onpointerdown = (e) => { if (img) { drag = { x: e.clientX, y: e.clientY, ...view }; photo.setPointerCapture(e.pointerId); } };
photo.onpointermove = (e) => {
  if (!drag) return;
  const k = view.h / photo.getBoundingClientRect().height;
  view.cx = drag.cx - (e.clientX - drag.x) * k; view.top = drag.top - (e.clientY - drag.y) * k; drawPhoto();
};
photo.onpointerup = photo.onpointercancel = () => { drag = null; };
$('refit').onclick = refit;
$('light').oninput = drawPhoto;
for (const i of ['cw', 'ch', 'size']) $(i).onchange = () => { $('custom').hidden = $('size').value !== 'custom'; img ? refit() : drawPhoto(); };
for (const i of ['passCopies', 'paper', 'border']) $(i).oninput = drawSheet;
$('full').onclick = () => { const [w, h] = size(); $('passCopies').value = sheetLayout({ paper: $('paper').value, w, h }).perSheet || 1; drawSheet(); };
function setBg(c, btn) { bg = c; for (const b of $('swatches').querySelectorAll('button')) b.setAttribute('aria-pressed', b === btn); drawPhoto(); }
for (const b of $('swatches').querySelectorAll('button')) b.onclick = () => setBg(b.dataset.c, b);
$('bgPick').oninput = () => setBg($('bgPick').value);

$('passPrint').onclick = () => busy($('passPrint'), 'খুলছে…', async () => {
  const [w, h] = size(), url = photo.toDataURL('image/jpeg', 0.95), paper = $('paper').value, pages = [];
  for (let left = copiesN(); left > 0;) {
    const L = sheetLayout({ paper, w, h, copies: left });
    pages.push(L.cells.map((c) => ({ ...c, url, border: $('border').checked })));
    left -= L.cells.length;
  }
  await printPages(...PAPERS[paper], pages);
});
$('saveJpg').onclick = () => el('a', { href: photo.toDataURL('image/jpeg', 0.95), download: `${photoName}.jpg` }).click();
drawPhoto();

if (!sb) { $('login').hidden = false; loginError('config.js e Supabase er thikana bosano hoy nai'); }
else sb.auth.getSession().then(({ data }) => showApp(data.session));
