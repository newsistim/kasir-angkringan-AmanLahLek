import fs from 'node:fs';

function scanRules(label, text) {
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m; const hits = [];
  while ((m = re.exec(text))) {
    const sel = m[1].trim().replace(/\s+/g, ' ');
    const body = m[2].trim().replace(/\s+/g, ' ');
    const hit = sel.includes('.grid') || sel.includes('.card') ||
      sel.includes('menu-container') || sel.includes('category-section') ||
      (sel.includes('.container') && /width|grid/.test(body));
    if (hit) hits.push({ sel: sel.slice(-200), body: body.slice(0, 280) });
  }
  console.log('\n### ' + label + ' (matching rules: ' + hits.length + ')');
  for (const h of hits) console.log('SEL: ' + h.sel + '\n  {' + h.body + '}');
}

for (const f of ['assets/menu-polish.css', 'assets/style.css', 'assets/kasir.css']) {
  const t = fs.readFileSync(f, 'utf8');
  console.log('\n===== ' + f + ' lines=' + t.split(/\r?\n/).length + ' chars=' + t.length);
  scanRules(f, t);
}

for (const f of ['index.html', 'kasir.html']) {
  const t = fs.readFileSync(f, 'utf8');
  const vers = [...t.matchAll(/menu-polish\.css\?v=[^"']+/g)].map(x => x[0]);
  console.log('\n===== ' + f + ' cssVersion=' + JSON.stringify(vers));
  const styles = [...t.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(x => x[1]);
  console.log('inline <style> blocks: ' + styles.length + ' chars=' + styles.map(s => s.length).join(','));
  styles.forEach((s, i) => scanRules(f + ' inline#' + i, s));
  const scripts = [...t.matchAll(/<script[^>]+src=["']([^"']+)/gi)].map(x => x[1]);
  console.log('script srcs: ' + scripts.join(' | '));
}

const sw = fs.readFileSync('sw.js', 'utf8');
const cv = sw.match(/CACHE_VERSION\s*=\s*"[^"]+"/) || sw.match(/CACHE_NAME\s*=\s*"[^"]+"/);
console.log('\n===== sw.js version: ' + (cv ? cv[0] : 'NOT FOUND'));
console.log('sw precache snippet:\n' + (sw.match(/urlsToCache[\s\S]{0,800}/)?.[0] || sw.slice(0, 800)));
