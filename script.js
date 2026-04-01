const state = {
  mode: 'latest',
  type: 'all',
  sort: 'updated_desc',
  pageSize: 25,
  page: 1,
  autoRefresh: true,
  columns: {
    type: true,
    name: true,
    karat: true,
    purity: true,
    buy: true,
    sell: true,
    changePct: true,
    updated: true,
  },
};

const columns = [
  { key: 'type', label: 'Type' },
  { key: 'name', label: 'Tên' },
  { key: 'karat', label: 'Karat' },
  { key: 'purity', label: 'Hàm lượng' },
  { key: 'buy', label: 'Mua' },
  { key: 'sell', label: 'Bán' },
  { key: 'changePct', label: 'pt' },
  { key: 'updated', label: 'Cập nhật' },
];

const latestRows = [
  { type: 'gold', name: 'Vàng miếng SJC', karat: '24K', purity: '99.99%', buy: 9860000, sell: 10050000, changePct: 0.35, updated: '2026-04-02 09:15' },
  { type: 'gold', name: 'Nhẫn tròn trơn', karat: '24K', purity: '99.99%', buy: 9810000, sell: 9990000, changePct: 0.28, updated: '2026-04-02 09:15' },
  { type: 'gold', name: 'Vàng nữ trang', karat: '18K', purity: '75.00%', buy: 7200000, sell: 7600000, changePct: -0.12, updated: '2026-04-02 09:15' },
  { type: 'silver', name: 'Bạc thỏi 999', karat: '999', purity: '99.90%', buy: 116000, sell: 129000, changePct: 0.74, updated: '2026-04-02 09:15' },
  { type: 'silver', name: 'Bạc nữ trang', karat: '925', purity: '92.50%', buy: 78000, sell: 98000, changePct: 0.22, updated: '2026-04-02 09:15' },
  { type: 'gold', name: 'Vàng 14K', karat: '14K', purity: '58.30%', buy: 5300000, sell: 5750000, changePct: -0.21, updated: '2026-04-02 09:15' },
  { type: 'gold', name: 'Vàng 10K', karat: '10K', purity: '41.70%', buy: 3780000, sell: 4220000, changePct: 0.18, updated: '2026-04-02 09:15' },
  { type: 'silver', name: 'Bạc nguyên liệu', karat: '999', purity: '99.99%', buy: 112000, sell: 124000, changePct: -0.09, updated: '2026-04-02 09:15' },
];

const historyRows = [
  { type: 'gold', name: 'Vàng miếng SJC', karat: '24K', purity: '99.99%', buy: 9780000, sell: 9960000, changePct: 0.16, updated: '2026-04-01 16:40' },
  { type: 'gold', name: 'Nhẫn tròn trơn', karat: '24K', purity: '99.99%', buy: 9740000, sell: 9920000, changePct: 0.11, updated: '2026-04-01 14:10' },
  { type: 'silver', name: 'Bạc thỏi 999', karat: '999', purity: '99.90%', buy: 114000, sell: 127000, changePct: 0.42, updated: '2026-04-01 12:35' },
  { type: 'gold', name: 'Vàng nữ trang', karat: '18K', purity: '75.00%', buy: 7180000, sell: 7580000, changePct: -0.18, updated: '2026-04-01 11:05' },
  { type: 'silver', name: 'Bạc nữ trang', karat: '925', purity: '92.50%', buy: 77500, sell: 96500, changePct: 0.08, updated: '2026-04-01 09:50' },
  { type: 'gold', name: 'Vàng 14K', karat: '14K', purity: '58.30%', buy: 5280000, sell: 5710000, changePct: -0.07, updated: '2026-03-31 17:25' },
  { type: 'gold', name: 'Vàng 10K', karat: '10K', purity: '41.70%', buy: 3750000, sell: 4200000, changePct: 0.05, updated: '2026-03-31 13:15' },
  { type: 'silver', name: 'Bạc nguyên liệu', karat: '999', purity: '99.99%', buy: 111000, sell: 122000, changePct: -0.12, updated: '2026-03-31 08:30' },
];

