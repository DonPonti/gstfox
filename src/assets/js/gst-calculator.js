import { calculateGstOnly, formatINR, amountInWords, toNum } from './invoice-calc.js';

const app = document.getElementById('gst-calculator-app');
if (app) {
  const amountInput = document.getElementById('calcAmount');
  const rateInput = document.getElementById('calcRate');
  const modeInputs = document.querySelectorAll('input[name="calcMode"]');
  const supplyInputs = document.querySelectorAll('input[name="calcSupply"]');
  const presetBtns = document.querySelectorAll('[data-rate-preset]');

  const outBase = document.getElementById('calcOutBase');
  const outCgstRow = document.getElementById('calcOutCgstRow');
  const outSgstRow = document.getElementById('calcOutSgstRow');
  const outIgstRow = document.getElementById('calcOutIgstRow');
  const outCgst = document.getElementById('calcOutCgst');
  const outSgst = document.getElementById('calcOutSgst');
  const outIgst = document.getElementById('calcOutIgst');
  const outCgstLabel = document.getElementById('calcOutCgstLabel');
  const outSgstLabel = document.getElementById('calcOutSgstLabel');
  const outIgstLabel = document.getElementById('calcOutIgstLabel');
  const outGstTotal = document.getElementById('calcOutGstTotal');
  const outGrand = document.getElementById('calcOutGrand');
  const outWords = document.getElementById('calcOutWords');

  function getSelectedValue(nodeList, fallback) {
    for (const el of nodeList) {
      if (el.checked) return el.value;
    }
    return fallback;
  }

  function update() {
    const amount = Math.max(0, toNum(amountInput.value));
    const rate = Math.max(0, toNum(rateInput.value));
    const mode = getSelectedValue(modeInputs, 'exclusive');
    const supplyType = getSelectedValue(supplyInputs, 'intra');

    const res = calculateGstOnly({ amount, rate, mode, supplyType });

    outBase.textContent = formatINR(res.baseAmount);
    outGstTotal.textContent = formatINR(res.gstAmount);
    outGrand.textContent = formatINR(res.totalAmount);
    outWords.textContent = amountInWords(res.totalAmount);

    if (supplyType === 'intra') {
      const halfRate = rate / 2;
      outCgstRow.hidden = false;
      outSgstRow.hidden = false;
      outIgstRow.hidden = true;
      outCgstLabel.textContent = `CGST (${halfRate}%)`;
      outSgstLabel.textContent = `SGST (${halfRate}%)`;
      outCgst.textContent = formatINR(res.cgst);
      outSgst.textContent = formatINR(res.sgst);
    } else {
      outCgstRow.hidden = true;
      outSgstRow.hidden = true;
      outIgstRow.hidden = false;
      outIgstLabel.textContent = `IGST (${rate}%)`;
      outIgst.textContent = formatINR(res.igst);
    }
  }

  amountInput.addEventListener('input', update);
  rateInput.addEventListener('input', update);
  modeInputs.forEach((el) => el.addEventListener('change', update));
  supplyInputs.forEach((el) => el.addEventListener('change', update));
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      rateInput.value = btn.dataset.ratePreset;
      update();
    });
  });

  update();
}
