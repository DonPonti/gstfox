import {
  GST_STATES,
  round2,
  toNum,
  validateGstin,
  amountInWords,
  formatINR,
  calculateInvoiceTotals
} from './invoice-calc.js';

const appEl = document.getElementById('invoice-app');
if (!appEl) {
  throw new Error('Invoice app container not found');
}

// Preset configuration from data-* attributes set by page front matter
const CONFIG = {
  preset: appEl.dataset.preset || 'tax-invoice',
  docTitle: appEl.dataset.docTitle || 'TAX INVOICE',
  taxMode: appEl.dataset.taxMode || 'auto', // auto | igst | zero_rated | none
  defaultGst: toNum(appEl.dataset.defaultGst ?? 18),
  defaultUnit: appEl.dataset.defaultUnit || 'Nos',
  defaultHsn: appEl.dataset.defaultHsn || '',
  defaultNotes: appEl.dataset.defaultNotes || 'Payment due within 15 days of invoice date.',
  invPrefix: appEl.dataset.invPrefix || 'INV',
  showLut: appEl.dataset.showLut === 'true',
  showOrigInvoice: appEl.dataset.showOrigInvoice === 'true',
  allowZeroRate: appEl.dataset.allowZeroRate === 'true'
};

const PROFILE_STORAGE_KEY = 'gstfox_gst_business_profile_v2';
const DRAFT_STORAGE_KEY = `gstfox_invoice_draft_v1_${CONFIG.preset}`;
const MAX_IMG_BYTES = 1.5 * 1024 * 1024;
const UNITS = ['Nos', 'Pcs', 'Hrs', 'Days', 'Month', 'Kg', 'Gm', 'Ltr', 'Mtr', 'Box', 'Set', 'Unit'];

