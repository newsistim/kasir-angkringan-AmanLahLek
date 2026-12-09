import fs from 'fs';
const kasir = fs.readFileSync('kasir.html', 'utf8');
const styleTag = kasir.match(/<style[^>]*>([\s\S]*?)<\/style>/);
if (styleTag) {
  fs.writeFileSync('assets/kasir.css', styleTag[1], 'utf8');
  const newKasir = kasir.replace(styleTag[0], '<link rel="stylesheet" href="assets/style.css">\n  <link rel="stylesheet" href="assets/kasir.css">');
  fs.writeFileSync('kasir.html', newKasir, 'utf8');
  console.log('Kasir CSS extracted and linked!');
}
