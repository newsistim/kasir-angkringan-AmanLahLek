import fs from 'fs';
const html = fs.readFileSync('index.html', 'utf8');
const scriptMatches = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/gi);
scriptMatches.forEach((s, i) => {
  if (!s.includes('src=')) {
    console.log(`Script #${i}: length ${s.length} | preview: ${s.substring(0, 60).replace(/\s+/g, ' ')}`);
  }
});
