const app = document.getElementById('hsn-finder-app');
if (app) {
  const searchInput = document.getElementById('hsnSearch');
  const typeRadios = document.querySelectorAll('input[name="codeType"]');
  const clearBtn = document.getElementById('hsnClear');
  const countEl = document.getElementById('hsnResultCount');
  const tbody = document.getElementById('hsnTableBody');
  const copyStatus = document.getElementById('hsnCopyStatus');

  let dataset = [];

  function escapeHtml(s) {
    const d = document.createElement('div');
    d.textContent = s == null ? '' : String(s);
    return d.innerHTML;
  }

  function firstNumericRate(rateStr) {
    const match = String(rateStr || '').match(/\d+(\.\d+)?/);
    return match ? match[0] : '18';
  }

  function getSelectedType() {
    for (const r of typeRadios) {
      if (r.checked) return r.value;
    }
    return 'ALL';
  }

  function renderRows(rows) {
    if (!rows.length) {
      tbody.innerHTML =
        '<tr><td colspan="5">No matching HSN or SAC codes found in this 200-code list. Try a broader term like "software", "cotton", "consulting", or "steel".</td></tr>';
      return;
    }

    tbody.innerHTML = rows
      .map((item) => {
        const rateNum = firstNumericRate(item.gstRate);
        const targetPage = item.type === 'SAC' ? '/gst-invoice-format-for-freelancers/' : '/';
        const useUrl = `${targetPage}?hsn=${encodeURIComponent(item.code)}&rate=${encodeURIComponent(
          rateNum
        )}&desc=${encodeURIComponent(item.description.slice(0, 80))}`;
        return `<tr>
          <td class="mono"><strong>${escapeHtml(item.code)}</strong></td>
          <td>${escapeHtml(item.type)}</td>
          <td>${escapeHtml(item.description)}</td>
          <td class="mono">${escapeHtml(item.gstRate)}</td>
          <td class="hsn-actions">
            <button type="button" class="gov-button gov-button--secondary hsn-copy-btn" data-copy-code="${escapeHtml(
              item.code
            )}">Copy</button>
            <a href="${useUrl}">Use in invoice</a>
          </td>
        </tr>`;
      })
      .join('');
  }

  function filterAndRender() {
    const q = searchInput.value.trim().toLowerCase();
    const typeFilter = getSelectedType();

    const matches = dataset.filter((item) => {
      if (typeFilter !== 'ALL' && item.type !== typeFilter) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.gstRate.toLowerCase().includes(q)
      );
    });

    countEl.textContent = `Showing ${matches.length} of ${dataset.length} common codes`;
    renderRows(matches);
  }

  async function init() {
    try {
      const resp = await fetch('/assets/data/hsn-sac-codes.json');
      if (!resp.ok) throw new Error('Failed to load HSN/SAC dataset');
      dataset = await resp.json();
      filterAndRender();
    } catch (e) {
      countEl.textContent = 'Unable to load the searchable JSON dataset.';
    }
  }

  searchInput.addEventListener('input', filterAndRender);
  typeRadios.forEach((r) => r.addEventListener('change', filterAndRender));
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    typeRadios[0].checked = true;
    filterAndRender();
    searchInput.focus();
  });

  tbody.addEventListener('click', async (e) => {
    const btn = e.target.closest('.hsn-copy-btn');
    if (!btn) return;
    const code = btn.dataset.copyCode;
    try {
      await navigator.clipboard.writeText(code);
      copyStatus.textContent = `Copied code ${code} to clipboard.`;
      copyStatus.hidden = false;
    } catch (err) {
      copyStatus.textContent = `Code: ${code}`;
      copyStatus.hidden = false;
    }
  });

  init();
}
