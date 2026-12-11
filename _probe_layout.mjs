import fs from 'node:fs';

const FILES = ['assets/style.css', 'assets/kasir.css', 'assets/menu-polish.css'];
const KEEP = new Set(['display','grid-template-columns','width','max-width','min-width','flex','flex-basis','justify-content','gap','margin','padding']);

function lineOf(text, idx) { return text.slice(0, idx).split(/\r?\n/).length; }

for (const file of FILES) {
  const text = fs.readFileSync(file, 'utf8');
  console.log('\n===== ' + file + ' =====');
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(text))) {
    let sel = m[1].split('\n').pop().trim().replace(/\s+/g, ' ');
    if (sel.startsWith('@')) continue;
    const hit = /(^|[\s>+~,.])\.grid\b/.test(sel) || /(^|[\s>+~,.])\.card\b/.test(sel) ||
      sel.includes('#menu-container') || sel.includes('.category-section') || sel.includes('#pos-section');
    if (!hit) continue;
    const props = m[2].split(';').map(s => s.trim()).filter(Boolean)
      .filter(d => KEEP.has(d.split(':')[0].trim().toLowerCase()));
    if (!props.length) continue;
    console.log(file + ':' + lineOf(text, m.index) + '  ' + sel.slice(0, 110) + '  { ' + props.join('; ') + ' }');
  }
}
