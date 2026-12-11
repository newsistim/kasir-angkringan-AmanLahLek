import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const prof = 'C:\\Users\\thels\\AppData\\Local\\Temp\\edge-probe-layout3';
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

const DBG = 19224;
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
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
function send(method, params = {}) { return new Promise(res => { const id = ++seq; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })); }); }
await send('Page.enable'); await send('Runtime.enable');
async function evalJs(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
  if (r.result?.exceptionDetails) return 'EXC: ' + JSON.stringify(r.result.exceptionDetails).slice(0, 800);
  return r.result?.result?.value;
}

const MEASURE = `(() => {
  const g = document.querySelector('#menu-container .grid, #pos-section .grid, .grid');
  if (!g) return { err: 'no grid' };
  const chain = []; let el = g;
  while (el && chain.length < 6) { chain.unshift((el.id ? '#'+el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '')); el = el.parentElement; }
  const cs = getComputedStyle(g);
  let card = g.querySelector(':scope > .card');
  if (!card) {
    card = document.createElement('div'); card.className = 'card';
    card.innerHTML = '<div class="card-top"><div><h3>Vanilla Latte Test</h3></div></div><div class="card-bottom"><span class="price">Rp 23.000</span><button class="pick-btn">+</button></div>';
    g.appendChild(card);
  }
  const cc = getComputedStyle(card);
  return {
    chain,
    gridW: Math.round(g.getBoundingClientRect().width),
    display: cs.display, cols: cs.gridTemplateColumns, justifyContent: cs.justifyContent,
    cardW: Math.round(card.getBoundingClientRect().width),
    cardFlex: cc.flex, cardMaxW: cc.maxWidth, cardWidth: cc.width, cardJustifySelf: cc.justifySelf
  };
})()`;

for (const page_file of ['index.html', 'kasir.html']) {
  await send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/' + page_file });
  await new Promise(r => setTimeout(r, 2200));
  console.log('\n===== ' + page_file + ' =====');
  for (const w of [1280, 768, 390]) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 500 });
    await new Promise(r => setTimeout(r, 400));
    const info = await evalJs(MEASURE);
    console.log('W=' + w, JSON.stringify(info));
  }
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await new Promise(r => setTimeout(r, 300));
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  if (shot.result?.data) {
    const file = outDir + '\\shot-' + page_file.replace('.html', '') + '-1280b.png';
    fs.writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
    console.log('screenshot saved', file);
  }
}

ws.close(); ch.kill(); srv.close();
setTimeout(() => process.exit(0), 300);