const els = {
  refreshAllBtn: document.getElementById('refreshAllBtn'),
  autoRefreshToggle: document.getElementById('autoRefreshToggle'),
  sortSelect: document.getElementById('sortSelect'),
  pageSizeSelect: document.getElementById('pageSizeSelect'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  tableHeadRow: document.getElementById('tableHeadRow'),
  tableBody: document.getElementById('tableBody'),
  tableStatus: document.getElementById('tableStatus'),
  pageInfo: document.getElementById('pageInfo'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  columnToggles: document.getElementById('columnToggles'),
};

const currencyVND = new Intl.NumberFormat('vi-VN');
const currencyUSD = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function formatVND(num) {
  return `${currencyVND.format(num)} đ`;
}

function formatUSD(num) {
  return `$${currencyUSD.format(num)}`;
}

function formatPct(num) {
  const sign = num > 0 ? '+' : '';
  return `${sign}${num.toFixed(2)}%`;
}

function getTableRows() {
  const source = state.mode === 'latest' ? latestRows : historyRows;
  let rows = [...source];

  if (state.type !== 'all') {
    rows = rows.filter(row => row.type === state.type);
  }

  rows.sort((a, b) => {
    switch (state.sort) {
      case 'updated_asc': return a.updated.localeCompare(b.updated);
      case 'updated_desc': return b.updated.localeCompare(a.updated);
      case 'buy_asc': return a.buy - b.buy;
      case 'buy_desc': return b.buy - a.buy;
      case 'sell_asc': return a.sell - b.sell;
      case 'sell_desc': return b.sell - a.sell;
      case 'name_asc': return a.name.localeCompare(b.name, 'vi');
      case 'name_desc': return b.name.localeCompare(a.name, 'vi');
      default: return 0;
    }
  });

  return rows;
}

function getPagedRows(rows) {
  if (state.pageSize === 'all') return rows;
  const start = (state.page - 1) * state.pageSize;
  return rows.slice(start, start + state.pageSize);
}

function renderTableHead() {
  const visibleColumns = columns.filter(col => state.columns[col.key]);
  els.tableHeadRow.innerHTML = visibleColumns.map(col => `<th>${col.label}</th>`).join('');
}

function renderTableBody() {
  const rows = getTableRows();
  const totalPages = state.pageSize === 'all' ? 1 : Math.max(1, Math.ceil(rows.length / state.pageSize));
  if (state.page > totalPages) state.page = totalPages;
  const pagedRows = getPagedRows(rows);
  const visibleColumns = columns.filter(col => state.columns[col.key]);

  els.tableBody.innerHTML = pagedRows.map(row => {
    const typeTag = row.type === 'gold'
      ? '<span class="table-tag table-tag--gold">Vàng</span>'
      : '<span class="table-tag table-tag--silver">Bạc</span>';

    const changeClass = row.changePct > 0 ? 'price-up' : row.changePct < 0 ? 'price-down' : '';

    const cellMap = {
      type: typeTag,
      name: row.name,
      karat: row.karat,
      purity: row.purity,
      buy: formatVND(row.buy),
      sell: formatVND(row.sell),
      changePct: `<span class="${changeClass}">${formatPct(row.changePct)}</span>`,
      updated: row.updated,
    };

    return `<tr>${visibleColumns.map(col => `<td>${cellMap[col.key]}</td>`).join('')}</tr>`;
  }).join('') || '<tr><td colspan="8">Không có dữ liệu.</td></tr>';

  const firstItem = rows.length === 0 ? 0 : ((state.page - 1) * (state.pageSize === 'all' ? rows.length : state.pageSize)) + 1;
  const lastItem = rows.length === 0 ? 0 : state.pageSize === 'all' ? rows.length : Math.min(rows.length, state.page * state.pageSize);
  els.pageInfo.textContent = `Hiển thị ${firstItem}-${lastItem} / ${rows.length} mục`;
  els.prevBtn.disabled = state.page <= 1;
  els.nextBtn.disabled = state.page >= totalPages;
  els.tableStatus.textContent = state.mode === 'latest' ? 'Đang xem dữ liệu mới nhất' : 'Đang xem lịch sử';
}

function renderColumnToggles() {
  els.columnToggles.innerHTML = columns.map(col => `
    <label>
      <input type="checkbox" data-column-key="${col.key}" ${state.columns[col.key] ? 'checked' : ''}>
      <span>${col.label}</span>
    </label>
  `).join('');

  els.columnToggles.querySelectorAll('input[type="checkbox"]').forEach(input => {
    input.addEventListener('change', (event) => {
      state.columns[event.target.dataset.columnKey] = event.target.checked;
      renderTableHead();
      renderTableBody();
    });
  });
}

function bindSegmentedControls() {
  document.querySelectorAll('[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      state.page = 1;
      document.querySelectorAll('[data-mode]').forEach(el => el.classList.toggle('is-active', el === btn));
      renderTableBody();
    });
  });

  document.querySelectorAll('[data-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.type = btn.dataset.type;
      state.page = 1;
      document.querySelectorAll('[data-type]').forEach(el => el.classList.toggle('is-active', el === btn));
      renderTableBody();
    });
  });
}

