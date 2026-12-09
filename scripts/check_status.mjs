import fs from 'fs';
const css = fs.readFileSync('assets/style.css', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
console.log('CSS length:', css.length);
console.log('HTML length:', html.length);
console.log('HTML has style link:', html.includes('assets/style.css'));
console.log('HTML has inline style:', html.includes('amanlahlek-unified-style'));
