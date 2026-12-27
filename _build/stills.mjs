// npm run stills: renders img/map/*.webp, the pictures of the map that the page shows before the live one is ready.
// Run it after any visible change to studio/index.html, and it updates the numbers in index.html too.
// The camera sits closer or farther depending on the window's shape, so there's one still per distance; the page uses the nearest.
import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('..'), out = path.join(root, 'img/map'), T = { html: 'text/html', js: 'text/javascript', jpg: 'image/jpeg', webp: 'image/webp', mp4: 'video/mp4' };
const srv = http.createServer((q, s) => { const f = path.join(root, path.normalize(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, b) => { s.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f).slice(1)] || 'application/octet-stream' }); s.end(b); }); }).listen(0, '127.0.0.1');
await new Promise(r => srv.on('listening', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal'] });
const SETS = [{ k: 'w', q: '', dists: [180, 203, 228, 256, 290, 440], widths: [1300, 2300] }, { k: 'p', q: '&quality=low', dists: [168, 186, 209, 235], widths: [900] }], table = {}; let soft = '';
fs.mkdirSync(out, { recursive: true });
for (const S of SETS) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }); page.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
  await page.goto(`http://127.0.0.1:${srv.address().port}/studio/index.html?embed=1&bg=none&still=1&top=391${S.q}`); await page.waitForFunction(() => window.stillAt); await page.evaluate(() => window.ready);
  table[S.k] = [];
  for (const d of S.dists) {
    // how tall to draw it so the map itself comes out a little wider than the largest picture
    const probe = await page.evaluate(([d]) => window.stillAt(d, 600), [d]), h = Math.round(600 * S.widths.at(-1) * 1.25 / probe.w);
    const r = await page.evaluate(([d, h]) => window.stillAt(d, h), [d, Math.min(h, 4000)]); if (r.touches) { console.error('the map runs off the picture at', d); process.exitCode = 1; }
    for (const w of S.widths) {
      const b64 = await page.evaluate(async ([png, w]) => { const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode(); const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * im.height / im.width); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/webp', w > 2000 ? .74 : w > 1000 ? .82 : w > 300 ? .74 : .5).split(',')[1]; }, [r.png, w]);
      const f = `${S.k}${d}-${w}.webp`; fs.writeFileSync(path.join(out, f), Buffer.from(b64, 'base64')); console.log(f, Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB');
    }
    if (S.k === 'w' && d === 228) {   // the tiny soft one that sits inside index.html
      soft = await page.evaluate(async png => { const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode(); const c = document.createElement('canvas'); c.width = 180; c.height = Math.round(180 * im.height / im.width); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/webp', .5); }, r.png);
    }
    table[S.k].push([d, ...r.box.map(v => +v.toFixed(5))]);
  }
  await page.close();
}
await browser.close(); srv.close();
// and the numbers and the soft picture, straight into the page
const page = path.join(root, 'index.html'); let html = fs.readFileSync(page, 'utf8');
html = html.replace(/const STILLS = \{.*?\};/, 'const STILLS = ' + JSON.stringify(table) + ';').replace(/(id="mapStill" style="background: url\()[^)]*\)/, (_, a) => a + soft + ')');
fs.writeFileSync(page, html); console.log('index.html updated; soft picture', soft.length, 'bytes');
