// 디자인 원본의 선 아이콘을 검은 선 PNG 세 장(1·2·3배)으로 찍어 assets/icons 에 둔다.
// 앱은 src/common/components/Icon.tsx 가 tintColor 로 테마 색을 입힌다 — SVG 라이브러리를 넣지 않기 위해서다.
//
// 사용: E2E_CHROMIUM=<크롬 실행 파일> node scripts/make-icons.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const BOX = 24;
const OUTPUT_DIR = path.join(__dirname, '../assets/icons');

// 디자인 원본(design/source/*.dc.html)의 <svg> 안쪽 도형과 선 굵기 그대로다
const ICONS = {
  'chevron-left': { strokeWidth: 2, shapes: '<path d="M15 6l-6 6 6 6"/>' },
  'chevron-right': { strokeWidth: 2, shapes: '<path d="M9 6l6 6-6 6"/>' },
  'chevron-down': { strokeWidth: 2, shapes: '<path d="M6 9l6 6 6-6"/>' },
  close: { strokeWidth: 2, shapes: '<path d="M6 6l12 12M18 6L6 18"/>' },
  check: { strokeWidth: 2.2, shapes: '<path d="M5 12l5 5 9-10"/>' },
  settings: {
    strokeWidth: 1.8,
    shapes:
      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  },
  edit: { strokeWidth: 1.8, shapes: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13 7l4 4"/>' },
  camera: {
    strokeWidth: 1.8,
    shapes:
      '<path d="M9.5 5H14.5l1.5 2H20a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4z"/><circle cx="12" cy="13" r="3.5"/>',
  },
  'camera-off': {
    strokeWidth: 1.6,
    shapes:
      '<path d="M3 3l18 18M9.5 5H15l1.5 2H20a1 1 0 0 1 1 1v9.5M17 19H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h3"/><path d="M10 10.5a3 3 0 0 0 4 4"/>',
  },
};

(async () => {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.E2E_CHROMIUM });
  for (const [name, { strokeWidth, shapes }] of Object.entries(ICONS)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${BOX}" height="${BOX}" viewBox="0 0 ${BOX} ${BOX}" fill="none" stroke="#000" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`;
    for (const [scale, suffix] of [[1, ''], [2, '@2x'], [3, '@3x']]) {
      const page = await browser.newPage({ deviceScaleFactor: scale, viewport: { width: BOX, height: BOX } });
      await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
      await page.locator('svg').screenshot({ path: path.join(OUTPUT_DIR, `${name}${suffix}.png`), omitBackground: true });
      await page.close();
    }
    console.log(name);
  }
  await browser.close();
})();
