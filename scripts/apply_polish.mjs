import fs from 'fs';

const cssPath = 'assets/style.css';
const tailPath = 'scripts/polish_tail.css';

let css = fs.readFileSync(cssPath, 'utf8');
let tail = fs.readFileSync(tailPath, 'utf8');

const marker = '/* --- Polished UI/UX Pro Max: Filter Panel & Search --- */';
const idx = css.indexOf(marker);

if (idx === -1) {
  console.error('Marker not found in style.css. Nothing changed.');
  process.exit(1);
}

let head = css.slice(0, idx).trimEnd() + '\n';

fs.writeFileSync(cssPath, head + tail + '\n', 'utf8');

console.log('Polish applied successfully.');
console.log('Head preserved:', head.length, 'chars');
console.log('Tail appended:', tail.length, 'chars');