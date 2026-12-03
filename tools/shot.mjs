// shot.mjs — screenshot a page at exact sizes, in the engine that matches the device.
//
// Usage:
//   node ~/.agents/tools/shot.mjs <html file or URL> <out dir> [options]
//
// Options:
//   --sizes 1440x900,390x844   viewports to shoot (default shown)
//   --states ",#ai"            comma-separated URL hashes; an empty item means no hash (default: one, no hash)
//   --scroll 0,0.5,1           scroll stops, in viewport heights; one shot per stop (default: none)
//   --full                     full-page shots (ignored when --scroll is given; Playwright engines only)
//   --reduced                  also shoot every view with prefers-reduced-motion: reduce (Playwright engines only)
//   --engine chromium|webkit|safari
//                              force one engine (default: webkit for widths <= 600, chromium above)
//   --wait 1800                ms to settle after load and fonts (default 1800); scroll stops settle 700 ms
//   --dpr 1                    device pixel ratio (default 1; Playwright engines only, Safari shoots at the screen's ratio)
//   --soak 120                 keep each view open this many minutes, then shoot it again (file suffix -soak).
//                              Soaks run one after another, once per size and state, so give a soak one size.
//                              In Safari the window is minimized and restored in cycles, so hidden-tab
//                              throttling is exercised; in Playwright engines the page just stays open.
//   --root <dir>               Safari only: the folder the local server serves, so ../ references resolve
//                              (default: the page's git root, or its folder outside a repo)
//
// Engines:
//   chromium, webkit  Playwright's builds. Fast, headless, and they log console errors.
//                     Playwright WebKit does NOT paint backdrop-filter (verified 2026-12-03), so never judge
//                     glass or blur from it. A WebKit run prints a note when the page uses backdrop-filter;
//                     judge phone glass with --engine chromium --sizes 390x844.
//   safari            The real Safari on this Mac, through safaridriver (WebDriver). Needs Safari's
//                     Developer settings: "Allow remote automation" on. Safari allows ONE automation
//                     session at a time, so this script waits its turn (retrying for up to 15 minutes)
//                     when another run holds Safari. Start Safari and soak runs in the background
//                     (run_in_background): the wait and the soak outlast a foreground command's timeout.
//                     It drives a visible Safari window. Each state loads fresh (through about:blank).
//                     Local files are served over a temporary localhost server, and a request it can't
//                     serve is logged as a 404. Console errors aren't captured in Safari; only uncaught
//                     page errors after load are. Ctrl-C or SIGTERM ends the session and stops safaridriver.
//
// Files are named <w>x<h>[-<state>][-s<stop>][-reduced][-<engine>][-soak].png. The engine suffix is
// always there for safari, and for chromium or webkit when --engine is given. Console errors, page errors,
// failed requests, and notes print at the end and are appended to <out dir>/errors.txt under a run header.
//
// Install once (survives restarts; never install Playwright in a session scratchpad):
//   npm ci --prefix ~/.agents/tools && npx --prefix ~/.agents/tools playwright install chromium webkit

import { chromium, webkit } from 'playwright';
import { mkdirSync, appendFileSync, writeFileSync, existsSync, readFileSync, statSync, realpathSync } from 'node:fs';
import { resolve, dirname, join, extname, relative, sep, isAbsolute } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';

const args = process.argv.slice(2);
const positional = [];
const opts = { sizes: '1440x900,390x844', states: '', scroll: '', wait: '1800', dpr: '1', soak: '0', root: '' };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (!a.startsWith('--')) { positional.push(a); continue; }
  const key = a.slice(2);
  if (key === 'full' || key === 'reduced') { opts[key] = true; continue; }
  if (!['sizes', 'states', 'scroll', 'engine', 'wait', 'dpr', 'soak', 'root'].includes(key)) { console.error('unknown option --' + key); process.exit(2); }
  opts[key] = args[++i] ?? '';
}
const [target, out] = positional;
if (!target || !out) {
  console.error('usage: node shot.mjs <html|url> <outdir> [--sizes 1440x900,390x844] [--states ",#ai"] [--scroll 0,0.5,1] [--full] [--reduced] [--engine chromium|webkit|safari] [--wait 1800] [--dpr 1] [--soak 0] [--root <dir>]');
  process.exit(2);
}
if (opts.engine && !['webkit', 'chromium', 'safari'].includes(opts.engine)) { console.error('--engine must be chromium, webkit, or safari'); process.exit(2); }
mkdirSync(out, { recursive: true });

