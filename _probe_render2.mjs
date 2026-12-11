import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const prof = 'C:\\Users\\thels\\AppData\\Local\\Temp\\edge-probe-layout2';
const outDir = 'C:\\Users\\thels\\AppData\\Local\\Temp\\probe-layout';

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

const DBG = 19223;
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
await send('Page.enable'); await send('Runtime.enable');

async function evalJs(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
  if (r.result?.exceptionDetails) return 'EXC: ' + JSON.stringify(r.result.exceptionDetails).slice(0, 800);
  return r.result?.result?.value;
}

const WIDTHS = [1440, 1280, 1024, 768, 640, 492, 430, 390, 360, 320];
await send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html' });
await new Promise(r => setTimeout(r, 2000));

for (const w of WIDTHS) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 500 });
  await new Promise(r => setTimeout(r, 350));
  const info = await evalJs(`(() => {
    const g = document.querySelector('#menu-container .grid, .grid');
    const c = document.querySelector('.container');
    const sk = document.querySelector('#menu-container .grid > .skeleton-card, #menu-container .grid > *');
    const out = { iw: innerWidth, dcw: document.documentElement.clientWidth,
      containerW: c ? Math.round(c.getBoundingClientRect().width) : null,
      containerMaxW: c ? getComputedStyle(c).maxWidth : null };
    if (g) {
      const cs = getComputedStyle(g);
      out.gridW = Math.round(g.getBoundingClientRect().width);
      out.display = cs.display; out.cols = cs.gridTemplateColumns; out.flexWrap = cs.flexWrap;
      const first = g.querySelector(':scope > *');
      if (first) { const fc = getComputedStyle(first);
        out.child = { tag: first.className.slice(0,30), w: Math.round(first.getBoundingClientRect().width), flex: fc.flex, maxW: fc.maxWidth, width: fc.width }; }
    }
    return out;
  })()`);
  console.log('W=' + w, JSON.stringify(info));
}

// winning matched rules for grid at 390
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await new Promise(r => setTimeout(r, 400));
const rules390 = await evalJs(`(() => {
  const g = document.querySelector('#menu-container .grid, .grid'); if (!g) return 'no grid';
  const matches = [];
  for (const sh of document.styleSheets) {
    let rules; try { rules = sh.cssRules; } catch(e) { continue; }
    if (!rules) continue;
    const walk = (rl, ctx) => { for (const r of rl) {
      if (r.cssRules) { let c2 = ctx; try { if (r.media && r.media.mediaText) c2 = ctx + ' @media ' + r.media.mediaText; } catch(e){}
        walk(r.cssRules, c2); }
      else if (r.selectorText && /(^|[\\s>+~,.])grid\\b/.test(r.selectorText)) {
        try { if (g.matches(r.selectorText)) matches.push((ctx.slice(-60)) + ' || ' + r.selectorText.slice(0,90) + ' => disp:' + r.style.display + ' cols:' + r.style.gridTemplateColumns + ' flex:' + r.style.flex + ' [' + (sh.href||'inline').split('/').pop() + ']'); } catch(e){}
      } } };
    walk(rules, '');
  }
  return matches.slice(-16);
})()`);
console.log('RULES@390:', JSON.stringify(rules390, null, 1));

// screenshot at 390 near menu
const shotP = await evalJs(`(async () => {
  const mc = document.querySelector('#menu-container');
  if (mc) mc.scrollIntoView();
  await new Promise(r => setTimeout(r, 500));
  return document.querySelectorAll('#menu-container .grid > .card').length;
})()`);
await new Promise(r => setTimeout(r, 600));
const shot = await send('Page.captureScreenshot', { format: 'png' });
if (shot.result?.data) {
  const file = outDir + '\\shot-390.png';
  fs.writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
  console.log('screenshot390 saved', file, 'cards:', shotP);
}

ws.close(); ch.kill(); srv.close();
setTimeout(() => process.exit(0), 300);
