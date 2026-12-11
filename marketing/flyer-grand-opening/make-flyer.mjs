// Grand Opening promo flyers (Instagram Feed 1080×1350, Story/WA Story 1080×1920).
// Uses ONLY real screenshots of the Digital Wedding Invitation demo "contoh-maroon-klasik"
// (fictional couple Rizky & Aulia, fictional guest "Bapak Ahmad & Keluarga") captured by
// capture-demo.mjs, plus the brand tokens/fonts of the landing page.
// No florals/ornament PNGs (commercial licence not yet confirmed) — ornaments are drawn in CSS.
// Run from the project root:  node marketing/flyer-grand-opening/make-flyer.mjs
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const b64 = (p, type) => `data:${type};base64,${readFileSync(here(p)).toString('base64')}`;
const font = (pkg, f) => b64(`../../node_modules/@fontsource/${pkg}/files/${f}`, 'font/woff2');
// Real screenshots of the demo invitation (fictional couple Rizky & Aulia), see capture-demo.mjs.
const shot = (name) => b64(`./screenshots-demo/${name}.png`, 'image/png');

/* ------------------------------------------------------------ promo content
 * Prices: final (owner, 12 Des 2026). Product: Digital Wedding Invitation (Basic / Premium),
 * NOT the Wedding Experience packages (Essential etc.) of the landing page.
 * Features: ../../WebSite/nadhewedd-client/docs/PAKET-BASIC-VS-PREMIUM.md + src/lib/template.ts.
 * Left out on purpose: music (no royalty-free track in the engine yet), gallery (not built),
 * revisions / active period (still proposals), "3 tema" (sage is green, off-brand for this flyer). */
const promo = {
  headlineTop: 'Grand Opening',
  headlineBottom: 'Promo',
  sub: 'Rayakan hari bahagiamu dengan undangan digital yang elegan, personal, dan praktis.',
  discount: 'Hemat hingga Rp100.000',
  discountNote: 'untuk 100 pemesan pertama',
  basic: {
    name: 'Basic', normal: 'Rp149.000', promo: 'Rp100.000', save: 'Hemat Rp49.000',
    features: ['Sampul nama tamu', 'Profil mempelai & info acara', 'Hitung mundur', 'RSVP & ucapan', 'Google Maps', 'Amplop transfer'],
  },
  premium: {
    name: 'Premium', normal: 'Rp399.000', promo: 'Rp299.000', save: 'Hemat Rp100.000',
    includes: 'Semua fitur Basic, plus:',
    features: ['Kisah cinta', 'Ornamen bunga bergerak', 'Rute dari lokasi tamu', 'QRIS di amplop digital'],
  },
  footnote: 'Harga per acara · Digital Wedding Invitation · S&K berlaku',
  cta: 'Konsultasi Gratis',
  wa: '0852 1513 7709',
  web: 'www.nadhewedd.com',
};

const S = {
  sampul: shot('demo-01-sampul'),
  acara: shot('demo-04-acara'),
  countdown: shot('demo-05-countdown'),
  rsvp: shot('demo-06-rsvp'),
};

const waIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2Zm-3.1 4.6c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.6.7c-.1.2-.1.3 0 .5a6.6 6.6 0 0 0 3.2 2.8c.2.1.4.1.5-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .5-.2 1.5-1.2 2-.9.4-2 .4-4.3-.8a9.4 9.4 0 0 1-3.6-3.9c-.7-1.4-.4-2.6.2-3.3.3-.4.6-.5.9-.5Z"/></svg>`;
const globeIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.4 5.2 3.4 8.5s-1 6.1-3.4 8.5c-2.4-2.4-3.4-5.2-3.4-8.5s1-6.1 3.4-8.5Z"/></svg>`;
const check = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>`;

const base = `
@font-face{font-family:'Playfair Display';font-weight:400;src:url(${font('playfair-display', 'playfair-display-latin-400-normal.woff2')})}
@font-face{font-family:'Playfair Display';font-weight:500;src:url(${font('playfair-display', 'playfair-display-latin-500-normal.woff2')})}
@font-face{font-family:'Playfair Display';font-style:italic;font-weight:400;src:url(${font('playfair-display', 'playfair-display-latin-400-italic.woff2')})}
@font-face{font-family:'Poppins';font-weight:400;src:url(${font('poppins', 'poppins-latin-400-normal.woff2')})}
@font-face{font-family:'Poppins';font-weight:500;src:url(${font('poppins', 'poppins-latin-500-normal.woff2')})}
@font-face{font-family:'Poppins';font-weight:600;src:url(${font('poppins', 'poppins-latin-600-normal.woff2')})}
@font-face{font-family:'Allura';font-weight:400;src:url(${font('allura', 'allura-latin-400-normal.woff2')})}
:root{--maroon:#7a1b1b;--maroon-deep:#5e1414;--maroon-soft:#ab4545;--gold:#d4af37;--gold-deep:#8a6a22;--champagne:#ebd3a1;--cream:#fff7eb;--ivory:#fffbf4;--sand:#f6ecdc;--beige:#eadcc6;--ink:#4a2925;--warm:#7a6d60}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:var(--cream)}
body{position:relative;overflow:hidden;font-family:Poppins;color:var(--ink);-webkit-font-smoothing:antialiased;
  background:radial-gradient(90% 38% at 50% 0%,rgb(255 253 248/.9),transparent 70%),radial-gradient(90% 40% at 50% 100%,rgb(234 220 198/.55),transparent 72%),var(--cream)}
.frame{position:absolute;inset:28px;border:1.5px solid rgb(212 175 55/.55);pointer-events:none;z-index:5}
.frame::after{content:'';position:absolute;inset:8px;border:1px solid rgb(212 175 55/.28)}
.eyebrow{font-weight:500;text-transform:uppercase;letter-spacing:.32em}
.wm{display:flex;flex-direction:column;align-items:center;line-height:1}
.wm b{font:400 46px/1 'Playfair Display';color:var(--maroon);letter-spacing:.01em}
.wm b i{font-style:italic}
.wm span{margin-top:10px;font-size:13px;font-weight:500;letter-spacing:.34em;text-transform:uppercase;color:var(--gold-deep)}
.rule{display:flex;align-items:center;justify-content:center;gap:14px;color:var(--gold)}
.rule::before,.rule::after{content:'';height:1px;width:110px;background:linear-gradient(90deg,transparent,currentColor)}
.rule::after{background:linear-gradient(270deg,transparent,currentColor)}
.rule i{width:9px;height:9px;transform:rotate(45deg);border:1.5px solid currentColor}
h1{font-family:'Playfair Display';font-weight:400;color:var(--maroon);text-align:center;line-height:1}
h1 em{display:block;font-style:italic;color:var(--gold-deep)}
.sub{text-align:center;color:var(--warm);line-height:1.5}
.phone{position:absolute;border-radius:44px;background:var(--ink);padding:7px;box-shadow:0 40px 60px -34px rgb(74 41 37/.8),0 0 0 1px rgb(212 175 55/.35)}
.phone .scr{position:relative;overflow:hidden;border-radius:37px;background:var(--cream)}
.phone img{display:block;width:100%;height:auto}
.phone .scr::after{content:'';position:absolute;left:50%;top:11px;width:30%;height:18px;transform:translateX(-50%);border-radius:99px;background:rgb(74 41 37/.92)}
.disc{background:var(--maroon);color:var(--ivory);text-align:center;
  background-image:radial-gradient(90% 70% at 50% 0%,rgb(171 69 69/.35),transparent 70%),radial-gradient(80% 60% at 50% 100%,rgb(60 8 8/.35),transparent 70%)}
.disc .big{font-family:'Playfair Display';color:var(--ivory);line-height:1;font-variant-numeric:lining-nums}
.disc .note{color:var(--champagne);font-weight:500;text-transform:uppercase;letter-spacing:.22em}
.card{position:relative;border:1.5px solid rgb(212 175 55/.5);background:rgb(255 251 244/.85);box-shadow:0 22px 40px -30px rgb(74 41 37/.5)}
.card::after{content:'';position:absolute;inset:6px;border:1px solid rgb(212 175 55/.22);pointer-events:none;border-radius:inherit}
.card.feat{background:var(--maroon);border-color:rgb(235 211 161/.6);color:var(--ivory);
  background-image:radial-gradient(90% 60% at 50% 0%,rgb(171 69 69/.3),transparent 70%)}
.card.feat::after{border-color:rgb(235 211 161/.25)}
.pname{font-family:'Playfair Display';color:var(--maroon)}
.feat .pname{color:var(--ivory)}
.tag{font-weight:600;text-transform:uppercase;letter-spacing:.2em;color:var(--gold-deep)}
.feat .tag{color:var(--champagne)}
.was{color:var(--warm);text-decoration:line-through;text-decoration-color:var(--maroon-soft);text-decoration-thickness:2px}
.feat .was{color:rgb(255 251 244/.7);text-decoration-color:var(--champagne)}
.now{font-family:'Playfair Display';font-weight:500;color:var(--maroon);line-height:1;letter-spacing:-.01em;font-variant-numeric:lining-nums}
.feat .now{color:var(--champagne)}
.flist{list-style:none;display:grid}
.flist li{display:flex;align-items:center;gap:8px;color:rgb(255 251 244/.92)}
.flist svg{flex:none;color:var(--champagne)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:14px;border-radius:999px;font-weight:500;text-transform:uppercase;letter-spacing:.16em;white-space:nowrap}
.btn-gold{background:var(--champagne);color:var(--maroon-deep);box-shadow:0 18px 30px -18px rgb(0 0 0/.6)}
.btn-maroon{background:var(--maroon);color:var(--ivory);box-shadow:0 18px 30px -18px rgb(94 20 20/.9)}
.foot{color:var(--warm);text-align:center;letter-spacing:.04em}
.save{display:inline-block;border-radius:99px;font-weight:600;letter-spacing:.06em;background:rgb(235 211 161/.45);color:var(--gold-deep)}
.feat .save{background:rgb(235 211 161/.16);color:var(--champagne)}
.bline{color:var(--warm);line-height:1.5}
.inc{color:var(--champagne);font-weight:500}
`;

const phone = (src, w, style) =>
  `<div class="phone" style="width:${w}px;${style}"><div class="scr"><img src="${src}" alt=""></div></div>`;

/* ------------------------------------------------------------------ FEED */
const feed = `<!doctype html><html><head><meta charset="utf-8"><style>${base}
body{width:1080px;height:1350px}
.top{position:absolute;top:78px;left:0;right:0;display:flex;flex-direction:column;align-items:center}
h1{margin-top:34px;font-size:88px}
h1 em{font-size:76px;margin-top:2px}
.sub{margin:22px auto 0;width:720px;font-size:22px}
.stage{position:absolute;left:70px;top:486px;width:460px;height:600px}
.right{position:absolute;right:76px;top:478px;width:470px;display:flex;flex-direction:column;gap:16px}
.disc{border-radius:22px;padding:20px 16px 18px}
.disc .big{font-size:39px;white-space:nowrap}
.disc .note{margin-top:10px;font-size:13px}
.card{border-radius:22px;padding:20px 24px}
.row{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
.pname{font-size:32px;line-height:1}
.tag{font-size:11px;margin-bottom:8px}
.was{font-size:19px}
.now{font-size:48px;margin-top:4px}
.prices{text-align:right}
.flist{margin-top:8px;grid-template-columns:1fr 1.2fr;gap:8px 12px;font-size:14.5px}
.sep{margin-top:14px;padding-top:12px;border-top:1px solid rgb(212 175 55/.3)}
.feat .sep{border-top-color:rgb(235 211 161/.25)}
.inc{font-size:13.5px}
.bline{font-size:13.5px}
.save{margin-top:8px;padding:4px 12px;font-size:12px}
.flist svg{width:16px;height:16px}
.bottom{position:absolute;left:0;right:0;bottom:62px;display:flex;flex-direction:column;align-items:center}
.ctas{display:flex;align-items:center;gap:26px}
.btn{height:72px;padding:0 38px;font-size:18px}
.btn svg{width:26px;height:26px}
.web{display:flex;align-items:center;gap:10px;font:500 22px Poppins;color:var(--maroon);letter-spacing:.04em}
.web svg{width:24px;height:24px;color:var(--gold-deep)}
.foot{margin-top:16px;font-size:13px}
</style></head><body><div class="frame"></div>
<div class="top">
  <div class="wm"><b>Nadhe<i>Wedd</i></b><span>by NadheStudio</span></div>
  <h1>${promo.headlineTop}<em>${promo.headlineBottom}</em></h1>
  <p class="sub">${promo.sub}</p>
</div>
<div class="stage">
  ${phone(S.acara, 232, 'left:0;top:44px;transform:rotate(-6deg)')}
  ${phone(S.sampul, 252, 'left:190px;top:0;z-index:2')}
</div>
<div class="right">
  <div class="disc"><div class="big">${promo.discount}</div><div class="note">${promo.discountNote}</div></div>
  <div class="card"><div class="row">
    <div><div class="tag">Undangan Digital</div><div class="pname">${promo.basic.name}</div><div class="save">${promo.basic.save}</div></div>
    <div class="prices"><div class="was">${promo.basic.normal}</div><div class="now">${promo.basic.promo}</div></div>
  </div>
  <div class="sep bline">${promo.basic.features.join(' · ')}</div></div>
  <div class="card feat"><div class="row">
    <div><div class="tag">Undangan Digital</div><div class="pname">${promo.premium.name}</div><div class="save">${promo.premium.save}</div></div>
    <div class="prices"><div class="was">${promo.premium.normal}</div><div class="now">${promo.premium.promo}</div></div>
  </div>
  <div class="sep"><div class="inc">${promo.premium.includes}</div>
  <ul class="flist">${promo.premium.features.map((f) => `<li>${check}${f}</li>`).join('')}</ul></div></div>
</div>
<div class="bottom">
  <div class="ctas">
    <span class="btn btn-maroon">${waIcon}${promo.cta} · ${promo.wa}</span>
  </div>
  <div class="web" style="margin-top:22px">${globeIcon}Kunjungi ${promo.web}</div>
  <div class="foot">${promo.footnote}</div>
</div>
</body></html>`;

/* ----------------------------------------------------------------- STORY */
const story = `<!doctype html><html><head><meta charset="utf-8"><style>${base}
body{width:1080px;height:1920px}
.top{position:absolute;top:150px;left:0;right:0;display:flex;flex-direction:column;align-items:center}
h1{margin-top:36px;font-size:98px}
h1 em{font-size:86px;margin-top:4px}
.sub{margin:24px auto 0;width:760px;font-size:25px}
.stage{position:absolute;left:0;right:0;top:612px;height:570px}
.disc{position:absolute;left:50%;top:1112px;transform:translateX(-50%);z-index:4;border-radius:999px;padding:20px 56px;white-space:nowrap;box-shadow:0 26px 40px -24px rgb(60 8 8/.8);outline:1.5px solid rgb(235 211 161/.6);outline-offset:-8px}
.disc .big{font-size:44px}
.disc .note{margin-top:8px;font-size:14px}
.lower{position:absolute;left:90px;right:90px;top:1262px;display:flex;flex-direction:column;align-items:center}
.cards{width:100%;display:grid;grid-template-columns:1fr 1.3fr;gap:22px}
.card{border-radius:26px;padding:24px 26px;text-align:center;display:flex;flex-direction:column;justify-content:center}
.pname{font-size:34px;line-height:1}
.tag{font-size:11.5px;margin-bottom:10px}
.was{margin-top:12px;font-size:20px}
.now{margin-top:6px;font-size:52px}
.chips{margin-top:12px;font-size:13.5px;line-height:1.55;color:rgb(255 251 244/.88)}
.card .bline{color:var(--warm)}
.save{margin-top:10px;padding:5px 14px;font-size:12.5px}
.foot{margin-top:16px;font-size:13px}
.btn{margin-top:26px;height:76px;padding:0 44px;font-size:19px}
.btn svg{width:28px;height:28px}
.web{margin-top:18px;display:flex;align-items:center;gap:10px;font:500 23px Poppins;color:var(--maroon);letter-spacing:.04em}
.web svg{width:24px;height:24px;color:var(--gold-deep)}
</style></head><body><div class="frame"></div>
<div class="top">
  <div class="wm"><b>Nadhe<i>Wedd</i></b><span>by NadheStudio</span></div>
  <h1>${promo.headlineTop}<em>${promo.headlineBottom}</em></h1>
  <p class="sub">${promo.sub}</p>
</div>
<div class="stage">
  ${phone(S.countdown, 214, 'left:150px;top:60px;transform:rotate(-7deg)')}
  ${phone(S.rsvp, 214, 'right:150px;top:60px;transform:rotate(7deg)')}
  ${phone(S.sampul, 250, 'left:50%;top:0;margin-left:-125px;z-index:2')}
</div>
<div class="disc"><div class="big">${promo.discount}</div><div class="note">${promo.discountNote}</div></div>
<div class="lower">
<div class="cards">
  <div class="card"><div class="tag">Undangan Digital</div><div class="pname">${promo.basic.name}</div>
    <div class="was">${promo.basic.normal}</div><div class="now">${promo.basic.promo}</div>
    <div><span class="save">${promo.basic.save}</span></div>
    <div class="chips bline">${promo.basic.features.join(' · ')}</div></div>
  <div class="card feat"><div class="tag">Undangan Digital</div><div class="pname">${promo.premium.name}</div>
    <div class="was">${promo.premium.normal}</div><div class="now">${promo.premium.promo}</div>
    <div><span class="save">${promo.premium.save}</span></div>
    <div class="chips"><span class="inc">${promo.premium.includes}</span><br>${promo.premium.features.join(' · ')}</div></div>
</div>
<div class="foot">${promo.footnote}</div>
<span class="btn btn-maroon">${waIcon}${promo.cta} · ${promo.wa}</span>
<div class="web">${globeIcon}Kunjungi ${promo.web}</div>
</div>
</body></html>`;

const out = here('./output/');
mkdirSync(out, { recursive: true });
writeFileSync(`${out}feed.html`, feed);
writeFileSync(`${out}story.html`, story);

const browser = await chromium.launch({ channel: 'chrome' });
for (const [name, html, w, h] of [
  ['NadheWedd-GrandOpening-Feed-1080x1350', feed, 1080, 1350],
  ['NadheWedd-GrandOpening-Story-1080x1920', story, 1080, 1920],
]) {
  for (const scale of [1, 2]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const suffix = scale === 1 ? '' : '@2x';
    await page.screenshot({ path: `${out}${name}${suffix}.png` });
    await page.close();
  }
}
await browser.close();
console.log('done →', out);
