/**
 * Script reproducible para regenerar las capturas reales (.webp, 780x1688)
 * directamente desde la build WasmJS local de ArixuMusic sin tocar la galería React.
 *
 * Uso:
 *   npm run capture:screens
 *   node scripts/capture-app-screenshots.mjs --dist "C:\ruta\a\productionExecutable"
 *
 * Requisitos locales:
 *   - Node.js 22+ (WebSocket y fetch nativos)
 *   - Microsoft Edge o Google Chrome instalado
 *   - Python + Pillow (opcional, para optimizar PNG -> WebP; si falta, conserva PNG)
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const OUT_SCREENSHOTS_DIR = path.join(REPO_ROOT, 'public', 'assets', 'screenshots');

const distArgIndex = process.argv.indexOf('--dist');
const DEFAULT_DIST = path.resolve(
  REPO_ROOT,
  '..',
  'ArixuMusic',
  'composeApp',
  'build',
  'dist',
  'wasmJs',
  'productionExecutable'
);
const DIST_DIR = distArgIndex > -1 && process.argv[distArgIndex + 1]
  ? path.resolve(process.argv[distArgIndex + 1])
  : DEFAULT_DIST;

if (!fs.existsSync(DIST_DIR)) {
  console.error(`No se encontró la build WasmJS en: ${DIST_DIR}`);
  console.error('Compila primero ArixuMusic con: ./gradlew :composeApp:wasmJsBrowserDistribution');
  process.exit(1);
}

const BROWSER_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const BROWSER_PATH = BROWSER_CANDIDATES.find((p) => fs.existsSync(p));
if (!BROWSER_PATH) {
  console.error('No se encontró Microsoft Edge ni Google Chrome. Define CHROME_PATH.');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.wasm': 'application/wasm',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff2': 'font/woff2',
};

const HTTP_PORT = 4192;
const CDP_PORT = 9229;
const TMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'arixumusic-shots-'));
const PROFILE_DIR = path.join(TMP_DIR, 'profile');

const server = http.createServer((req, res) => {
  const reqPath = (req.url || '/').split('?')[0];
  let filePath = path.join(DIST_DIR, reqPath === '/' ? 'index.html' : reqPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Embedder-Policy': 'credentialless',
  });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(HTTP_PORT, '127.0.0.1', resolve));

const browser = spawn(
  BROWSER_PATH,
  [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${PROFILE_DIR}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=390,844',
    '--disable-background-timer-throttling',
    '--autoplay-policy=no-user-gesture-required',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let wsUrl = null;
for (let i = 0; i < 40; i++) {
  try {
    const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
    const pageTarget = targets.find((t) => t.type === 'page');
    if (pageTarget?.webSocketDebuggerUrl) {
      wsUrl = pageTarget.webSocketDebuggerUrl;
      break;
    }
  } catch {
    // waiting for browser CDP
  }
  await sleep(250);
}

if (!wsUrl) {
  browser.kill();
  server.close();
  throw new Error('No se pudo conectar al puerto DevTools del navegador.');
}

const ws = new WebSocket(wsUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve);
  ws.addEventListener('error', reject);
});

let msgId = 0;
const pending = new Map();
ws.addEventListener('message', (event) => {
  const data = JSON.parse(event.data);
  if (data.id && pending.has(data.id)) {
    const { resolve, reject } = pending.get(data.id);
    pending.delete(data.id);
    data.error ? reject(new Error(data.error.message)) : resolve(data.result);
  }
});

const cdp = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

async function waitCanvasReady() {
  for (let i = 0; i < 60; i++) {
    const evalRes = await cdp('Runtime.evaluate', {
      expression: `(() => {
        const splash = document.getElementById('arixu-splash');
        const canvas = document.querySelector('canvas');
        const hidden = !splash || splash.style.display === 'none' || getComputedStyle(splash).opacity === '0';
        return { ok: Boolean(canvas && canvas.width > 0) && hidden };
      })()`,
      returnByValue: true,
    });
    if (evalRes?.result?.value?.ok) return;
    await sleep(400);
  }
}

const capturedPngs = [];

async function captureScreen(name, hash) {
  console.log(`Capturando ${name} (${hash})...`);
  await cdp('Runtime.evaluate', {
    expression: `window.location.hash = ${JSON.stringify(hash)}; window.dispatchEvent(new HashChangeEvent('hashchange'));`,
  });
  await sleep(2400);
  const shot = await cdp('Page.captureScreenshot', { format: 'png' });
  const pngPath = path.join(TMP_DIR, `${name}.png`);
  fs.writeFileSync(pngPath, Buffer.from(shot.data, 'base64'));
  capturedPngs.push({ name, pngPath });
}

try {
  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });

  await cdp('Page.navigate', { url: `http://127.0.0.1:${HTTP_PORT}/#/inicio` });
  await waitCanvasReady();
  await sleep(2600);

  const STANDARD_ROUTES = [
    ['screen-home', '#/inicio'],
    ['screen-explore', '#/explorar'],
    ['screen-library', '#/biblioteca'],
    ['screen-playlist', '#/playlist/pl-operacion-temazo'],
    ['screen-settings', '#/ajustes'],
    ['screen-about', '#/acerca'],
    ['screen-info', '#/info'],
    ['screen-developer', '#/desarrollador'],
  ];

  for (const [name, hash] of STANDARD_ROUTES) {
    await captureScreen(name, hash);
  }

  // Reproducir pistas reales para poblar historial y capturar reproductor + recientes
  await captureScreen('screen-player', '#/track/trk-ot-arixu-en-la-casa');
  await cdp('Runtime.evaluate', {
    expression: `window.location.hash = '#/track/trk-ca-aqui-seguimos-ari-rubenillo'; window.dispatchEvent(new HashChangeEvent('hashchange'));`,
  });
  await sleep(2000);

  await cdp('Page.navigate', { url: 'about:blank' });
  await sleep(300);
  await cdp('Page.navigate', { url: `http://127.0.0.1:${HTTP_PORT}/#/recientes` });
  await waitCanvasReady();
  await sleep(2600);
  const recentsShot = await cdp('Page.captureScreenshot', { format: 'png' });
  const recentsPng = path.join(TMP_DIR, 'screen-recents.png');
  fs.writeFileSync(recentsPng, Buffer.from(recentsShot.data, 'base64'));
  capturedPngs.push({ name: 'screen-recents', pngPath: recentsPng });
} finally {
  ws.close();
  browser.kill();
  server.close();
}

fs.mkdirSync(OUT_SCREENSHOTS_DIR, { recursive: true });

// Optimizar a WebP con Pillow si está disponible
const pyConvert = spawnSync(
  'python',
  [
    '-c',
    `from PIL import Image; import json, os, sys
items = json.loads(sys.argv[1])
out_dir = sys.argv[2]
for item in items:
    dst = os.path.join(out_dir, item['name'] + '.webp')
    Image.open(item['pngPath']).convert('RGB').save(dst, 'WEBP', quality=86, method=6)
    print(f"OK {dst} ({os.path.getsize(dst)//1024}KB)")`,
    JSON.stringify(capturedPngs),
    OUT_SCREENSHOTS_DIR,
  ],
  { stdio: 'inherit' }
);

if (pyConvert.status !== 0) {
  console.warn('Pillow no disponible; copiando PNGs sin recomprimir.');
  for (const item of capturedPngs) {
    fs.copyFileSync(item.pngPath, path.join(OUT_SCREENSHOTS_DIR, `${item.name}.png`));
  }
}

console.log('Capturas regeneradas correctamente en public/assets/screenshots/.');