// Lazy-loaded external vendor scripts cache
const scriptPromises = new Map();
function loadScriptOnce(src) {
  if (scriptPromises.has(src)) return scriptPromises.get(src);
  const p = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load script: ${src}`));
    document.head.appendChild(s);
  });
  scriptPromises.set(src, p);
  return p;
}

// Element references
const els = {
  errorSummary: document.getElementById('errorSummary'),
  errorSummaryList: document.getElementById('errorSummaryList'),
  statusBanner: document.getElementById('toolStatus'),
  bizName: document.getElementById('bizName'),
  bizAddr: document.getElementById('bizAddr'),
  bizGstin: document.getElementById('bizGstin'),
  bizState: document.getElementById('bizState'),
  bizLogo: document.getElementById('bizLogo'),
  logoThumbWrap: document.getElementById('logoThumbWrap'),
  logoThumb: document.getElementById('logoThumb'),
  removeLogo: document.getElementById('removeLogo'),
  bizSignature: document.getElementById('bizSignature'),
  sigThumbWrap: document.getElementById('sigThumbWrap'),
  sigThumb: document.getElementById('sigThumb'),
  removeSignature: document.getElementById('removeSignature'),
  remember: document.getElementById('remember'),
  custName: document.getElementById('custName'),
  custAddr: document.getElementById('custAddr'),
  custGstin: document.getElementById('custGstin'),
  custState: document.getElementById('custState'),
  placeOfSupply: document.getElementById('placeOfSupply'),
  invNo: document.getElementById('invNo'),
  invDate: document.getElementById('invDate'),
  dueDate: document.getElementById('dueDate'),
  poNumber: document.getElementById('poNumber'),
  lutNumber: document.getElementById('lutNumber'),
  exportCurrency: document.getElementById('exportCurrency'),
  origInvNo: document.getElementById('origInvNo'),
  origInvDate: document.getElementById('origInvDate'),
  noteReason: document.getElementById('noteReason'),
  itemsList: document.getElementById('itemsList'),
  addRow: document.getElementById('addRow'),
  discountValue: document.getElementById('discountValue'),
  discountType: document.getElementById('discountType'),
  roundOffToggle: document.getElementById('roundOffToggle'),
  bankAccName: document.getElementById('bankAccName'),
  bankName: document.getElementById('bankName'),
  bankAccNo: document.getElementById('bankAccNo'),
  bankIfsc: document.getElementById('bankIfsc'),
  bankUpi: document.getElementById('bankUpi'),
  showUpiQr: document.getElementById('showUpiQr'),
  notes: document.getElementById('notes'),
  downloadPdf: document.getElementById('downloadPdf'),
  downloadPdfMobile: document.getElementById('downloadPdfMobile'),
  printInvoice: document.getElementById('printInvoice'),
  shareWhatsapp: document.getElementById('shareWhatsapp'),
  shareEmail: document.getElementById('shareEmail'),
  clearSavedData: document.getElementById('clearSavedData')
};

// State
let logo = null;
let signatureImg = null;
let posOverridden = false;
let items = [createBlankItem()];

function createBlankItem() {
  return {
    desc: '',
    hsn: CONFIG.defaultHsn || '',
    qty: 1,
    unit: CONFIG.defaultUnit || 'Nos',
    rate: 0,
    discount: 0,
    gst: CONFIG.taxMode === 'zero_rated' || CONFIG.taxMode === 'none' ? 0 : CONFIG.defaultGst
  };
}

function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s == null ? '' : String(s);
  return d.innerHTML;
}

function escapeAttr(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function announce(msg) {
  if (!els.statusBanner) return;
  els.statusBanner.textContent = msg;
  els.statusBanner.hidden = !msg;
}

function populateStateSelects() {
  [els.bizState, els.custState, els.placeOfSupply].forEach((sel) => {
    if (!sel) return;
    sel.innerHTML = '';
    GST_STATES.forEach((st) => {
      sel.appendChild(new Option(`${st.code} - ${st.name}`, st.name));
    });
  });
  els.bizState.value = 'Telangana';
  els.custState.value = 'Telangana';
  els.placeOfSupply.value = CONFIG.taxMode === 'igst' ? 'Other Territory' : 'Telangana';
}

function initInvoiceDefaults() {
  const today = new Date();
  els.invDate.value = today.toISOString().slice(0, 10);
  const stamp =
    today.getFullYear().toString() +
    String(today.getMonth() + 1).padStart(2, '0') +
    String(today.getDate()).padStart(2, '0');
  els.invNo.value = `${CONFIG.invPrefix}-${stamp}-${Math.floor(100 + Math.random() * 900)}`;
  if (els.notes && !els.notes.value.trim()) {
    els.notes.value = CONFIG.defaultNotes;
  }
}

// Apply ?hsn= or ?sac= query parameter if navigated from HSN/SAC finder
function applyUrlQueryOverrides() {
  try {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('hsn') || params.get('sac');
    const desc = params.get('desc');
    const rateParam = params.get('rate');
    if (code) {
      items[0].hsn = code.trim();
      if (desc) items[0].desc = desc.trim();
      if (rateParam !== null && !Number.isNaN(parseFloat(rateParam))) {
        items[0].rate = 0;
        items[0].gst = parseFloat(rateParam);
      }
    }
  } catch (e) {
    // ignore URL parsing errors
  }
}

// Image upload helpers (logo & signature, kept strictly in browser)
function renderImageThumb(imgObj, wrapEl, thumbEl) {
  if (!wrapEl || !thumbEl) return;
  if (imgObj && imgObj.dataUrl) {
    thumbEl.src = imgObj.dataUrl;
    wrapEl.hidden = false;
  } else {
    thumbEl.src = '';
    wrapEl.hidden = true;
  }
}

function readUploadedImage(file, inputEl, onLoaded) {
  if (!['image/png', 'image/jpeg'].includes(file.type)) {
    announce('Upload a PNG or JPEG image only.');
    inputEl.value = '';
    return;
  }
  if (file.size > MAX_IMG_BYTES) {
    announce('Image must be under 1.5 MB.');
    inputEl.value = '';
    return;
  }
  const reader = new FileReader();
  reader.onload = (ev) => {
    const dataUrl = ev.target.result;
    const img = new Image();
    img.onload = () => {
      onLoaded({ dataUrl, width: img.width, height: img.height, type: file.type });
    };
    img.src = dataUrl;
  };
  reader.readAsDataURL(file);
}

// LocalStorage persistence (wrapped in try/catch)
function saveProfile() {
  try {
    if (!els.remember.checked) {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
      return;
    }
    const profile = {
      bizName: els.bizName.value,
      bizAddr: els.bizAddr.value,
      bizGstin: els.bizGstin.value,
      bizState: els.bizState.value,
      bankAccName: els.bankAccName.value,
      bankName: els.bankName.value,
      bankAccNo: els.bankAccNo.value,
      bankIfsc: els.bankIfsc.value,
      bankUpi: els.bankUpi.value,
      logo,
      signatureImg
    };
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {
    announce('Could not save profile to browser storage. Try a smaller logo or signature image.');
  }
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (p.bizName) els.bizName.value = p.bizName;
    if (p.bizAddr) els.bizAddr.value = p.bizAddr;
    if (p.bizGstin) els.bizGstin.value = p.bizGstin;
    if (p.bizState) els.bizState.value = p.bizState;
    if (p.bankAccName) els.bankAccName.value = p.bankAccName;
    if (p.bankName) els.bankName.value = p.bankName;
    if (p.bankAccNo) els.bankAccNo.value = p.bankAccNo;
    if (p.bankIfsc) els.bankIfsc.value = p.bankIfsc;
    if (p.bankUpi) els.bankUpi.value = p.bankUpi;
    if (p.logo && p.logo.dataUrl) {
      logo = p.logo;
      renderImageThumb(logo, els.logoThumbWrap, els.logoThumb);
    }
    if (p.signatureImg && p.signatureImg.dataUrl) {
      signatureImg = p.signatureImg;
      renderImageThumb(signatureImg, els.sigThumbWrap, els.sigThumb);
    }
  } catch (e) {
    // ignore storage errors
  }
}

function saveDraft() {
  try {
    const draft = {
      custName: els.custName.value,
      custAddr: els.custAddr.value,
      custGstin: els.custGstin.value,
      custState: els.custState.value,
      placeOfSupply: els.placeOfSupply.value,
      posOverridden,
      invNo: els.invNo.value,
      invDate: els.invDate.value,
      dueDate: els.dueDate.value,
      poNumber: els.poNumber.value,
      lutNumber: els.lutNumber ? els.lutNumber.value : '',
      exportCurrency: els.exportCurrency ? els.exportCurrency.value : 'INR',
      origInvNo: els.origInvNo ? els.origInvNo.value : '',
      origInvDate: els.origInvDate ? els.origInvDate.value : '',
      noteReason: els.noteReason ? els.noteReason.value : '',
      discountValue: els.discountValue.value,
      discountType: els.discountType.value,
      roundOffEnabled: els.roundOffToggle.checked,
      showUpiQr: els.showUpiQr.checked,
      notes: els.notes.value,
      items
    };
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch (e) {
    // ignore quota errors
  }
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (d.custName !== undefined) els.custName.value = d.custName;
    if (d.custAddr !== undefined) els.custAddr.value = d.custAddr;
    if (d.custGstin !== undefined) els.custGstin.value = d.custGstin;
    if (d.custState) els.custState.value = d.custState;
    if (d.placeOfSupply) els.placeOfSupply.value = d.placeOfSupply;
    posOverridden = Boolean(d.posOverridden);
    if (d.invNo) els.invNo.value = d.invNo;
    if (d.invDate) els.invDate.value = d.invDate;
    if (d.dueDate !== undefined) els.dueDate.value = d.dueDate;
    if (d.poNumber !== undefined) els.poNumber.value = d.poNumber;
    if (els.lutNumber && d.lutNumber !== undefined) els.lutNumber.value = d.lutNumber;
    if (els.exportCurrency && d.exportCurrency) els.exportCurrency.value = d.exportCurrency;
    if (els.origInvNo && d.origInvNo !== undefined) els.origInvNo.value = d.origInvNo;
    if (els.origInvDate && d.origInvDate !== undefined) els.origInvDate.value = d.origInvDate;
    if (els.noteReason && d.noteReason !== undefined) els.noteReason.value = d.noteReason;
    if (d.discountValue !== undefined) els.discountValue.value = d.discountValue;
    if (d.discountType) els.discountType.value = d.discountType;
    if (typeof d.roundOffEnabled === 'boolean') els.roundOffToggle.checked = d.roundOffEnabled;
    if (typeof d.showUpiQr === 'boolean') els.showUpiQr.checked = d.showUpiQr;
    if (d.notes !== undefined) els.notes.value = d.notes;
    if (Array.isArray(d.items) && d.items.length > 0) {
      items = d.items;
    }
  } catch (e) {
    // ignore malformed draft
  }
}

function clearAllSavedData() {
  try {
    localStorage.removeItem(PROFILE_STORAGE_KEY);
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch (e) {
    // ignore
  }
  logo = null;
  signatureImg = null;
  posOverridden = false;
  [
    els.bizName,
    els.bizAddr,
    els.bizGstin,
    els.custName,
    els.custAddr,
    els.custGstin,
    els.dueDate,
    els.poNumber,
    els.bankAccName,
    els.bankName,
    els.bankAccNo,
    els.bankIfsc,
    els.bankUpi
  ].forEach((el) => {
    if (el) el.value = '';
  });
  if (els.lutNumber) els.lutNumber.value = '';
  if (els.origInvNo) els.origInvNo.value = '';
  if (els.origInvDate) els.origInvDate.value = '';
  if (els.noteReason) els.noteReason.value = '';
  els.bizLogo.value = '';
  els.bizSignature.value = '';
  renderImageThumb(null, els.logoThumbWrap, els.logoThumb);
  renderImageThumb(null, els.sigThumbWrap, els.sigThumb);
  els.bizState.value = 'Telangana';
  els.custState.value = 'Telangana';
  els.placeOfSupply.value = CONFIG.taxMode === 'igst' ? 'Other Territory' : 'Telangana';
  els.discountValue.value = '0';
  els.discountType.value = 'flat';
  els.roundOffToggle.checked = true;
  els.showUpiQr.checked = true;
  els.notes.value = CONFIG.defaultNotes;
  items = [createBlankItem()];
  initInvoiceDefaults();
  clearAllErrors();
  renderItemRows();
  updatePreview();
  announce('Saved business details and invoice draft cleared from this browser.');
}

// GOV.UK Field Error + Error Summary helpers
function setFieldError(inputEl, message) {
  if (!inputEl) return;
  const group = inputEl.closest('.gov-form-group');
  if (!group) return;
  const errEl = group.querySelector('.gov-error-message');
  if (message) {
    group.classList.add('gov-form-group--error');
    inputEl.classList.add('gov-input--error');
    inputEl.setAttribute('aria-invalid', 'true');
    if (errEl) {
      errEl.textContent = `Error: ${message}`;
      errEl.hidden = false;
    }
  } else {
    group.classList.remove('gov-form-group--error');
    inputEl.classList.remove('gov-input--error');
    inputEl.removeAttribute('aria-invalid');
    if (errEl) {
      errEl.textContent = '';
      errEl.hidden = true;
    }
  }
}

function clearAllErrors() {
  [els.bizName, els.bizGstin, els.custName, els.custGstin, els.invNo].forEach((el) => {
    setFieldError(el, null);
  });
  const itemsGroup = document.getElementById('itemsGroup');
  if (itemsGroup) {
    itemsGroup.classList.remove('gov-form-group--error');
    const err = document.getElementById('itemsError');
    if (err) {
      err.textContent = '';
      err.hidden = true;
    }
  }
  if (els.errorSummary) els.errorSummary.hidden = true;
  if (els.errorSummaryList) els.errorSummaryList.innerHTML = '';
}

function validateForm() {
  clearAllErrors();
  const errors = [];

  if (!els.bizName.value.trim()) {
    const msg = 'Enter your business or legal name';
    setFieldError(els.bizName, msg);
    errors.push({ id: 'bizName', msg });
  }

  const bizGstinCheck = validateGstin(els.bizGstin.value);
  if (!bizGstinCheck.valid) {
    setFieldError(els.bizGstin, bizGstinCheck.error);
    errors.push({ id: 'bizGstin', msg: bizGstinCheck.error });
  }

  if (!els.custName.value.trim()) {
    const msg = 'Enter the customer or recipient name';
    setFieldError(els.custName, msg);
    errors.push({ id: 'custName', msg });
  }

  const custGstinCheck = validateGstin(els.custGstin.value);
  if (!custGstinCheck.valid) {
    setFieldError(els.custGstin, custGstinCheck.error);
    errors.push({ id: 'custGstin', msg: custGstinCheck.error });
  }

  if (!els.invNo.value.trim()) {
    const msg = 'Enter a document or invoice number';
    setFieldError(els.invNo, msg);
    errors.push({ id: 'invNo', msg });
  }

  const hasValidItem = items.some((it) => {
    const descOk = Boolean(String(it.desc || '').trim());
    const qtyOk = toNum(it.qty) > 0;
    const rateOk = CONFIG.allowZeroRate ? toNum(it.rate) >= 0 : toNum(it.rate) > 0;
    return descOk && qtyOk && rateOk;
  });

  if (!hasValidItem) {
    const msg = CONFIG.allowZeroRate
      ? 'Add at least one line item with a description and quantity'
      : 'Add at least one line item with a description, quantity, and rate above 0';
    const itemsGroup = document.getElementById('itemsGroup');
    const itemsErr = document.getElementById('itemsError');
    if (itemsGroup) itemsGroup.classList.add('gov-form-group--error');
    if (itemsErr) {
      itemsErr.textContent = `Error: ${msg}`;
      itemsErr.hidden = false;
    }
    errors.push({ id: 'item-desc-0', msg });
  }

  if (errors.length > 0) {
    els.errorSummaryList.innerHTML = errors
      .map((err) => `<li><a href="#${escapeAttr(err.id)}">${escapeHtml(err.msg)}</a></li>`)
      .join('');
    els.errorSummary.hidden = false;
    els.errorSummary.focus();
    return false;
  }

  return true;
}

// Line item rendering
function renderItemRows() {
  els.itemsList.innerHTML = '';
  const taxDisabled = CONFIG.taxMode === 'zero_rated' || CONFIG.taxMode === 'none';

  items.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'item-row';
    const qty = Math.max(0, toNum(item.qty));
    const rate = Math.max(0, toNum(item.rate));
    const discPct = Math.max(0, Math.min(100, toNum(item.discount)));
    const taxable = round2(qty * rate * (1 - discPct / 100));

    const unitOptions = UNITS.map(
      (u) => `<option value="${u}"${item.unit === u ? ' selected' : ''}>${u}</option>`
    ).join('');

    row.innerHTML = `
      <div class="item-field item-field--desc">
        <label class="item-label" for="item-desc-${idx}">Description</label>
        <input id="item-desc-${idx}" class="gov-input item-input desc" data-field="desc" data-idx="${idx}" placeholder="Item or service" value="${escapeAttr(item.desc)}" />
      </div>
      <div class="item-field">
        <label class="item-label" for="item-hsn-${idx}">HSN/SAC</label>
        <input id="item-hsn-${idx}" class="gov-input item-input mono" data-field="hsn" data-idx="${idx}" placeholder="9983" value="${escapeAttr(item.hsn)}" />
      </div>
      <div class="item-field">
        <label class="item-label" for="item-qty-${idx}">Qty</label>
        <input id="item-qty-${idx}" class="gov-input item-input mono" data-field="qty" data-idx="${idx}" type="number" min="0" step="any" inputmode="decimal" value="${escapeAttr(item.qty)}" />
      </div>
      <div class="item-field">
        <label class="item-label" for="item-unit-${idx}">Unit</label>
        <select id="item-unit-${idx}" class="gov-select item-input" data-field="unit" data-idx="${idx}">${unitOptions}</select>
      </div>
      <div class="item-field">
        <label class="item-label" for="item-rate-${idx}">Rate (₹)</label>
        <input id="item-rate-${idx}" class="gov-input item-input mono" data-field="rate" data-idx="${idx}" type="number" min="0" step="0.01" inputmode="decimal" value="${escapeAttr(item.rate)}" />
      </div>
      <div class="item-field">
        <label class="item-label" for="item-disc-${idx}">Disc %</label>
        <input id="item-disc-${idx}" class="gov-input item-input mono" data-field="discount" data-idx="${idx}" type="number" min="0" max="100" step="0.5" inputmode="decimal" value="${escapeAttr(item.discount ?? 0)}" />
      </div>
      <div class="item-field">
        <label class="item-label" for="item-gst-${idx}">GST %</label>
        <input id="item-gst-${idx}" class="gov-input item-input mono" data-field="gst" data-idx="${idx}" type="number" min="0" max="28" step="0.5" inputmode="decimal" value="${taxDisabled ? 0 : escapeAttr(item.gst)}" ${taxDisabled ? 'disabled' : ''} />
      </div>
      <div class="item-field item-field--amt">
        <span class="item-label">Taxable</span>
        <div class="item-amt" data-amt-idx="${idx}">${formatINR(taxable)}</div>
      </div>
      <div class="item-field item-field--del">
        <button class="gov-button gov-button--secondary del-row" data-idx="${idx}" type="button" aria-label="Remove line item ${idx + 1}" ${items.length === 1 ? 'disabled' : ''}>Remove</button>
      </div>
    `;
    els.itemsList.appendChild(row);
  });
}

// UPI QR code generation (self-hosted qrcode-generator, lazy-loaded when UPI ID is entered)
let lastQrKey = '';
let lastQrDataUrl = '';

async function renderUpiQr(upiId, payeeName, amount, invNo) {
  const qrWrap = document.getElementById('pvQrWrap');
  const qrImg = document.getElementById('pvQrImg');
  if (!qrWrap || !qrImg) return null;

  const cleanUpi = String(upiId || '').trim();
  if (!cleanUpi || !els.showUpiQr.checked) {
    qrWrap.hidden = true;
    lastQrKey = '';
    lastQrDataUrl = '';
    return null;
  }

  const amtStr = round2(Math.max(0, amount)).toFixed(2);
  const upiUri = `upi://pay?pa=${encodeURIComponent(cleanUpi)}&pn=${encodeURIComponent(
    payeeName || 'Merchant'
  )}&am=${amtStr}&cu=INR&tn=${encodeURIComponent('Invoice ' + (invNo || ''))}`;

  if (upiUri === lastQrKey && lastQrDataUrl) {
    qrImg.src = lastQrDataUrl;
    qrWrap.hidden = false;
    return lastQrDataUrl;
  }

  try {
    if (typeof window.qrcode !== 'function') {
      await loadScriptOnce('/assets/js/vendor/qrcode.js');
    }
    const qr = window.qrcode(0, 'M');
    qr.addData(upiUri);
    qr.make();
    const dataUrl = qr.createDataURL(4, 4);
    lastQrKey = upiUri;
    lastQrDataUrl = dataUrl;
    qrImg.src = dataUrl;
    qrWrap.hidden = false;
    return dataUrl;
  } catch (e) {
    qrWrap.hidden = true;
    return null;
  }
}

function formatDateDisplay(isoDate) {
  if (!isoDate) return '—';
  const d = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function getTotalsInput() {
  return {
    items,
    discountValue: els.discountValue.value,
    discountType: els.discountType.value,
    sellerState: els.bizState.value,
    placeOfSupply: els.placeOfSupply.value,
    taxMode: CONFIG.taxMode,
    roundOffEnabled: els.roundOffToggle.checked
  };
}

const SAMPLE_LOGO_SRC = '/assets/img/sample-business-logo.svg';
const SAMPLE_SIGNATURE_SRC = '/assets/img/sample-signature.svg';

function updatePreview() {
  const pvLogo = document.getElementById('pvLogo');
  if (logo && logo.dataUrl) {
    pvLogo.src = logo.dataUrl;
    pvLogo.alt = 'Business logo';
    pvLogo.classList.remove('is-sample');
    pvLogo.removeAttribute('width');
    pvLogo.removeAttribute('height');
    pvLogo.hidden = false;
  } else {
    pvLogo.src = SAMPLE_LOGO_SRC;
    pvLogo.alt = 'Sample business logo';
    pvLogo.classList.add('is-sample');
    pvLogo.setAttribute('width', '180');
    pvLogo.setAttribute('height', '48');
    pvLogo.hidden = false;
  }

  const pvSigImg = document.getElementById('pvSigImg');
  if (signatureImg && signatureImg.dataUrl) {
    pvSigImg.src = signatureImg.dataUrl;
    pvSigImg.alt = 'Authorised signature';
    pvSigImg.classList.remove('is-sample');
    pvSigImg.removeAttribute('width');
    pvSigImg.removeAttribute('height');
    pvSigImg.hidden = false;
  } else {
    pvSigImg.src = SAMPLE_SIGNATURE_SRC;
    pvSigImg.alt = 'Sample authorised signature';
    pvSigImg.classList.add('is-sample');
    pvSigImg.setAttribute('width', '160');
    pvSigImg.setAttribute('height', '44');
    pvSigImg.hidden = false;
  }

  const bizName = els.bizName.value.trim() || 'Your Business Name';
  document.getElementById('pvDocTitle').textContent = CONFIG.docTitle;
  document.getElementById('pvBizName').textContent = bizName;
  document.getElementById('pvBizAddr').textContent = els.bizAddr.value.trim() || 'Business address';
  document.getElementById('pvBizGstin').textContent = els.bizGstin.value.trim()
    ? `GSTIN: ${els.bizGstin.value.trim().toUpperCase()}`
    : '';
  const sellerStateObj = GST_STATES.find((s) => s.name === els.bizState.value);
  document.getElementById('pvBizState').textContent = sellerStateObj
    ? `State: ${sellerStateObj.name} (${sellerStateObj.code})`
    : '';
  document.getElementById('pvSigFor').textContent = `For ${bizName}`;

  document.getElementById('pvCustName').textContent = els.custName.value.trim() || 'Customer name';
  document.getElementById('pvCustAddr').textContent = els.custAddr.value.trim() || 'Customer address';
  document.getElementById('pvCustGstin').textContent = els.custGstin.value.trim()
    ? `GSTIN: ${els.custGstin.value.trim().toUpperCase()}`
    : '';

  const posStateObj = GST_STATES.find((s) => s.name === els.placeOfSupply.value);
  document.getElementById('pvPos').textContent = posStateObj
    ? `Place of supply: ${posStateObj.name} (${posStateObj.code})`
    : `Place of supply: ${els.placeOfSupply.value}`;

  document.getElementById('pvInvNo').textContent = els.invNo.value.trim() || '—';
  document.getElementById('pvInvDate').textContent = formatDateDisplay(els.invDate.value);

  const dueRow = document.getElementById('pvDueRow');
  if (els.dueDate.value) {
    dueRow.hidden = false;
    document.getElementById('pvDueDate').textContent = formatDateDisplay(els.dueDate.value);
  } else {
    dueRow.hidden = true;
  }

  const poRow = document.getElementById('pvPoRow');
  if (els.poNumber.value.trim()) {
    poRow.hidden = false;
    document.getElementById('pvPoNumber').textContent = els.poNumber.value.trim();
  } else {
    poRow.hidden = true;
  }

  // Export LUT / Original Invoice preview rows
  const lutRow = document.getElementById('pvLutRow');
  if (lutRow) {
    if (els.lutNumber && els.lutNumber.value.trim()) {
      lutRow.hidden = false;
      document.getElementById('pvLutNumber').textContent = els.lutNumber.value.trim();
    } else {
      lutRow.hidden = true;
    }
  }

  const origRow = document.getElementById('pvOrigRow');
  if (origRow) {
    if (els.origInvNo && els.origInvNo.value.trim()) {
      origRow.hidden = false;
      const origDateTxt = els.origInvDate && els.origInvDate.value ? ` (${formatDateDisplay(els.origInvDate.value)})` : '';
      document.getElementById('pvOrigInv').textContent = els.origInvNo.value.trim() + origDateTxt;
    } else {
      origRow.hidden = true;
    }
  }

  const totals = calculateInvoiceTotals(getTotalsInput());

  // Render preview table rows
  const pvBody = document.getElementById('pvItemsBody');
  pvBody.innerHTML = '';
  totals.items.forEach((it) => {
    const tr = document.createElement('tr');
    const qtyLabel = `${it.qty} ${it.unit || ''}`.trim();
    tr.innerHTML = `
      <td>${escapeHtml(it.desc || '—')}${it.discount > 0 ? `<br><span class="pv-subnote">Disc: ${it.discount}%</span>` : ''}</td>
      <td class="mono">${escapeHtml(it.hsn || '—')}</td>
      <td class="num mono">${escapeHtml(qtyLabel)}</td>
      <td class="num mono">${formatINR(it.rate)}</td>
      <td class="num mono">${it.gst}%</td>
      <td class="num mono">${formatINR(it.taxable)}</td>
    `;
    pvBody.appendChild(tr);
  });

  document.getElementById('pvSubtotal').textContent = formatINR(totals.subtotal);

  const discLine = document.getElementById('pvDiscountLine');
  if (totals.discountAmount > 0) {
    discLine.hidden = false;
    document.getElementById('pvDiscount').textContent = '−' + formatINR(totals.discountAmount);
  } else {
    discLine.hidden = true;
  }

  const cgstLine = document.getElementById('pvCgstLine');
  const sgstLine = document.getElementById('pvSgstLine');
  const igstLine = document.getElementById('pvIgstLine');
  const taxStamp = document.getElementById('taxStamp');
  const taxNote = document.getElementById('taxNote');

  if (totals.effectiveTaxType === 'cgst_sgst') {
    cgstLine.hidden = false;
    sgstLine.hidden = false;
    igstLine.hidden = true;
    document.getElementById('pvCgst').textContent = formatINR(totals.cgst);
    document.getElementById('pvSgst').textContent = formatINR(totals.sgst);
    taxStamp.textContent = 'CGST + SGST';
    taxNote.textContent = 'Intra-state supply (seller state matches place of supply): tax is split into CGST and SGST.';
  } else if (totals.effectiveTaxType === 'igst') {
    cgstLine.hidden = true;
    sgstLine.hidden = true;
    igstLine.hidden = false;
    document.getElementById('pvIgst').textContent = formatINR(totals.igst);
    taxStamp.textContent = 'IGST';
    taxNote.textContent = 'Inter-state supply (place of supply differs from seller state): tax is charged as IGST.';
  } else if (totals.effectiveTaxType === 'zero_rated') {
    cgstLine.hidden = true;
    sgstLine.hidden = true;
    igstLine.hidden = true;
    taxStamp.textContent = 'ZERO-RATED (LUT)';
    taxNote.textContent = 'Supply meant for export under Letter of Undertaking (LUT) without payment of integrated tax.';
  } else {
    cgstLine.hidden = true;
    sgstLine.hidden = true;
    igstLine.hidden = true;
    taxStamp.textContent = CONFIG.preset === 'bill-of-supply' ? 'EXEMPT / COMPOSITION' : 'NO GST';
    taxNote.textContent =
      CONFIG.preset === 'bill-of-supply'
        ? 'Bill of Supply: issued for exempt supplies or by composition taxpayers (no GST charged).'
        : 'Tax lines omitted for this document type.';
  }

  const roundOffLine = document.getElementById('pvRoundOffLine');
  if (els.roundOffToggle.checked && totals.roundOff !== 0) {
    roundOffLine.hidden = false;
    const prefix = totals.roundOff > 0 ? '+' : '−';
    document.getElementById('pvRoundOff').textContent = prefix + formatINR(Math.abs(totals.roundOff));
  } else {
    roundOffLine.hidden = true;
  }

  document.getElementById('pvTotal').textContent = formatINR(totals.grandTotal);
  document.getElementById('pvWords').textContent = amountInWords(totals.grandTotal);

  const notesBlock = document.getElementById('notesBlock');
  const combinedNotes = [];
  if (els.noteReason && els.noteReason.value.trim()) {
    combinedNotes.push(`Reason: ${els.noteReason.value.trim()}`);
  }
  if (els.exportCurrency && els.exportCurrency.value && els.exportCurrency.value !== 'INR') {
    combinedNotes.push(`Export billing currency note: ${els.exportCurrency.value} (INR equivalent shown above)`);
  }
  if (els.notes.value.trim()) {
    combinedNotes.push(els.notes.value.trim());
  }
  if (combinedNotes.length > 0) {
    notesBlock.hidden = false;
    document.getElementById('pvNotes').textContent = combinedNotes.join('\n');
  } else {
    notesBlock.hidden = true;
  }

  const bankBlock = document.getElementById('bankBlock');
  const bankLines = [];
  if (els.bankAccName.value.trim()) bankLines.push(`Account holder: ${els.bankAccName.value.trim()}`);
  if (els.bankName.value.trim()) bankLines.push(`Bank: ${els.bankName.value.trim()}`);
  if (els.bankAccNo.value.trim()) bankLines.push(`A/c no: ${els.bankAccNo.value.trim()}`);
  if (els.bankIfsc.value.trim()) bankLines.push(`IFSC: ${els.bankIfsc.value.trim().toUpperCase()}`);
  if (els.bankUpi.value.trim()) bankLines.push(`UPI: ${els.bankUpi.value.trim()}`);
  if (bankLines.length > 0) {
    bankBlock.hidden = false;
    document.getElementById('pvBankLines').textContent = bankLines.join('  |  ');
  } else {
    bankBlock.hidden = true;
  }

  renderUpiQr(els.bankUpi.value, bizName, totals.grandTotal, els.invNo.value);

  saveProfile();
  saveDraft();
}

// PDF Generation (jsPDF lazy-loaded ONLY when clicked)
function pdfRupee(n) {
  const num = Number(n) || 0;
  const sign = num < 0 ? '-' : '';
  return (
    sign +
    'Rs. ' +
    Math.abs(num).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  );
}

async function generatePdf() {
  if (!validateForm()) return;

  const btn = els.downloadPdf;
  const origLabel = btn.textContent;
  btn.textContent = 'Preparing PDF...';
  btn.disabled = true;

  try {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      await loadScriptOnce('/assets/js/vendor/jspdf.umd.min.js');
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const marginX = 44;
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    let y = 50;

    if (logo && logo.dataUrl) {
      const maxW = 120;
      const maxH = 40;
      const scale = Math.min(maxW / logo.width, maxH / logo.height, 1);
      const w = logo.width * scale;
      const h = logo.height * scale;
      const fmtType = logo.type === 'image/png' ? 'PNG' : 'JPEG';
      try {
        doc.addImage(logo.dataUrl, fmtType, marginX, 28, w, h);
        y = 28 + h + 20;
      } catch (e) {
        // skip invalid logo image
      }
    }

    const bizName = els.bizName.value.trim() || 'Your Business Name';
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(17);
    doc.setTextColor(11, 12, 12);
    doc.text(bizName, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(80, 90, 95);
    y += 15;
    const addrLines = doc.splitTextToSize(els.bizAddr.value.trim() || '', 250);
    if (addrLines.length) {
      doc.text(addrLines, marginX, y);
      y += addrLines.length * 11;
    }
    if (els.bizGstin.value.trim()) {
      doc.text(`GSTIN: ${els.bizGstin.value.trim().toUpperCase()}`, marginX, y + 3);
      y += 13;
    }
    const sellerStateObj = GST_STATES.find((s) => s.name === els.bizState.value);
    if (sellerStateObj) {
      doc.text(`State: ${sellerStateObj.name} (${sellerStateObj.code})`, marginX, y + 3);
      y += 13;
    }

    // Document meta (top right)
    let metaY = 50;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(11, 58, 110);
    doc.text(CONFIG.docTitle, pageW - marginX, metaY, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(11, 12, 12);
    metaY += 18;
    doc.text(`No: ${els.invNo.value.trim() || '—'}`, pageW - marginX, metaY, { align: 'right' });
    metaY += 13;
    doc.text(`Date: ${formatDateDisplay(els.invDate.value)}`, pageW - marginX, metaY, { align: 'right' });
    if (els.dueDate.value) {
      metaY += 13;
      doc.text(`Due: ${formatDateDisplay(els.dueDate.value)}`, pageW - marginX, metaY, { align: 'right' });
    }
    if (els.poNumber.value.trim()) {
      metaY += 13;
      doc.text(`Ref: ${els.poNumber.value.trim()}`, pageW - marginX, metaY, { align: 'right' });
    }
    if (els.lutNumber && els.lutNumber.value.trim()) {
      metaY += 13;
      doc.text(`LUT No: ${els.lutNumber.value.trim()}`, pageW - marginX, metaY, { align: 'right' });
    }
    if (els.origInvNo && els.origInvNo.value.trim()) {
      metaY += 13;
      const dTxt = els.origInvDate && els.origInvDate.value ? ` (${formatDateDisplay(els.origInvDate.value)})` : '';
      doc.text(`Orig. Inv: ${els.origInvNo.value.trim()}${dTxt}`, pageW - marginX, metaY, { align: 'right' });
    }

    y = Math.max(y + 18, metaY + 18);
    doc.setDrawColor(177, 180, 182);
    doc.line(marginX, y, pageW - marginX, y);
    y += 18;

    // Bill to
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(80, 90, 95);
    doc.text('BILL TO / RECIPIENT', marginX, y);
    y += 13;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(11, 12, 12);
    doc.text(els.custName.value.trim() || 'Customer name', marginX, y);
    y += 13;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(80, 90, 95);
    const custAddrLines = doc.splitTextToSize(els.custAddr.value.trim() || '', 320);
    if (custAddrLines.length) {
      doc.text(custAddrLines, marginX, y);
      y += custAddrLines.length * 12;
    }
    if (els.custGstin.value.trim()) {
      doc.text(`GSTIN: ${els.custGstin.value.trim().toUpperCase()}`, marginX, y);
      y += 12;
    }
    const posStateObj = GST_STATES.find((s) => s.name === els.placeOfSupply.value);
    doc.text(
      posStateObj
        ? `Place of supply: ${posStateObj.name} (${posStateObj.code})`
        : `Place of supply: ${els.placeOfSupply.value}`,
      marginX,
      y
    );
    y += 22;

    // Table header
    const cols = {
      desc: marginX,
      hsn: marginX + 195,
      qty: marginX + 275,
      rate: marginX + 355,
      gst: marginX + 415,
      amt: pageW - marginX
    };
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(11, 12, 12);
    doc.text('DESCRIPTION', cols.desc, y);
    doc.text('HSN/SAC', cols.hsn, y);
    doc.text('QTY', cols.qty, y, { align: 'right' });
    doc.text('RATE', cols.rate, y, { align: 'right' });
    doc.text('GST%', cols.gst, y, { align: 'right' });
    doc.text('AMOUNT', cols.amt, y, { align: 'right' });
    y += 6;
    doc.setDrawColor(11, 12, 12);
    doc.setLineWidth(1.2);
    doc.line(marginX, y, pageW - marginX, y);
    doc.setLineWidth(0.5);
    y += 15;

    const totals = calculateInvoiceTotals(getTotalsInput());
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);

    totals.items.forEach((it) => {
      if (y > pageH - 170) {
        doc.addPage();
        y = 50;
      }
      const descText = (it.desc || '—') + (it.discount > 0 ? ` (Disc ${it.discount}%)` : '');
      const descLines = doc.splitTextToSize(descText, 185);
      doc.setTextColor(11, 12, 12);
      doc.text(descLines, cols.desc, y);
      doc.setTextColor(80, 90, 95);
      doc.text(it.hsn || '—', cols.hsn, y);
      doc.setTextColor(11, 12, 12);
      doc.text(`${it.qty} ${it.unit || ''}`.trim(), cols.qty, y, { align: 'right' });
      doc.text(pdfRupee(it.rate), cols.rate, y, { align: 'right' });
      doc.text(`${it.gst}%`, cols.gst, y, { align: 'right' });
      doc.text(pdfRupee(it.taxable), cols.amt, y, { align: 'right' });
      const rowH = Math.max(descLines.length * 12, 14);
      y += rowH;
      doc.setDrawColor(220, 220, 220);
      doc.line(marginX, y, pageW - marginX, y);
      y += 11;
    });

    // Totals block
    y += 6;
    const totalsX = pageW - marginX;
    doc.setFontSize(9.5);
    doc.setTextColor(80, 90, 95);
    doc.text('Taxable subtotal', totalsX - 155, y);
    doc.setTextColor(11, 12, 12);
    doc.text(pdfRupee(totals.subtotal), totalsX, y, { align: 'right' });
    y += 15;

    if (totals.discountAmount > 0) {
      doc.setTextColor(80, 90, 95);
      doc.text('Additional discount', totalsX - 155, y);
      doc.setTextColor(11, 12, 12);
      doc.text('-' + pdfRupee(totals.discountAmount), totalsX, y, { align: 'right' });
      y += 15;
    }

    if (totals.effectiveTaxType === 'cgst_sgst') {
      doc.setTextColor(80, 90, 95);
      doc.text('CGST', totalsX - 155, y);
      doc.setTextColor(11, 12, 12);
      doc.text(pdfRupee(totals.cgst), totalsX, y, { align: 'right' });
      y += 15;
      doc.setTextColor(80, 90, 95);
      doc.text('SGST', totalsX - 155, y);
      doc.setTextColor(11, 12, 12);
      doc.text(pdfRupee(totals.sgst), totalsX, y, { align: 'right' });
      y += 15;
    } else if (totals.effectiveTaxType === 'igst') {
      doc.setTextColor(80, 90, 95);
      doc.text('IGST', totalsX - 155, y);
      doc.setTextColor(11, 12, 12);
      doc.text(pdfRupee(totals.igst), totalsX, y, { align: 'right' });
      y += 15;
    }

    if (els.roundOffToggle.checked && totals.roundOff !== 0) {
      doc.setTextColor(80, 90, 95);
      doc.text('Round off', totalsX - 155, y);
      doc.setTextColor(11, 12, 12);
      const rPrefix = totals.roundOff > 0 ? '+' : '-';
      doc.text(rPrefix + pdfRupee(Math.abs(totals.roundOff)), totalsX, y, { align: 'right' });
      y += 15;
    }

    doc.setDrawColor(11, 12, 12);
    doc.setLineWidth(1.2);
    doc.line(totalsX - 155, y, totalsX, y);
    y += 16;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Total', totalsX - 155, y);
    doc.text(pdfRupee(totals.grandTotal), totalsX, y, { align: 'right' });

    y += 18;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(80, 90, 95);
    const wordsLines = doc.splitTextToSize(amountInWords(totals.grandTotal), pageW - marginX * 2);
    doc.text(wordsLines, marginX, y);
    y += wordsLines.length * 11 + 12;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    const taxNoteTxt = document.getElementById('taxNote').textContent;
    doc.text(doc.splitTextToSize(taxNoteTxt, pageW - marginX * 2), marginX, y);
    y += 20;

    // Notes
    const notesTxt = document.getElementById('pvNotes').textContent;
    if (!document.getElementById('notesBlock').hidden && notesTxt) {
      if (y > pageH - 120) {
        doc.addPage();
        y = 50;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(11, 12, 12);
      doc.text('NOTES', marginX, y);
      y += 12;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(80, 90, 95);
      const nLines = doc.splitTextToSize(notesTxt, pageW - marginX * 2);
      doc.text(nLines, marginX, y);
      y += nLines.length * 11 + 14;
    }

    // Bank + UPI QR
    const bankTxt = document.getElementById('pvBankLines').textContent;
    const qrDataUrl = await renderUpiQr(els.bankUpi.value, bizName, totals.grandTotal, els.invNo.value);
    if ((!document.getElementById('bankBlock').hidden && bankTxt) || qrDataUrl) {
      if (y > pageH - 120) {
        doc.addPage();
        y = 50;
      }
      const blockStartY = y;
      if (bankTxt) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(11, 12, 12);
        doc.text('PAYMENT DETAILS', marginX, y);
        y += 12;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(80, 90, 95);
        const maxBankW = qrDataUrl ? pageW - marginX * 2 - 90 : pageW - marginX * 2;
        const bLines = doc.splitTextToSize(bankTxt, maxBankW);
        doc.text(bLines, marginX, y);
        y += bLines.length * 11 + 16;
      }
      if (qrDataUrl) {
        try {
          doc.addImage(qrDataUrl, 'PNG', pageW - marginX - 72, blockStartY, 72, 72);
          doc.setFontSize(7.5);
          doc.text('Scan to pay (UPI)', pageW - marginX - 36, blockStartY + 82, { align: 'center' });
          y = Math.max(y, blockStartY + 94);
        } catch (e) {
          // ignore QR image error
        }
      }
    }

    // Signature
    if (y > pageH - 100) {
      doc.addPage();
      y = 50;
    }
    const sigY = Math.max(y + 42, pageH - 80);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(11, 12, 12);
    doc.text(`For ${bizName}`, pageW - marginX - 160, sigY - 40);
    if (signatureImg && signatureImg.dataUrl) {
      const sMaxW = 120;
      const sMaxH = 30;
      const sScale = Math.min(sMaxW / signatureImg.width, sMaxH / signatureImg.height, 1);
      const sw = signatureImg.width * sScale;
      const sh = signatureImg.height * sScale;
      const sFmt = signatureImg.type === 'image/png' ? 'PNG' : 'JPEG';
      try {
        doc.addImage(signatureImg.dataUrl, sFmt, pageW - marginX - 160, sigY - sh - 4, sw, sh);
      } catch (e) {
        // ignore invalid signature
      }
    }
    doc.setDrawColor(11, 12, 12);
    doc.setLineWidth(0.8);
    doc.line(pageW - marginX - 160, sigY, pageW - marginX, sigY);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(80, 90, 95);
    doc.text('Authorised Signatory', pageW - marginX - 160, sigY + 12);

    const safeFile = (els.invNo.value.trim() || 'draft').replace(/[^a-zA-Z0-9_-]/g, '-');
    doc.save(`${CONFIG.preset}-${safeFile}.pdf`);
    announce('PDF downloaded.');
  } catch (err) {
    announce('Could not generate PDF. Try printing the invoice instead.');
  } finally {
    btn.textContent = origLabel;
    btn.disabled = false;
  }
}

// Event listeners
populateStateSelects();
initInvoiceDefaults();
loadProfile();
loadDraft();
applyUrlQueryOverrides();
renderItemRows();
updatePreview();

els.custState.addEventListener('change', () => {
  if (!posOverridden) {
    els.placeOfSupply.value = els.custState.value;
  }
  updatePreview();
});

els.placeOfSupply.addEventListener('change', () => {
  posOverridden = true;
  updatePreview();
});

[els.bizGstin, els.custGstin].forEach((inp) => {
  inp.addEventListener('blur', () => {
    const res = validateGstin(inp.value);
    if (!res.valid) {
      setFieldError(inp, res.error);
    } else {
      setFieldError(inp, null);
      if (res.normalized) inp.value = res.normalized;
    }
  });
  inp.addEventListener('input', () => setFieldError(inp, null));
});

[els.bizName, els.custName, els.invNo].forEach((inp) => {
  inp.addEventListener('input', () => setFieldError(inp, null));
});

els.itemsList.addEventListener('input', (e) => {
  const idx = e.target.dataset.idx;
  const field = e.target.dataset.field;
  if (idx === undefined || !field) return;
  items[idx][field] = e.target.value;
  const qty = Math.max(0, toNum(items[idx].qty));
  const rate = Math.max(0, toNum(items[idx].rate));
  const discPct = Math.max(0, Math.min(100, toNum(items[idx].discount)));
  const taxable = round2(qty * rate * (1 - discPct / 100));
  const amtEl = els.itemsList.querySelector(`[data-amt-idx="${idx}"]`);
  if (amtEl) amtEl.textContent = formatINR(taxable);
  updatePreview();
});

els.itemsList.addEventListener('change', (e) => {
  const idx = e.target.dataset.idx;
  const field = e.target.dataset.field;
  if (idx === undefined || field !== 'unit') return;
  items[idx].unit = e.target.value;
  updatePreview();
});

els.itemsList.addEventListener('click', (e) => {
  const btn = e.target.closest('.del-row');
  if (!btn) return;
  const idx = Number(btn.dataset.idx);
  if (items.length > 1) {
    items.splice(idx, 1);
    renderItemRows();
    updatePreview();
  }
});

els.addRow.addEventListener('click', () => {
  items.push(createBlankItem());
  renderItemRows();
  updatePreview();
  const lastDesc = els.itemsList.querySelector(`#item-desc-${items.length - 1}`);
  if (lastDesc) lastDesc.focus();
});

