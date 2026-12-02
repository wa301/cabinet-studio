// Small material "photos": procedurally drawn swatches (no downloads, works offline).
const COLOURS = { white: '#f4f2ee', 'storm grey': '#8b8f94', grey: '#8b8f94', black: '#26272a', natural: '#d9b98a', raw: '#c7a77a', unspecified: '#d8d3c9' };
const WOODS = [['oak', '#c9a46a', '#a98147'], ['birch', '#e3c99a', '#c7a46e'], ['ply', '#d8b987', '#b8935d'], ['veneer', '#c9a46a', '#a98147']];

export function swatchStyle(material = '', colour = '') {
  const m = String(material).toLowerCase(), c = String(colour).toLowerCase();
  const wood = WOODS.find(([k]) => m.includes(k));
  if (wood) {
    const [, a, b] = wood;
    return `background:repeating-linear-gradient(98deg,${a} 0 5px,${b} 5px 6px,${a} 6px 11px,${b} 11px 11.6px),${a}`;
  }
  const base = COLOURS[c] || (m.includes('hardboard') ? '#b98f5e' : m.includes('mdf') ? '#cbb08a' : COLOURS.white);
  const tinted = c && COLOURS[c] ? COLOURS[c] : base;
  if (m.includes('gloss')) return `background:linear-gradient(135deg,${tinted} 0 45%,rgba(255,255,255,.85) 50%,${tinted} 55% 100%)`;
  if (m.includes('hpl') || m.includes('solid surface')) return `background:linear-gradient(135deg,${tinted},#fff 140%)`;
  return `background:${tinted}`;
}

export function swatchEl(material, colour) {
  const s = document.createElement('span');
  s.className = 'mat-swatch';
  s.setAttribute('aria-hidden', 'true');
  s.setAttribute('style', swatchStyle(material, colour));
  return s;
}
