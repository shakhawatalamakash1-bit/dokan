// Kagoj er upor koyta photo kothay boshbe. Server (PDF) ar browser (preview) duitai eta use kore.
export const PAPERS = { A4: [210, 297], '4R': [102, 152] };

// Shob maap mm e. Return: { cells: [{x, y, w, h}], perSheet } — x,y upor-bam kona theke.
export function sheetLayout({ paper = 'A4', w, h, gap = 3, margin = 6, copies = 1 }) {
  const [pw, ph] = PAPERS[paper] || PAPERS.A4;
  const cols = Math.max(0, Math.floor((pw - 2 * margin + gap) / (w + gap)));
  const rows = Math.max(0, Math.floor((ph - 2 * margin + gap) / (h + gap)));
  const perSheet = cols * rows;
  const cells = [];
  for (let i = 0; i < Math.min(copies, perSheet); i++) {
    cells.push({ x: margin + (i % cols) * (w + gap), y: margin + Math.floor(i / cols) * (h + gap), w, h });
  }
  return { pw, ph, cells, perSheet };
}
