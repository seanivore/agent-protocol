// shot.mjs — screenshot a page at exact sizes, in the engine that matches the device.
//
// Usage:
//   node ~/.agents/tools/shot.mjs <html file or URL> <out dir> [options]
//
// Options:
//   --sizes 1440x900,390x844   viewports to shoot (default shown)
//   --states ",#ai"        comma-separated URL hashes; an empty item means no hash (default: one, no hash)
//   --scroll 0,0.5,1           scroll stops, in viewport heights; one shot per stop (default: none)
//   --full                     full-page shots (ignored when --scroll is given)
//   --reduced                  also shoot every view with prefers-reduced-motion: reduce
//   --engine chromium|webkit   force one engine (default: webkit for widths <= 600, chromium above)
//   --wait 1800                ms to settle after load and fonts (default 1800); scroll stops settle 700 ms
//   --dpr 1                    device pixel ratio (default 1, which keeps files small for review)
//
// Files are named <w>x<h>[-<state>][-s<stop>][-reduced].png. Console errors, page errors, and
// failed requests print at the end and go to <out dir>/errors.txt.
//
// Install once (survives restarts; never install Playwright in a session scratchpad):
//   npm ci --prefix ~/.agents/tools && npx --prefix ~/.agents/tools playwright install chromium webkit

import { chromium, webkit } from 'playwright';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const positional = [];
const opts = { sizes: '1440x900,390x844', states: '', scroll: '', wait: '1800', dpr: '1' };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (!a.startsWith('--')) { positional.push(a); continue; }
  const key = a.slice(2);
  if (key === 'full' || key === 'reduced') { opts[key] = true; continue; }
  if (!['sizes', 'states', 'scroll', 'engine', 'wait', 'dpr'].includes(key)) { console.error('unknown option --' + key); process.exit(2); }
  opts[key] = args[++i] ?? '';
}
const [target, out] = positional;
if (!target || !out) {
  console.error('usage: node shot.mjs <html|url> <outdir> [--sizes 1440x900,390x844] [--states ",#ai"] [--scroll 0,0.5,1] [--full] [--reduced] [--engine chromium|webkit] [--wait 1800] [--dpr 1]');
  process.exit(2);
}
mkdirSync(out, { recursive: true });

const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(resolve(target)).href;
if (!/^https?:/.test(url) && !existsSync(new URL(url))) { console.error('not found:', target); process.exit(2); }

const sizes = opts.sizes.split(',').map(s => s.trim()).filter(Boolean).map(s => s.split('x').map(Number));
const states = opts.states.split(',').map(s => s.trim());
const stops = opts.scroll ? opts.scroll.split(',').map(Number) : [null];
const motions = opts.reduced ? ['no-preference', 'reduce'] : ['no-preference'];
const wait = Number(opts.wait);
const dpr = Number(opts.dpr);

const engines = {};
async function engineFor(width) {
  const name = opts.engine || (width <= 600 ? 'webkit' : 'chromium');
  if (!['webkit', 'chromium'].includes(name)) { console.error('--engine must be chromium or webkit'); process.exit(2); }
  if (!engines[name]) engines[name] = await (name === 'webkit' ? webkit : chromium).launch();
  return { name, browser: engines[name] };
}

const errors = [];
const slug = s => s.replace(/^#/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');

for (const [width, height] of sizes) {
  const { name: engine, browser } = await engineFor(width);
  const phone = width <= 600;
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
      const hash = state && !state.startsWith('#') ? '#' + state : state;
      await page.goto((hash ? url.split('#')[0] : url) + hash, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(wait);
      for (const stop of stops) {
        if (stop !== null) {
          await page.evaluate(y => { document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, y * innerHeight); }, stop);
          await page.waitForTimeout(700);
        }
        const file = `${out}/${width}x${height}${state ? '-' + slug(state) : ''}${stop !== null ? '-s' + stop : ''}${motion === 'reduce' ? '-reduced' : ''}.png`;
        await page.screenshot({ path: file, fullPage: stop === null && !!opts.full });
        console.log('saved', file, `[${engine}]`);
      }
      await ctx.close();
    }
  }
}
for (const b of Object.values(engines)) await b.close();
writeFileSync(`${out}/errors.txt`, errors.join('\n') + (errors.length ? '\n' : ''));
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no console errors');
