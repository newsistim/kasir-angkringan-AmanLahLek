import fs from 'fs';
const c = fs.readFileSync('assets/style.css', 'utf8');
console.log('Contains exact pattern:', c.includes('.login-btn.loading {\n  pointer-events: none;\n  opacity: 0.8;\n}'));
// Show exact substring
const idx = c.indexOf('.login-btn.loading');
if (idx >= 0) {
  console.log('Found at index', idx);
  console.log('Context:', JSON.stringify(c.substring(idx, idx + 50)));
}