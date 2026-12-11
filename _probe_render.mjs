import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import crypto from 'node:crypto';

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const prof = 'C:\\Users\\thels\\AppData\\Local\\Temp\\edge-probe-layout';
const outDir = 'C:\\Users\\thels\\AppData\\Local\\Temp\\probe-layout';
fs.mkdirSync(outDir, { recursive: true });

const MIME = { '.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.mp3':'audio/mpeg','.ico':'image/x-icon' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const f = p.replace(/^\//, '');
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); res.end('nf'); return; }
    const ext = '.' + f.split('.').pop();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'text/plain' });
    res.end(d);
  });
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const PORT = srv.address().port;
console.log('server port', PORT);

// --- spawn edge with fixed debug port ---
const DBG = 19222;
const ch = spawn(edge, ['--headless=new','--disable-gpu','--no-first-run',
  '--remote-debugging-port=' + DBG, '--remote-allow-origins=*',
  '--user-data-dir=' + prof, '--window-size=1280,900', 'about:blank'],
  { stdio: ['ignore','pipe','pipe'] });

async function getJSON(url) {
  for (let i = 0; i < 40; i++) {
    try { const r = await fetch(url); if (r.ok) return await r.json(); } catch {}
    await new Promise(r => setTimeout(r, 300));
  }
  throw new Error('timeout ' + url);
}
const targets = await getJSON('http://127.0.0.1:' + DBG + '/json');
const page = targets.find(t => t.type === 'page') || targets[0];
console.log('target', page.type, page.url);

const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0; const pending = new Map();
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
};
function send(method, params = {}) {
  return new Promise(res => { const id = ++seq; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })); });
}
await send('Page.enable'); await send('Runtime.enable'); await send('DOM.enable'); await send('CSS.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html' });
await new Promise(r => setTimeout(r, 2500));

async function evalJs(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
  if (r.result?.exceptionDetails) return 'EXC: ' + JSON.stringify(r.result.exceptionDetails).slice(0, 600);
  return r.result?.result?.value;
}

// 1. computed widths
const widths = await evalJs(`(() => {
  const out = {};
  out.innerWidth = innerWidth; out.docClient = document.documentElement.clientWidth;
  const c = document.querySelector('.container');
  out.container = c ? { w: c.getBoundingClientRect().width, cs: getComputedStyle(c).maxWidth } : null;
  const mc = document.querySelector('#menu-container');
  out.menuContainer = mc ? { w: mc.getBoundingClientRect().width, id: mc.id } : null;
  const g = document.querySelector('#menu-container .grid, .grid');
  if (g) {
    const cs = getComputedStyle(g);
    out.grid = { w: g.getBoundingClientRect().width, display: cs.display, cols: cs.gridTemplateColumns, flexWrap: cs.flexWrap };
    const cards = [...g.querySelectorAll(':scope > .card')].slice(0, 6).map(k => ({
      w: Math.round(k.getBoundingClientRect().width),
      flex: getComputedStyle(k).flex, maxW: getComputedStyle(k).maxWidth
    }));
    out.cards = cards;
  } else out.grid = null;
  return out;
})()`);
console.log('WIDTHS:', JSON.stringify(widths, null, 1));

// 2. matching declarations (the real cascade winner)
const gRule = await evalJs(`(() => {
  const g = document.querySelector('#menu-container .grid, .grid'); if (!g) return 'no grid';
  const m = [];
  for (const sh of document.styleSheets) {
    let rules; try { rules = sh.cssRules; } catch(e) { continue; }
    if (!rules) continue;
    const walk = (rl, ctx) => { for (const r of rl) {
      if (r.cssRules) walk(r.cssRules, ctx + ' ' + (r.conditionText || r.media?.mediaText || 'group'));
      else if (r.selectorText && /(^|[\\s>+~,.])grid($|[\\s>+~,.:{])/.test(r.selectorText) && g.matches(r.selectorText)) {
        m.push(ctx.slice(-40) + ' || ' + r.selectorText.slice(0,80) + ' => ' + (r.style.display||'') + ' ' + (r.style.gridTemplateColumns||'') + ' flex:' + (r.style.flex||'') + ' ' + sh.href.split('/').pop());
      } } };
    walk(rules, '');
  }
  return m.slice(-14);
})()`);
console.log('GRID RULES (last matches):', JSON.stringify(gRule, null, 1));

// 3. screenshot
const shot = await send('Page.captureScreenshot', { format: 'png' });
if (shot.result?.data) {
  const file = outDir + '\\shot-1280.png';
  fs.writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
  console.log('screenshot saved', file);
}

ws.close(); ch.kill(); srv.close();
setTimeout(() => process.exit(0), 300);
