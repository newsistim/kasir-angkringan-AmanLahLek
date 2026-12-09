import fs from 'fs';
let html = fs.readFileSync('index.html', 'utf8');
const scriptMatches = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/gi);
let script0 = scriptMatches[0];
html = html.replace(script0, '<script src="assets/script.js" defer></script>');
fs.writeFileSync('index.html', html, 'utf8');
console.log('index.html updated with external script.js reference!');
