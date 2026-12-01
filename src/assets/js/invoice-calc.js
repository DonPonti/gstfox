/**
 * Pure calculation, GSTIN validation, and Indian numbering utilities for GstFox.
 * Shared between the browser UI and Node unit tests.
 */

export const GST_STATES = [
  { code: '01', name: 'Jammu and Kashmir' },
  { code: '02', name: 'Himachal Pradesh' },
  { code: '03', name: 'Punjab' },
  { code: '04', name: 'Chandigarh' },
  { code: '05', name: 'Uttarakhand' },
  { code: '06', name: 'Haryana' },
  { code: '07', name: 'Delhi' },
  { code: '08', name: 'Rajasthan' },
  { code: '09', name: 'Uttar Pradesh' },
  { code: '10', name: 'Bihar' },
  { code: '11', name: 'Sikkim' },
  { code: '12', name: 'Arunachal Pradesh' },
  { code: '13', name: 'Nagaland' },
  { code: '14', name: 'Manipur' },
  { code: '15', name: 'Mizoram' },
  { code: '16', name: 'Tripura' },
  { code: '17', name: 'Meghalaya' },
  { code: '18', name: 'Assam' },
  { code: '19', name: 'West Bengal' },
  { code: '20', name: 'Jharkhand' },
  { code: '21', name: 'Odisha' },
  { code: '22', name: 'Chhattisgarh' },
  { code: '23', name: 'Madhya Pradesh' },
  { code: '24', name: 'Gujarat' },
  { code: '26', name: 'Dadra and Nagar Haveli and Daman and Diu' },
  { code: '27', name: 'Maharashtra' },
  { code: '29', name: 'Karnataka' },
  { code: '30', name: 'Goa' },
  { code: '31', name: 'Lakshadweep' },
  { code: '32', name: 'Kerala' },
  { code: '33', name: 'Tamil Nadu' },
  { code: '34', name: 'Puducherry' },
  { code: '35', name: 'Andaman and Nicobar Islands' },
  { code: '36', name: 'Telangana' },
  { code: '37', name: 'Andhra Pradesh' },
  { code: '38', name: 'Ladakh' },
  { code: '97', name: 'Other Territory' }
];

export const VALID_STATE_CODES = new Set([
  ...GST_STATES.map((s) => s.code),
  '99' // Centre Jurisdiction
]);

const GSTIN_CHARSET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

export function round2(n) {
  const num = Number(n) || 0;
  const fixed = Number(num.toFixed(8));
  return Math.round(fixed * 100 + (fixed >= 0 ? 1e-9 : -1e-9)) / 100;
}

export function toNum(v) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Computes the 15th check character for a 14-character GSTIN prefix
 * using the official GSTN Mod-36 algorithm.
 */
export function computeGstinCheckDigit(prefix14) {
  const clean = String(prefix14 || '').trim().toUpperCase();
  if (clean.length !== 14) return null;
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const codePoint = GSTIN_CHARSET.indexOf(clean[i]);
    if (codePoint === -1) return null;
    const factor = i % 2 === 0 ? 1 : 2;
    const product = codePoint * factor;
    const digit = Math.floor(product / 36) + (product % 36);
    sum += digit;
  }
  const checkPoint = (36 - (sum % 36)) % 36;
  return GSTIN_CHARSET[checkPoint];
}

/**
 * Validates a 15-character GSTIN using format regex, valid state code, and Mod-36 checksum.
 * Returns { valid: boolean, normalized: string, error: string|null, stateCode: string|null }.
 */
export function validateGstin(raw) {
  const normalized = String(raw || '').trim().toUpperCase();
  if (!normalized) {
    return { valid: true, normalized: '', error: null, stateCode: null };
  }
  if (normalized.length !== 15 || !GSTIN_REGEX.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Enter a valid 15-character GSTIN, like 36ABCDE1234F1Z5',
      stateCode: null
    };
  }
  const stateCode = normalized.slice(0, 2);
  if (!VALID_STATE_CODES.has(stateCode)) {
    return {
      valid: false,
      normalized,
      error: `State code "${stateCode}" in this GSTIN is not a valid GST state code`,
      stateCode
    };
  }
  const expected = computeGstinCheckDigit(normalized.slice(0, 14));
  if (normalized[14] !== expected) {
    return {
      valid: false,
      normalized,
      error: 'This GSTIN failed the check-digit verification. Check for typos.',
      stateCode
    };
  }
  return { valid: true, normalized, error: null, stateCode };
}

export function getStateNameByCode(code) {
  const found = GST_STATES.find((s) => s.code === String(code));
  return found ? found.name : null;
}

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigitWords(n) {
  if (n < 20) return ONES[n];
  return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '');
}

function threeDigitWords(n) {
  let str = '';
  if (n > 99) {
    str += ONES[Math.floor(n / 100)] + ' Hundred';
    n = n % 100;
    if (n) str += ' ';
  }
  str += twoDigitWords(n);
  return str.trim();
}

export function numberToWordsIndian(num) {
  const n = Math.floor(Math.abs(Number(num) || 0));
  if (n === 0) return 'Zero';
  let rem = n;
  const crore = Math.floor(rem / 10000000);
  rem %= 10000000;
  const lakh = Math.floor(rem / 100000);
  rem %= 100000;
  const thousand = Math.floor(rem / 1000);
  rem %= 1000;
  const hundred = rem;

  const parts = [];
  if (crore) {
    parts.push((crore >= 1000 ? numberToWordsIndian(crore) : threeDigitWords(crore)) + ' Crore');
  }
  if (lakh) parts.push(threeDigitWords(lakh) + ' Lakh');
  if (thousand) parts.push(threeDigitWords(thousand) + ' Thousand');
  if (hundred) parts.push(threeDigitWords(hundred));
  return parts.join(' ') || 'Zero';
}

