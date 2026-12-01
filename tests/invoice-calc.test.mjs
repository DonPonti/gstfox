import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInvoiceTotals,
  calculateGstOnly,
  amountInWords,
  numberToWordsIndian,
  validateGstin,
  computeGstinCheckDigit
} from '../src/assets/js/invoice-calc.js';

test('1. Intra-state invoice splits tax equally into CGST and SGST', () => {
  const res = calculateInvoiceTotals({
    items: [{ desc: 'Cotton Fabric', hsn: '5208', qty: 10, rate: 500, discount: 0, gst: 5 }],
    sellerState: 'Telangana',
    placeOfSupply: 'Telangana',
    taxMode: 'auto',
    roundOffEnabled: true
  });
  assert.equal(res.effectiveTaxType, 'cgst_sgst');
  assert.equal(res.subtotal, 5000);
  assert.equal(res.cgst, 125);
  assert.equal(res.sgst, 125);
  assert.equal(res.igst, 0);
  assert.equal(res.roundOff, 0);
  assert.equal(res.grandTotal, 5250);
});

test('2. Inter-state invoice applies IGST when place of supply differs from seller state', () => {
  const res = calculateInvoiceTotals({
    items: [{ desc: 'Consulting', hsn: '9983', qty: 1, rate: 42000, discount: 0, gst: 18 }],
    sellerState: 'Telangana',
    placeOfSupply: 'Maharashtra',
    taxMode: 'auto',
    roundOffEnabled: true
  });
  assert.equal(res.effectiveTaxType, 'igst');
  assert.equal(res.cgst, 0);
  assert.equal(res.sgst, 0);
  assert.equal(res.igst, 7560);
  assert.equal(res.grandTotal, 49560);
});

test('3. Line-item discount reduces taxable value before GST calculation', () => {
  const res = calculateInvoiceTotals({
    items: [{ desc: 'Printer', hsn: '8443', qty: 2, rate: 10000, discount: 10, gst: 18 }],
    sellerState: 'Karnataka',
    placeOfSupply: 'Karnataka',
    taxMode: 'auto',
    roundOffEnabled: true
  });
  assert.equal(res.items[0].gross, 20000);
  assert.equal(res.items[0].lineDiscount, 2000);
  assert.equal(res.items[0].taxable, 18000);
  assert.equal(res.subtotal, 18000);
  assert.equal(res.cgst, 1620);
  assert.equal(res.sgst, 1620);
  assert.equal(res.grandTotal, 21240);
});

test('4. Multi-rate line items with invoice-level flat discount adjust tax proportionally', () => {
  const res = calculateInvoiceTotals({
    items: [
      { desc: 'Item A', qty: 1, rate: 1000, discount: 0, gst: 12 },
      { desc: 'Item B', qty: 1, rate: 1000, discount: 0, gst: 18 }
    ],
    discountValue: 200,
    discountType: 'flat',
    sellerState: 'Delhi',
    placeOfSupply: 'Haryana',
    taxMode: 'auto',
    roundOffEnabled: true
  });
  // Subtotal = 2000, discount = 200 (10% off), raw tax = 120 + 180 = 300, adjusted = 270
  assert.equal(res.subtotal, 2000);
  assert.equal(res.discountAmount, 200);
  assert.equal(res.taxableAfterDiscount, 1800);
  assert.equal(res.igst, 270);
  assert.equal(res.grandTotal, 2070);
});

test('5. Round-off rounds upward when fractional paise >= 0.50', () => {
  const res = calculateInvoiceTotals({
    items: [{ desc: 'Widget', qty: 1, rate: 99.75, discount: 0, gst: 18 }],
    sellerState: 'Gujarat',
    placeOfSupply: 'Rajasthan',
    taxMode: 'auto',
    roundOffEnabled: true
  });
  // 99.75 * 1.18 = 99.75 + 17.96 = 117.71 -> rounds to 118 (+0.29)
  assert.equal(res.beforeRoundOff, 117.71);
  assert.equal(res.roundOff, 0.29);
  assert.equal(res.grandTotal, 118);
});

test('6. Round-off rounds downward when fractional paise < 0.50', () => {
  const res = calculateInvoiceTotals({
    items: [{ desc: 'Widget', qty: 1, rate: 100.2, discount: 0, gst: 18 }],
    sellerState: 'Gujarat',
    placeOfSupply: 'Rajasthan',
    taxMode: 'auto',
    roundOffEnabled: true
  });
  // 100.20 + 18.04 = 118.24 -> rounds to 118 (-0.24)
  assert.equal(res.beforeRoundOff, 118.24);
  assert.equal(res.roundOff, -0.24);
  assert.equal(res.grandTotal, 118);
});