// The target: a remote URL, a file: URL (its ?query and #hash are kept), or a plain path.
const isRemote = /^https?:/.test(target);
const isFileUrl = target.startsWith('file:');
const localPath = isRemote ? null : (isFileUrl ? fileURLToPath(target) : resolve(target));
if (localPath && !existsSync(localPath)) { console.error('not found:', target); process.exit(2); }
const fileUrl = isRemote ? target : (isFileUrl ? new URL(target).href : pathToFileURL(localPath).href);
const targetHash = new URL(fileUrl).hash;       // '' or '#name'
const targetSearch = new URL(fileUrl).search;   // '' or '?a=b'

const sizes = opts.sizes.split(',').map(s => s.trim()).filter(Boolean).map(s => s.split('x').map(Number));
const states = opts.states.split(',').map(s => s.trim());
const stops = opts.scroll ? opts.scroll.split(',').map(Number) : [null];
const wait = Number(opts.wait);
const dpr = Number(opts.dpr);
const soakMin = Number(opts.soak) || 0;

const errors = [];
const notes = [];
const note = msg => { if (!notes.includes(msg)) { notes.push(msg); console.log('note: ' + msg); } };
const slug = s => s.replace(/^#/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');
const hashOf = state => (state && !state.startsWith('#') ? '#' + state : state);
const nameFor = (width, height, state, stop, extra) =>
  `${out}/${width}x${height}${state ? '-' + slug(state) : ''}${stop !== null ? '-s' + stop : ''}${extra}.png`;
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- Playwright engines ----------
const engines = {};
async function pwBrowser(name) {
  if (!engines[name]) engines[name] = await (name === 'webkit' ? webkit : chromium).launch();
  return engines[name];
}

// True when any stylesheet rule or inline style on the page uses backdrop-filter.
const usesBackdropFilter = () => {
  const hit = t => /backdrop-filter/i.test(t || '');
  const scan = rules => { for (const r of rules) { if (hit(r.cssText)) return true; if (r.cssRules && scan(r.cssRules)) return true; } return false; };
  for (const sheet of document.styleSheets) { let rules; try { rules = sheet.cssRules; } catch { continue; } if (rules && scan(rules)) return true; }
  for (const el of document.querySelectorAll('[style]')) if (hit(el.getAttribute('style'))) return true;
  return false;
};

async function shootPlaywright(engine, width, height) {
  const browser = await pwBrowser(engine);
  const phone = width <= 600;
  const motions = opts.reduced ? ['no-preference', 'reduce'] : ['no-preference'];
  const eng = opts.engine ? '-' + engine : '';
  for (const state of states) {
    for (const motion of motions) {
      const ctx = await browser.newContext({
        viewport: { width, height }, deviceScaleFactor: dpr, reducedMotion: motion,
        ...(phone && engine === 'webkit' ? { isMobile: true, hasTouch: true } : {}),
      });
      const page = await ctx.newPage();
      const tag = `${width}x${height}${state ? ' ' + state : ''}${motion === 'reduce' ? ' reduced' : ''} [${engine}]`;
      page.on('console', m => { if (m.type() === 'error') errors.push(`${tag}: ${m.text()}`); });
      page.on('pageerror', e => errors.push(`${tag}: ${e.message}`));
      page.on('requestfailed', r => errors.push(`${tag}: failed ${r.url()} (${r.failure()?.errorText})`));
      const hash = hashOf(state);
      await page.goto((hash ? fileUrl.split('#')[0] : fileUrl) + hash, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(wait);
      if (engine === 'webkit' && await page.evaluate(usesBackdropFilter).catch(() => false)) {
        note('this page uses backdrop-filter; Playwright WebKit does not paint it. Judge glass from --engine chromium (phones: --engine chromium --sizes 390x844); the orchestrator checks finalists in real Safari.');
      }
      const extra = (motion === 'reduce' ? '-reduced' : '') + eng;
      for (const stop of stops) {
        if (stop !== null) {
          await page.evaluate(y => { document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, y * innerHeight); }, stop);
          await page.waitForTimeout(700);
        }
        const file = nameFor(width, height, state, stop, extra);
        await page.screenshot({ path: file, fullPage: stop === null && !!opts.full });
        console.log('saved', file, `[${engine}]`);
      }
      if (soakMin) {
        console.log(`soaking ${tag} for ${soakMin} min`);
        await page.waitForTimeout(soakMin * 60000);
        const file = nameFor(width, height, state, stops[stops.length - 1], extra + '-soak');
        await page.screenshot({ path: file });
        console.log('saved', file, `[${engine}]`);
      }
      await ctx.close();
    }
  }
}

// ---------- Real Safari through safaridriver ----------
let safari = null; // { proc, base, sid, server, origin, tag }
let driver = null; // the safaridriver process, until it is killed

const TEXT = '; charset=utf-8';
const TYPES = {
  '.html': 'text/html' + TEXT, '.htm': 'text/html' + TEXT, '.css': 'text/css' + TEXT, '.js': 'text/javascript' + TEXT,
  '.mjs': 'text/javascript' + TEXT, '.json': 'application/json' + TEXT, '.txt': 'text/plain' + TEXT, '.svg': 'image/svg+xml' + TEXT,
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff2': 'font/woff2', '.woff': 'font/woff', '.otf': 'font/otf', '.ttf': 'font/ttf',
};

// The folder to serve: --root, else the page's git root, else the page's own folder.
function serveRoot() {
  const pageDir = dirname(localPath);
  let root = opts.root ? resolve(opts.root) : null;
  if (!root) {
    try { root = execFileSync('git', ['-C', pageDir, 'rev-parse', '--show-toplevel'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch {}
  }
  root = realpathSync(root || pageDir);
  const page = realpathSync(localPath);
  const rel = relative(root, page);
  if (!rel || rel.startsWith('..') || isAbsolute(rel)) throw new Error(`the page is outside --root ${root}`);
  return { root, rel };
}

function serveDir(root) {
  const prefix = root.endsWith(sep) ? root : root + sep;
  return new Promise(res => {
    const server = createServer((req, resp) => {
      const urlPath = new URL(req.url, 'http://x').pathname;
      let p;
      try { p = join(root, decodeURIComponent(urlPath)); } catch { p = null; }
      if (!p || !p.startsWith(prefix) ||!existsSync(p) || statSync(p).isDirectory()) {
        if (urlPath !== '/favicon.ico') errors.push(`${safari?.tag || '[safari]'}: 404 ${req.url}`);
        resp.writeHead(404); resp.end(); return;
      }
      const size = statSync(p).size;
      const type = TYPES[extname(p).toLowerCase()] || 'application/octet-stream';
      const range = req.headers.range && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range.trim());
      if (range && (range[1] || range[2])) { // videos need range requests in Safari
        let start, end;
        if (range[1] === '') { start = Math.max(0, size - Number(range[2])); end = size - 1; } // suffix: the last N bytes
        else { start = Number(range[1]); end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1; }
        if (start >= size || start > end) { resp.writeHead(416, { 'Content-Range': `bytes */${size}` }); resp.end(); return; }
        resp.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
        resp.end(readFileSync(p).subarray(start, end + 1));
      } else {
        resp.writeHead(200, { 'Content-Type': type, 'Content-Length': size, 'Accept-Ranges': 'bytes' });
        resp.end(readFileSync(p));
      }
    });
    server.listen(0, '127.0.0.1', () => res(server));
  });
}

async function wd(method, path, body) {
  const r = await fetch(safari.base + path, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (j.value && j.value.error) throw new Error(`${j.value.error}: ${j.value.message}`);
  return j.value;
}

// A port the OS says is free right now, so two queued runs never share a driver port.
function freePort() {
  return new Promise((res, rej) => {
    const s = createServer();
    s.once('error', rej);
    s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => res(port)); });
  });
}

async function safariStart() {
  if (safari) return safari;
  const port = await freePort();
  const proc = spawn('safaridriver', ['-p', String(port)], { stdio: 'ignore' });
  driver = proc;
  let exited = null;
  proc.on('exit', code => { exited = code ?? 'signal'; });
  proc.on('error', e => { exited = e.message; });
  safari = { proc, base: `http://127.0.0.1:${port}` };
  let up = false;
  for (let i = 0; i < 50 && exited === null; i++) { try { await fetch(safari.base + '/status'); up = true; break; } catch { await sleep(200); } }
  if (!up) throw new Error(`safaridriver did not start on port ${port}${exited !== null ? ` (exited: ${exited})` : ''}`);
  const started = Date.now();
  const deadline = started + 15 * 60000;
  let hinted = false;
  for (;;) {
    try {
      const v = await wd('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'safari' } } });
      safari.sid = v.sessionId;
      break;
    } catch (e) {
      if (/already paired/.test(e.message) && Date.now() < deadline) {
        console.log('Safari is busy with another run; waiting');
        if (!hinted && Date.now() - started > 60000) {
          hinted = true;
          console.log('hint: if no other shot.mjs run is active, a stale safaridriver is holding Safari. Stop it with: pkill safaridriver');
        }
        await sleep(10000);
        continue;
      }
      throw new Error('safari: ' + e.message + (/remote automation/i.test(e.message) ? ' (turn on Safari > Settings > Developer > Allow remote automation)' : ''));
    }
  }
  if (localPath) {
    const { root, rel } = serveRoot();
    safari.server = await serveDir(root);
    const path = rel.split(sep).map(encodeURIComponent).join('/');
    safari.origin = `http://127.0.0.1:${safari.server.address().port}/${path}${targetSearch}`;
  }
  return safari;
}

async function safariStop() {
  const s = safari;
  if (!s) return;
  safari = null;
  if (s.sid) { try { await fetch(`${s.base}/session/${s.sid}`, { method: 'DELETE' }); } catch {} }
  s.proc.kill();
  driver = null;
  if (s.server) s.server.close();
}

async function safariViewport(width, height) {
  const s = `/session/${safari.sid}`;
  await wd('POST', `${s}/window/rect`, { width, height });
  const inner = await wd('POST', `${s}/execute/sync`, { script: 'return [innerWidth, innerHeight]', args: [] });
  await wd('POST', `${s}/window/rect`, { width: width + (width - inner[0]), height: height + (height - inner[1]) });
  const got = await wd('POST', `${s}/execute/sync`, { script: 'return [innerWidth, innerHeight]', args: [] });
  if (got[0] !== width || got[1] !== height) note(`Safari viewport is ${got[0]}x${got[1]}, not ${width}x${height} (window size limits)`);
  return got;
}

async function shootSafari(width, height) {
  if (opts.reduced) note('--reduced is skipped in Safari (WebDriver cannot set it)');
  if (opts.full) note('--full is skipped in Safari');
  await safariStart();
  const s = `/session/${safari.sid}`;
  const base = safari.origin || target.split('#')[0];
  for (const state of states) {
    const [w, h] = await safariViewport(width, height);
    const tag = `${w}x${h}${state ? ' ' + state : ''} [safari]`;
    safari.tag = tag;
    // Through about:blank, so a hash-only change is a fresh load, not a same-document jump.
    await wd('POST', `${s}/url`, { url: 'about:blank' });
    await wd('POST', `${s}/url`, { url: base + (state ? hashOf(state) : targetHash) });
    await wd('POST', `${s}/execute/async`, { script: 'const done = arguments[0]; window.__shotErrors = []; addEventListener("error", e => window.__shotErrors.push(String(e.message))); document.fonts.ready.then(() => done(true));', args: [] });
    await sleep(wait);
    const snap = async file => {
      const b64 = await wd('GET', `${s}/screenshot`);
      writeFileSync(file, Buffer.from(b64, 'base64'));
      console.log('saved', file, '[safari]');
    };
    for (const stop of stops) {
      if (stop !== null) {
        await wd('POST', `${s}/execute/sync`, { script: 'document.documentElement.style.scrollBehavior = "auto"; window.scrollTo(0, arguments[0] * innerHeight);', args: [stop] });
        await sleep(700);
      }
      await snap(nameFor(width, height, state, stop, '-safari'));
    }
    if (soakMin) {
      console.log(`soaking ${tag} for ${soakMin} min (minimize and restore in cycles)`);
      const end = Date.now() + soakMin * 60000;
      let hidden = false;
      while (Date.now() < end) {
        if (hidden) await safariViewport(width, height); else await wd('POST', `${s}/window/minimize`);
        hidden = !hidden;
        await sleep(Math.min(hidden ? 2 * 60000 : 8 * 60000, Math.max(0, end - Date.now())));
      }
      if (hidden) await safariViewport(width, height);
      await sleep(1500);
      await snap(nameFor(width, height, state, stops[stops.length - 1], '-safari-soak'));
    }
    const pageErrors = await wd('POST', `${s}/execute/sync`, { script: 'return window.__shotErrors || []', args: [] });
    for (const e of pageErrors) errors.push(`${tag}: ${e}`);
  }
}

// ---------- Cleanup on interrupt ----------
// A killed run must not leave safaridriver holding Safari, or every later run waits 15 minutes and fails.
let stopping = false;
for (const [sig, code] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]]) {
  process.on(sig, async () => {
    if (stopping) return;
    stopping = true;
    console.error(`\n${sig}: stopping`);
    await Promise.race([safariStop(), sleep(5000)]);
    for (const b of Object.values(engines)) b.close().catch(() => {});
    process.exit(code);
  });
}
process.on('exit', () => { if (driver) driver.kill(); }); // last resort: kill the driver synchronously

// ---------- Run ----------
try {
  for (const [width, height] of sizes) {
    const engine = opts.engine || (width <= 600 ? 'webkit' : 'chromium');
    if (engine === 'safari') await shootSafari(width, height);
    else await shootPlaywright(engine, width, height);
  }
} finally {
  for (const b of Object.values(engines)) await b.close();
  await safariStop();
  const header = `== ${new Date().toISOString()} shot.mjs ${args.join(' ')}`;
  const lines = [...notes.map(n => 'note: ' + n), ...errors];
  appendFileSync(`${out}/errors.txt`, header + '\n' + (lines.length ? lines.join('\n') : '(no errors)') + '\n\n');
}
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no console errors');
