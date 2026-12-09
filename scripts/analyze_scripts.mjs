import fs from 'fs';
const html = fs.readFileSync('index.html', 'utf8');
const scriptMatches = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/gi);
scriptMatches.forEach((s, i) => {
  if (!s.includes('src=')) {
    console.log(`Inline script #${i}: length ${s.length}`);
  } else {
    console.log(`External script #${i}: ${s.substring(0, 50)}...`);
  }
});