test('7. Disabling round-off preserves exact paise total', () => {
  const res = calculateInvoiceTotals({
    items: [{ desc: 'Widget', qty: 1, rate: 100.2, discount: 0, gst: 18 }],
    sellerState: 'Gujarat',
    placeOfSupply: 'Rajasthan',
    taxMode: 'auto',
    roundOffEnabled: false
  });
  assert.equal(res.roundOff, 0);
  assert.equal(res.grandTotal, 118.24);
});

test('8. Zero-rated (Export LUT) and Bill of Supply modes force tax to zero', () => {
  const lut = calculateInvoiceTotals({
    items: [{ desc: 'SaaS Export', qty: 1, rate: 50000, discount: 0, gst: 18 }],
    sellerState: 'Karnataka',
    placeOfSupply: 'Other Territory',
    taxMode: 'zero_rated'
  });
  assert.equal(lut.taxTotal, 0);
  assert.equal(lut.grandTotal, 50000);

  const bos = calculateInvoiceTotals({
    items: [{ desc: 'Exempt Grains', qty: 10, rate: 120, discount: 0, gst: 5 }],
    sellerState: 'Punjab',
    placeOfSupply: 'Punjab',
    taxMode: 'none'
  });
  assert.equal(bos.taxTotal, 0);
  assert.equal(bos.grandTotal, 1200);
});

test('9. Amount in words handles Indian lakh, crore, and paise formatting', () => {
  assert.equal(amountInWords(0), 'Rupees Zero Only');
  assert.equal(amountInWords(1250.5), 'Rupees One Thousand Two Hundred Fifty and Fifty Paise Only');
  assert.equal(numberToWordsIndian(125430), 'One Lakh Twenty Five Thousand Four Hundred Thirty');
  assert.equal(
    amountInWords(10540009),
    'Rupees One Crore Five Lakh Forty Thousand Nine Only'
  );
});

test('10. GSTIN validation checks regex, state code, and Mod-36 check digit', () => {
  const prefix = '36ABCDE1234F1Z';
  const check = computeGstinCheckDigit(prefix);
  const validGstin = prefix + check;

  assert.equal(validateGstin(validGstin.toLowerCase()).valid, true);
  assert.equal(validateGstin('').valid, true); // optional empty field

  // Tamper check digit
  const wrongCheck = check === 'A' ? 'B' : 'A';
  const badChecksum = validateGstin(prefix + wrongCheck);
  assert.equal(badChecksum.valid, false);
  assert.match(badChecksum.error, /check-digit/i);

  // Invalid state code 90
  const prefixBadState = '90ABCDE1234F1Z';
  const badState = validateGstin(prefixBadState + computeGstinCheckDigit(prefixBadState));
  assert.equal(badState.valid, false);
  assert.match(badState.error, /state code/i);

  // Invalid format
  assert.equal(validateGstin('NOTAGSTIN').valid, false);
});

test('11. GST calculator computes exclusive and inclusive GST accurately', () => {
  const excl = calculateGstOnly({ amount: 10000, rate: 18, mode: 'exclusive', supplyType: 'intra' });
  assert.equal(excl.baseAmount, 10000);
  assert.equal(excl.gstAmount, 1800);
  assert.equal(excl.cgst, 900);
  assert.equal(excl.sgst, 900);
  assert.equal(excl.totalAmount, 11800);

  const incl = calculateGstOnly({ amount: 11800, rate: 18, mode: 'inclusive', supplyType: 'inter' });
  assert.equal(incl.baseAmount, 10000);
  assert.equal(incl.gstAmount, 1800);
  assert.equal(incl.igst, 1800);
  assert.equal(incl.totalAmount, 11800);
});

test('12. Percent invoice discount is clamped at 100% and handles zero subtotal safely', () => {
  const res = calculateInvoiceTotals({
    items: [{ desc: 'Sample', qty: 1, rate: 0, discount: 0, gst: 18 }],
    discountValue: 150,
    discountType: 'percent',
    sellerState: 'Delhi',
    placeOfSupply: 'Delhi'
  });
  assert.equal(res.subtotal, 0);
  assert.equal(res.discountAmount, 0);
  assert.equal(res.grandTotal, 0);
});
