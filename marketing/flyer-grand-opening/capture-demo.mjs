// Captures REAL screenshots of the NadheWedd invitation demo "contoh-maroon-klasik"
// (fictional couple Rizky & Aulia, fictional guest "Bapak Ahmad & Keluarga", mock backend).
// Source: ../../WebSite/nadhewedd-client — served read-only from its existing dist/:
//   cd "<IT PROJECT>/WebSite/nadhewedd-client" && npx vite preview --port 4599 --strictPort
// Then, from the landing-page root:  node marketing/flyer-grand-opening/capture-demo.mjs
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('./screenshots-demo/', import.meta.url));
mkdirSync(out, { recursive: true });
const URL_ = 'http://localhost:4599/contoh-maroon-klasik/?to=Bapak+Ahmad+%26+Keluarga';

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await page.goto(URL_, { waitUntil: 'networkidle' });
await page.waitForTimeout(3000);
await page.screenshot({ path: `${out}demo-01-sampul.png` });

await page.getByRole('button', { name: /buka undangan/i }).click();
await page.waitForTimeout(3000);
await page.screenshot({ path: `${out}demo-02-hero.png` });

// Scroll each section's heading into place, let the reveal animation finish, capture.
const shots = [
  ['couple-title', 'demo-03-mempelai', 70],
  ['events-title', 'demo-04-acara', 140],
  ['countdown-title', 'demo-05-countdown', 150],
  ['rsvp-title', 'demo-06-rsvp', 140],
  ['wishes-title', 'demo-07-ucapan', 140],
];
for (const [id, name, offset] of shots) {
  await page.evaluate(([id, offset]) => {
    const el = document.getElementById(id);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'instant' });
  }, [id, offset]);
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `${out}${name}.png` });
}
await browser.close();
console.log('captured →', out);