els.bizLogo.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  readUploadedImage(file, els.bizLogo, (imgObj) => {
    logo = imgObj;
    renderImageThumb(logo, els.logoThumbWrap, els.logoThumb);
    updatePreview();
  });
});

els.removeLogo.addEventListener('click', () => {
  logo = null;
  els.bizLogo.value = '';
  renderImageThumb(null, els.logoThumbWrap, els.logoThumb);
  updatePreview();
});

els.bizSignature.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  readUploadedImage(file, els.bizSignature, (imgObj) => {
    signatureImg = imgObj;
    renderImageThumb(signatureImg, els.sigThumbWrap, els.sigThumb);
    updatePreview();
  });
});

els.removeSignature.addEventListener('click', () => {
  signatureImg = null;
  els.bizSignature.value = '';
  renderImageThumb(null, els.sigThumbWrap, els.sigThumb);
  updatePreview();
});

[
  els.bizName,
  els.bizAddr,
  els.bizGstin,
  els.bizState,
  els.custName,
  els.custAddr,
  els.custGstin,
  els.invNo,
  els.invDate,
  els.dueDate,
  els.poNumber,
  els.lutNumber,
  els.exportCurrency,
  els.origInvNo,
  els.origInvDate,
  els.noteReason,
  els.discountValue,
  els.discountType,
  els.bankAccName,
  els.bankName,
  els.bankAccNo,
  els.bankIfsc,
  els.bankUpi,
  els.notes
].forEach((el) => {
  if (el) el.addEventListener('input', updatePreview);
});

