// Generates placeholder SEO raster assets from the committed SVG sources:
//   public/og-image.svg      -> public/og-image.png        (1200x630)
//   public/favicon.svg       -> public/favicon-16x16.png
//                               public/favicon-32x32.png
//                               public/apple-touch-icon.png (180x180)
//                               public/favicon.ico          (16/32/48)
//
// Run with:  node scripts/generate-assets.mjs
// Replace the SVG sources (or the PNGs directly) with designer artwork later.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import pngToIco from 'png-to-ico';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');

function renderPng(svgPath, width) {
  const svg = readFileSync(svgPath, 'utf8');
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    font: { loadSystemFonts: true },
  });
  return resvg.render().asPng();
}

// OG image
writeFileSync(join(pub, 'og-image.png'), renderPng(join(pub, 'og-image.svg'), 1200));

// Favicons from the square mark
const faviconSvg = join(pub, 'favicon.svg');
const png16 = renderPng(faviconSvg, 16);
const png32 = renderPng(faviconSvg, 32);
const png48 = renderPng(faviconSvg, 48);
writeFileSync(join(pub, 'favicon-16x16.png'), png16);
writeFileSync(join(pub, 'favicon-32x32.png'), png32);
writeFileSync(join(pub, 'apple-touch-icon.png'), renderPng(faviconSvg, 180));

// Multi-resolution .ico
const ico = await pngToIco([png16, png32, png48]);
writeFileSync(join(pub, 'favicon.ico'), ico);

console.log('Generated: og-image.png, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png, favicon.ico');