export function amountInWords(amount) {
  const abs = Math.abs(round2(amount || 0));
  const rupees = Math.floor(abs);
  const paise = Math.round((abs - rupees) * 100);
  let words = 'Rupees ' + numberToWordsIndian(rupees);
  if (paise > 0) {
    words += ' and ' + numberToWordsIndian(paise) + ' Paise';
  }
  return words + ' Only';
}

export function formatINR(amount, currencySymbol = '₹') {
  const val = Number(amount) || 0;
  const sign = val < 0 ? '−' : '';
  return (
    sign +
    currencySymbol +
    Math.abs(val).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  );
}

/**
 * Calculates line-item amounts, invoice discount, CGST/SGST or IGST split, and round-off.
 */
export function calculateInvoiceTotals({
  items = [],
  discountValue = 0,
  discountType = 'flat',
  sellerState = '',
  placeOfSupply = '',
  taxMode = 'auto', // 'auto' | 'igst' | 'cgst_sgst' | 'zero_rated' | 'none'
  roundOffEnabled = true
}) {
  let subtotal = 0;
  let rawTaxTotal = 0;

  const calculatedItems = items.map((it) => {
    const qty = Math.max(0, toNum(it.qty));
    const rate = Math.max(0, toNum(it.rate));
    const discPct = Math.max(0, Math.min(100, toNum(it.discount)));
    const gstPct = taxMode === 'zero_rated' || taxMode === 'none' ? 0 : Math.max(0, toNum(it.gst));

    const gross = round2(qty * rate);
    const lineDiscount = round2((gross * discPct) / 100);
    const taxable = round2(gross - lineDiscount);
    const tax = round2((taxable * gstPct) / 100);

    subtotal = round2(subtotal + taxable);
    rawTaxTotal = round2(rawTaxTotal + tax);

    return {
      ...it,
      qty,
      rate,
      discount: discPct,
      gst: gstPct,
      gross,
      lineDiscount,
      taxable,
      tax,
      lineTotal: round2(taxable + tax)
    };
  });

  const rawDiscVal = Math.max(0, toNum(discountValue));
  let invoiceDiscount =
    discountType === 'percent' ? round2((subtotal * Math.min(100, rawDiscVal)) / 100) : round2(rawDiscVal);
  invoiceDiscount = Math.max(0, Math.min(invoiceDiscount, subtotal));

  const discountRatio = subtotal > 0 ? invoiceDiscount / subtotal : 0;
  const taxableAfterDiscount = round2(subtotal - invoiceDiscount);
  const adjustedTax =
    taxMode === 'zero_rated' || taxMode === 'none' ? 0 : round2(rawTaxTotal * (1 - discountRatio));

  let effectiveTaxType = 'cgst_sgst';
  if (taxMode === 'none') {
    effectiveTaxType = 'none';
  } else if (taxMode === 'zero_rated') {
    effectiveTaxType = 'zero_rated';
  } else if (taxMode === 'igst') {
    effectiveTaxType = 'igst';
  } else if (taxMode === 'cgst_sgst') {
    effectiveTaxType = 'cgst_sgst';
  } else {
    // auto
    const sameState =
      String(sellerState || '').trim().toLowerCase() ===
      String(placeOfSupply || '').trim().toLowerCase();
    effectiveTaxType = sameState ? 'cgst_sgst' : 'igst';
  }

  let cgst = 0;
  let sgst = 0;
  let igst = 0;

  if (effectiveTaxType === 'cgst_sgst') {
    cgst = round2(adjustedTax / 2);
    sgst = round2(adjustedTax / 2);
  } else if (effectiveTaxType === 'igst') {
    igst = adjustedTax;
  }

  const taxTotal = round2(cgst + sgst + igst);
  const beforeRoundOff = round2(taxableAfterDiscount + taxTotal);
  const roundedTotal = Math.round(beforeRoundOff);
  const roundOff = roundOffEnabled ? round2(roundedTotal - beforeRoundOff) : 0;
  const grandTotal = roundOffEnabled ? roundedTotal : beforeRoundOff;

  return {
    items: calculatedItems,
    subtotal,
    discountAmount: invoiceDiscount,
    taxableAfterDiscount,
    effectiveTaxType,
    cgst,
    sgst,
    igst,
    taxTotal,
    beforeRoundOff,
    roundOff,
    grandTotal
  };
}

/**
 * Pure GST calculator helper for /gst-calculator/
 */
export function calculateGstOnly({ amount = 0, rate = 18, mode = 'exclusive', supplyType = 'intra' }) {
  const cleanAmt = Math.max(0, toNum(amount));
  const cleanRate = Math.max(0, toNum(rate));
  let baseAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (mode === 'inclusive') {
    baseAmount = round2(cleanAmt / (1 + cleanRate / 100));
    gstAmount = round2(cleanAmt - baseAmount);
    totalAmount = round2(cleanAmt);
  } else {
    baseAmount = round2(cleanAmt);
    gstAmount = round2(cleanAmt * (cleanRate / 100));
    totalAmount = round2(baseAmount + gstAmount);
  }

  const cgst = supplyType === 'intra' ? round2(gstAmount / 2) : 0;
  const sgst = supplyType === 'intra' ? round2(gstAmount - cgst) : 0;
  const igst = supplyType === 'inter' ? gstAmount : 0;

  return {
    baseAmount,
    gstAmount,
    totalAmount,
    cgst,
    sgst,
    igst,
    rate: cleanRate,
    mode,
    supplyType
  };
}