[els.remember, els.roundOffToggle, els.showUpiQr].forEach((el) => {
  if (el) el.addEventListener('change', updatePreview);
});

els.downloadPdf.addEventListener('click', generatePdf);
if (els.downloadPdfMobile) {
  els.downloadPdfMobile.addEventListener('click', generatePdf);
}
els.printInvoice.addEventListener('click', () => {
  if (!validateForm()) return;
  window.print();
});
els.clearSavedData.addEventListener('click', clearAllSavedData);

if (els.shareWhatsapp) {
  els.shareWhatsapp.addEventListener('click', () => {
    const totals = calculateInvoiceTotals(getTotalsInput());
    const msg = `${CONFIG.docTitle} ${els.invNo.value.trim()} from ${
      els.bizName.value.trim() || 'us'
    }\nAmount: ${formatINR(totals.grandTotal)}\n\n(Generated locally on GstFox — attach the downloaded PDF before sending.)`;
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
}

if (els.shareEmail) {
  els.shareEmail.addEventListener('click', () => {
    const totals = calculateInvoiceTotals(getTotalsInput());
    const subject = `${CONFIG.docTitle} ${els.invNo.value.trim()} from ${els.bizName.value.trim() || 'us'}`;
    const body = `Hello ${els.custName.value.trim() || ''},\n\nPlease find the attached ${CONFIG.docTitle.toLowerCase()}.\nTotal amount: ${formatINR(totals.grandTotal)}\n\nRegards,\n${els.bizName.value.trim() || ''}`;
    window.open(
      'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body),
      '_blank',
      'noopener'
    );
  });
}
