import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function copyFile(srcRel, destRel) {
  const src = path.join(root, srcRel);
  const dest = path.join(root, destRel);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing vendor asset: ${src}`);
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

// 1. Self-hosted Public Sans fonts (woff2, latin 400 and 700)
copyFile(
  'node_modules/@fontsource/public-sans/files/public-sans-latin-400-normal.woff2',
  'src/assets/fonts/public-sans-latin-400-normal.woff2'
);
copyFile(
  'node_modules/@fontsource/public-sans/files/public-sans-latin-700-normal.woff2',
  'src/assets/fonts/public-sans-latin-700-normal.woff2'
);

// 2. Self-hosted jsPDF (lazy-loaded on Download PDF click)
copyFile(
  'node_modules/jspdf/dist/jspdf.umd.min.js',
  'src/assets/js/vendor/jspdf.umd.min.js'
);

// 3. Self-hosted QR library (qrcode-generator)
copyFile(
  'node_modules/qrcode-generator/qrcode.js',
  'src/assets/js/vendor/qrcode.js'
);

// 4. Plain utilitarian favicon set & OG / diagram PNGs (no emojis, no gradients)
const imgDir = path.join(root, 'src/assets/img');
fs.mkdirSync(imgDir, { recursive: true });

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" fill="#0b3a6e"/>
  <text x="32" y="42" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="28" fill="#ffffff">GF</text>
</svg>
`;
fs.writeFileSync(path.join(imgDir, 'favicon.svg'), faviconSvg);

await sharp(Buffer.from(faviconSvg)).resize(180, 180).png().toFile(path.join(imgDir, 'apple-touch-icon.png'));
await sharp(Buffer.from(faviconSvg)).resize(192, 192).png().toFile(path.join(imgDir, 'icon-192.png'));
await sharp(Buffer.from(faviconSvg)).resize(512, 512).png().toFile(path.join(imgDir, 'icon-512.png'));

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect width="1200" height="120" fill="#0b3a6e"/>
  <text x="80" y="76" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="44" fill="#ffffff">GstFox</text>
  <text x="80" y="230" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="56" fill="#0b0c0c">Free GST invoice generator</text>
  <text x="80" y="305" font-family="Arial, Helvetica, sans-serif" font-size="32" fill="#505a5f">Create GST tax invoices, bills of supply, credit notes, and export</text>
  <text x="80" y="352" font-family="Arial, Helvetica, sans-serif" font-size="32" fill="#505a5f">invoices directly in your browser. No sign-up required.</text>
  <rect x="80" y="420" width="420" height="72" fill="#00703c"/>
  <text x="290" y="468" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="28" fill="#ffffff">gstfox.in — Free, runs locally</text>
  <line x1="80" y1="545" x2="1120" y2="545" stroke="#b1b4b6" stroke-width="2"/>
  <text x="80" y="585" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#505a5f">Auto CGST / SGST / IGST  |  GSTIN checksum check  |  Instant PDF download</text>
</svg>`;
await sharp(Buffer.from(ogSvg)).png().toFile(path.join(imgDir, 'og-gstfox.png'));

const rule46Svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 540" width="800" height="540">
  <rect width="800" height="540" fill="#ffffff" stroke="#0b0c0c" stroke-width="2"/>
  <rect x="24" y="24" width="360" height="100" fill="#f3f2f1" stroke="#0b0c0c" stroke-width="1.5"/>
  <text x="40" y="52" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="16" fill="#0b0c0c">1. Supplier details</text>
  <text x="40" y="78" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">Legal / trade name, full address, 15-digit GSTIN</text>
  <text x="40" y="102" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">State name and 2-digit state code</text>

  <rect x="416" y="24" width="360" height="100" fill="#f3f2f1" stroke="#0b0c0c" stroke-width="1.5"/>
  <text x="432" y="52" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="16" fill="#0b0c0c">2. Document header</text>
  <text x="432" y="78" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">Title: TAX INVOICE  |  Sequential number (&lt;=16 chars)</text>
  <text x="432" y="102" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">Date of issue  |  Due date / PO reference</text>

  <rect x="24" y="144" width="752" height="90" fill="#ffffff" stroke="#0b0c0c" stroke-width="1.5"/>
  <text x="40" y="172" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="16" fill="#0b0c0c">3. Recipient details &amp; Place of Supply</text>
  <text x="40" y="198" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">Recipient name, billing/shipping address, GSTIN (if registered), Place of Supply state + code</text>

  <rect x="24" y="254" width="752" height="130" fill="#ffffff" stroke="#0b0c0c" stroke-width="1.5"/>
  <rect x="24" y="254" width="752" height="36" fill="#f3f2f1" stroke="#0b0c0c" stroke-width="1.5"/>
  <text x="40" y="278" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="14" fill="#0b0c0c">4. Line items: Description | HSN/SAC | Qty &amp; Unit | Rate | Discount | Taxable Value | GST %</text>
  <text x="40" y="318" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">Itemised goods or services with HSN (goods) or SAC (services) code</text>
  <text x="40" y="346" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">Taxable value shown separately after any trade discount</text>

  <rect x="24" y="404" width="360" height="112" fill="#ffffff" stroke="#0b0c0c" stroke-width="1.5"/>
  <text x="40" y="432" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="16" fill="#0b0c0c">5. Declarations &amp; Signature</text>
  <text x="40" y="458" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">Reverse charge status (Y/N), amount in words</text>
  <text x="40" y="484" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">Signature or digital signature of supplier</text>

  <rect x="416" y="404" width="360" height="112" fill="#f3f2f1" stroke="#0b0c0c" stroke-width="1.5"/>
  <text x="432" y="432" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="16" fill="#0b0c0c">6. Tax breakup &amp; Total</text>
  <text x="432" y="458" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">Intra-state: CGST + SGST/UTGST shown separately</text>
  <text x="432" y="484" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#505a5f">Inter-state: IGST  |  Round-off  |  Grand Total</text>
</svg>`;
await sharp(Buffer.from(rule46Svg)).png().toFile(path.join(imgDir, 'rule-46-layout.png'));

console.log('Prepared self-hosted fonts, vendor scripts, favicons, OG image, and Rule 46 diagram.');
