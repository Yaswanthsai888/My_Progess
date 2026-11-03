// Functional smoke check using an installed Chrome/Edge; no npm dependencies.
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, extname } from 'node:path';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const root = process.cwd();
const browser = process.env.CHROME_PATH || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
assert(browser, 'Set CHROME_PATH to an installed Chrome or Edge executable.');
const profile = resolve('.local', `browser-${Date.now()}`);
await mkdir(profile, { recursive: true });
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const relative = path.replace(/^\/lab\//, '');
    assert(path.startsWith('/lab/'));
    const file = resolve(root, relative || 'index.html');
    assert(file.startsWith(root + '\\') || file.startsWith(root + '/'));
    res.setHeader('Content-Type', mime[extname(file)] || 'text/plain');
    res.end(await readFile(file));
  } catch { res.statusCode = 404; res.end('Not found'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const child = spawn(browser, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { windowsHide: true, stdio: 'ignore' });
let spawnError;
child.on('error', error => { spawnError = error; });
const delay = ms => new Promise(r => setTimeout(r, ms));
let ws;
let requestId = 0;
const pending = new Map();
const errors = [];
function send(method, params = {}) {
  return new Promise((resolveCall, reject) => {
    const id = ++requestId;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timed out: ${method}`)); }, 10000);
    pending.set(id, { resolve: result => { clearTimeout(timer); resolveCall(result); }, reject: error => { clearTimeout(timer); reject(error); } });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
async function waitFor(expression) {
  for (let i = 0; i < 60; i++) { if (await evaluate(expression)) return; await delay(100); }
  throw new Error(`UI did not become ready: ${expression}`);
}
async function route(hash, ready) { await evaluate(`location.hash=${JSON.stringify(hash)}`); await waitFor(ready); }
try {
  let debugPort;
  for (let i = 0; i < 100; i++) {
    if (spawnError) throw spawnError;
    try { debugPort = Number((await readFile(resolve(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]); break; } catch { await delay(100); }
  }
  assert(debugPort, 'Browser did not start; sandbox permissions may be required.');
  const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
  const target = targets.find(t => t.type === 'page');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r, reject) => { ws.addEventListener('open', r, { once: true }); ws.addEventListener('error', reject, { once: true }); });
  ws.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const call = pending.get(message.id); pending.delete(message.id);
      if (message.error) call.reject(new Error(JSON.stringify(message.error))); else call.resolve(message.result);
    }
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails);
  });
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/lab/` });
  await waitFor('document.querySelector(".hero") !== null');
  assert.equal(await evaluate('document.querySelectorAll(".stat").length'), 3);
  await writeFile(resolve('.local', 'overview-desktop.png'), Buffer.from((await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true })).data, 'base64'));
  await route('roadmap', 'document.querySelectorAll("#module-grid .card").length === 12');
  await evaluate('document.querySelector("#roadmap-search").value="cosine-no-match"; document.querySelector("#roadmap-search").dispatchEvent(new Event("input"))');
  assert.equal(await evaluate('document.querySelectorAll("#module-grid .card").length'), 0);
  await evaluate('document.querySelector("#roadmap-search").value="vectors"; document.querySelector("#roadmap-search").dispatchEvent(new Event("input"))');
  assert.equal(await evaluate('document.querySelectorAll("#module-grid .card").length'), 1);
  await route('lesson/dsa-001', 'document.querySelector("#lesson-notes") !== null');
  await evaluate('document.querySelector("[data-check]").click()');
  assert.equal(await evaluate('document.querySelector("#feedback-0").textContent'), 'Choose an answer first.');
  await evaluate(`document.querySelector('input[name="quiz-0"][value="1"]').click(); document.querySelector('[data-check]').click()`);
  assert.equal(await evaluate('document.querySelector("#feedback-0").classList.contains("incorrect")'), true);
  await evaluate(`document.querySelector('input[name="quiz-0"][value="0"]').click(); document.querySelector('[data-check]').click()`);
  assert.equal(await evaluate('document.querySelector("#feedback-0").classList.contains("correct")'), true);
  const note = '<script>alert("unsafe")</script> Linear scan, O(n).';
  await evaluate(`document.querySelector('#lesson-notes').value=${JSON.stringify(note)}; document.querySelector('#lesson-notes').dispatchEvent(new Event('input')); document.querySelector('#lesson-complete').click()`);
  await send('Page.reload');
  await waitFor('document.querySelector("#lesson-notes") !== null');
  assert.equal(await evaluate('document.querySelector("#lesson-notes").value'), note);
  assert.equal(await evaluate('document.querySelector("#lesson-complete").checked'), true);
  await route('journal', 'document.querySelector("#journal-notes") !== null');
  assert.equal(await evaluate('document.querySelector(".journal-entry pre").textContent'), note);
  assert.equal(await evaluate('document.querySelector(".journal-entry script") === null'), true);
  await evaluate('window.__snapshot=null; URL.createObjectURL = blob => { blob.text().then(text => window.__snapshot=text); return "blob:smoke-check"; }; HTMLAnchorElement.prototype.click=function(){}; document.querySelector("[data-export]").click()');
  await waitFor('window.__snapshot !== null');
  const exported = JSON.parse(await evaluate('window.__snapshot'));
  assert.equal(exported.notes['dsa-001'], note);
  assert(exported.completed.includes('dsa-001'));
  const imported = { version: 1, updatedAt: null, completed: ['sd-001'], notes: {}, journal: 'Imported session' };
  await evaluate(`window.confirm=()=>true; { const dt=new DataTransfer(); dt.items.add(new File([${JSON.stringify(JSON.stringify(imported))}], 'progress.json', {type:'application/json'})); const input=document.querySelector('#import-progress'); input.files=dt.files; input.dispatchEvent(new Event('change')); }`);
  await waitFor('document.querySelector("#journal-notes").value === "Imported session"');
  await route('overview', 'document.querySelector(".hero") !== null');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true, 'Mobile layout overflows');
  await writeFile(resolve('.local', 'overview-mobile.png'), Buffer.from((await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true })).data, 'base64'));
  await route('resources', 'document.querySelectorAll(".resource").length === 9');
  await route('missing', 'document.querySelector("h1").textContent.includes("back to the map")');
  assert.equal(errors.length, 0, JSON.stringify(errors));
  console.log('Browser OK: project subpath, navigation, search, quizzes, persistence, escaped notes, export/import, resources, missing routes, and mobile layout. Screenshots: .local/overview-{desktop,mobile}.png');
} finally {
  if (ws?.readyState === WebSocket.OPEN) { try { await send('Browser.close'); } catch {} ws.close(); }
  child.kill(); server.close();
}
