import fs from 'fs';
let html = fs.readFileSync('index.html', 'utf8');
const scriptMatches = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/gi);

// Indices to extract based on previous analysis
const indicesToExtract = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
let allExtractedCode = '';

indicesToExtract.forEach(index => {
  const scriptTag = scriptMatches[index];
  if (scriptTag && !scriptTag.includes('src=')) {
    const code = scriptTag.replace(/<\/?script>/gi, '');
    allExtractedCode += `\n/* --- Inline Script #${index} --- */\n${code}\n`;
    html = html.replace(scriptTag, '');
  }
});

// Append extracted code to assets/script.js
fs.appendFileSync('assets/script.js', allExtractedCode, 'utf8');

// Ensure assets/script.js is included at the end of body in index.html if not already
if (!html.includes('assets/script.js')) {
  html = html.replace('</body>', '  <script src="assets/script.js" defer></script>\n</body>');
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('Extracted inline scripts to assets/script.js and cleaned index.html.');
