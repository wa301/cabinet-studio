// Small material "photos": procedurally drawn swatches (no downloads, works offline).

const IMG = n => `background:url(assets/materials/${n}.jpg) center/cover,#d8d3c9`;

export function swatchStyle(material = '', colour = '') {
  const m = String(material).toLowerCase(), c = String(colour).toLowerCase();
  if (m.includes('oak') || m.includes('veneer')) return IMG('oak');
  if (m.includes('birch')) return IMG('birch');
  if (m.includes('ply')) return IMG(c === 'raw' ? 'raw' : 'natural');
  if (m.includes('hardboard') && (c === 'raw' || c === 'natural')) return IMG('hardboard');
  if (m.includes('mdf') && c !== 'white') return IMG('mdf');
  if (m.includes('gloss')) return IMG('gloss');
  if (m.includes('solid surface')) return IMG('solid');
  if (m.includes('hpl')) return IMG('hpl');
  if (c === 'storm grey' || c === 'grey') return IMG('grey');
  if (c === 'black') return IMG('black');
  if (c === 'natural') return IMG('natural');
  if (c === 'raw') return IMG('raw');
  return IMG('white');
}

export function swatchEl(material, colour) {
  const s = document.createElement('span');
  s.className = 'mat-swatch';
  s.setAttribute('aria-hidden', 'true');
  s.setAttribute('style', swatchStyle(material, colour));
  return s;
}