function bindTableControls() {
  els.sortSelect.addEventListener('change', () => {
    state.sort = els.sortSelect.value;
    state.page = 1;
    renderTableBody();
  });

  els.pageSizeSelect.addEventListener('change', () => {
    state.pageSize = els.pageSizeSelect.value === 'all' ? 'all' : Number(els.pageSizeSelect.value);
    state.page = 1;
    renderTableBody();
  });

  els.prevBtn.addEventListener('click', () => {
    if (state.page > 1) {
      state.page -= 1;
      renderTableBody();
    }
  });

  els.nextBtn.addEventListener('click', () => {
    const totalRows = getTableRows().length;
    const totalPages = state.pageSize === 'all' ? 1 : Math.max(1, Math.ceil(totalRows / state.pageSize));
    if (state.page < totalPages) {
      state.page += 1;
      renderTableBody();
    }
  });

  els.resetFiltersBtn.addEventListener('click', () => {
    state.mode = 'latest';
    state.type = 'all';
    state.sort = 'updated_desc';
    state.pageSize = 25;
    state.page = 1;
    state.columns = Object.fromEntries(columns.map(col => [col.key, true]));

    document.querySelectorAll('[data-mode]').forEach(el => el.classList.toggle('is-active', el.dataset.mode === 'latest'));
    document.querySelectorAll('[data-type]').forEach(el => el.classList.toggle('is-active', el.dataset.type === 'all'));
    els.sortSelect.value = 'updated_desc';
    els.pageSizeSelect.value = '25';

    renderColumnToggles();
    renderTableHead();
    renderTableBody();
  });
}

function setSpotCard(prefix, payload) {
  const priceEl = document.getElementById(`${prefix}Price`);
  const changeEl = document.getElementById(`${prefix}Change`);
  const lowEl = document.getElementById(`${prefix}Low`);
  const highEl = document.getElementById(`${prefix}High`);
  const updatedEl = document.getElementById(`${prefix}Updated`);

  const price = Number(payload.lastPrice);
  const low = Number(payload.lowPrice);
  const high = Number(payload.highPrice);
  const changePct = Number(payload.priceChangePercent);

  priceEl.textContent = formatUSD(price);
  lowEl.textContent = formatUSD(low);
  highEl.textContent = formatUSD(high);
  updatedEl.textContent = new Date().toLocaleString('vi-VN');

  changeEl.textContent = `${changePct > 0 ? '↑' : changePct < 0 ? '↓' : '→'} ${formatPct(changePct)} so với 24h`;
  changeEl.classList.remove('is-up', 'is-down', 'is-flat');
  changeEl.classList.add(changePct > 0 ? 'is-up' : changePct < 0 ? 'is-down' : 'is-flat');
}

async function fetchJson(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

async function loadWorldSpot() {
  try {
    const [gold, silver] = await Promise.all([
      fetchJson('https://api.binance.com/api/v3/ticker/24hr?symbol=PAXGUSDT'),
      fetchJson('https://fapi.binance.com/fapi/v1/ticker/24hr?symbol=XAGUSDT'),
    ]);

    setSpotCard('gold', gold);
    setSpotCard('silver', silver);
  } catch (error) {
    document.getElementById('goldPrice').textContent = 'Lỗi tải dữ liệu';
    document.getElementById('silverPrice').textContent = 'Lỗi tải dữ liệu';
    console.error(error);
  }
}

function bindHeaderControls() {
  els.refreshAllBtn.addEventListener('click', () => {
    loadWorldSpot();
    renderTableBody();
  });

  els.autoRefreshToggle.addEventListener('change', () => {
    state.autoRefresh = els.autoRefreshToggle.checked;
  });
}

function initAutoRefresh() {
  setInterval(() => {
    if (state.autoRefresh) loadWorldSpot();
  }, 30000);
}

function init() {
  bindSegmentedControls();
  bindTableControls();
  bindHeaderControls();
  renderColumnToggles();
  renderTableHead();
  renderTableBody();
  loadWorldSpot();
  initAutoRefresh();
}

document.addEventListener('DOMContentLoaded', init);
