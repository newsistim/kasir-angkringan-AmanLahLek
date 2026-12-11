import fs from 'node:fs';
const text = fs.readFileSync('assets/kasir.css', 'utf8');
const KEEP = new Set(['display','grid-template-columns','width','max-width','min-width','flex','flex-basis','justify-content','gap','margin']);
const re = /([^{}]+)\{([^{}]*)\}/g;
let m, n = 0;
while ((m = re.exec(text))) {
  const sel = m[1].split('\n').pop().trim().replace(/\s+/g, ' ');
  if (sel.startsWith('@')) continue;
  if (!/(^|[\s>+~,.])\.grid\b/.test(sel) && !/(^|[\s>+~,.])\.card\b/.test(sel) &&
      !sel.includes('#pos-section') && !sel.includes('.menu-section') && !sel.includes('.pos-menu')) continue;
  const props = m[2].split(';').map(s => s.trim()).filter(Boolean)
    .filter(d => KEEP.has(d.split(':')[0].trim().toLowerCase()));
  if (!props.length) continue;
  n++;
  console.log('KASIR.CSS#' + n + '  ' + sel.slice(0, 120) + '  { ' + props.join('; ') + ' }');
}
console.log('total kasir.css grid/card layout rules:', n, 'chars:', text.length);
