/* Regenerates the two derived images in images/:
 *
 *   og-image.png         1200x630  social sharing card
 *   apple-touch-icon.png  180x180  iOS home-screen icon
 *
 * Everything else in images/ is real photography and is left alone.
 *
 * Usage:  npx playwright@1 install chromium   (once, if needed)
 *         node tools/generate-images.js
 */

const path = require('path');
const fs = require('fs');

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  ({ chromium } = require(path.join(process.env.PW_ROOT || '/opt/node22/lib/node_modules', 'playwright')));
}

const OUT = path.join(__dirname, '..', 'images');
const BRAND = '#1c5fd4';

const card = `
<style>
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; display: flex; flex-direction: column;
    justify-content: center; gap: 26px; padding: 84px;
    background: linear-gradient(135deg, #0e1723 0%, #0a0d12 100%);
    color: #fff; font-family: -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  }
  .brand { display: flex; align-items: center; gap: 16px; }
  .brand svg { width: 52px; height: 52px; }
  .brand span { font-size: 34px; letter-spacing: -.02em; }
  .brand strong { color: #6fa2f5; }
  h1 { font-size: 68px; line-height: 1.12; letter-spacing: -.02em; max-width: 17ch; }
  p { font-size: 29px; color: rgba(255,255,255,.72); }
  .rule { flex: none; width: 96px; height: 6px; background: ${BRAND}; border-radius: 3px; }
  .svcs { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 8px; }
  .svcs em {
    font-style: normal; font-size: 21px; padding: 10px 20px;
    border: 1px solid rgba(255,255,255,.24); border-radius: 999px;
    color: rgba(255,255,255,.85);
  }
</style>
<div class="brand">
  <svg viewBox="0 0 32 32">
    <rect x="4" y="9" width="11" height="19" rx="1" fill="#fff"/>
    <rect x="17" y="3" width="11" height="25" rx="1" fill="#fff"/>
  </svg>
  <span>Building<strong>Tech</strong> Pros</span>
</div>
<div class="rule"></div>
<h1>Security Systems &amp; Building Technology for NYC Properties</h1>
<p>Surveillance &middot; Access Control &middot; Intercoms &middot; Door Hardware</p>
<div class="svcs"><em>Property Managers</em><em>Building Owners</em><em>Managing Agents</em><em>Retail</em></div>
`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();

  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(card);
  await page.screenshot({ path: path.join(OUT, 'og-image.png') });
  await page.close();

  const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
  const svg = fs.readFileSync(path.join(__dirname, '..', 'favicon.svg'), 'utf8');
  await icon.setContent(`<style>*{margin:0}body{width:180px;height:180px}svg{width:180px;height:180px}</style>${svg}`);
  await icon.screenshot({ path: path.join(OUT, 'apple-touch-icon.png') });
  await icon.close();

  await browser.close();
  console.log('Wrote images/og-image.png and images/apple-touch-icon.png');
})();
