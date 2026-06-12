// ============================================================
//  Trojan Horse — Store Page Logic
// ============================================================

let currentFilter = 'all';
let modalDrone    = null;
let modalQty      = 1;

// ── Render Drone Cards ───────────────────────────────────────
function renderDrones(filter) {
  const grid = document.getElementById('drone-grid');
  const list = filter === 'all'
    ? DRONE_CATALOGUE
    : DRONE_CATALOGUE.filter(d => d.series === filter.toUpperCase());

  grid.innerHTML = '';

  list.forEach(drone => {
    const dailyRate = drone.totalIncome / drone.investmentalDays;
    const svg       = (DRONE_SVGS && DRONE_SVGS[drone.svgKey]) ? DRONE_SVGS[drone.svgKey] : '';
    const tier      = (SERIES_LABEL && SERIES_LABEL[drone.series]) ? SERIES_LABEL[drone.series] : { name: drone.series, subtitle: '' };
    const card      = document.createElement('div');
    card.className  = 'drone-card';
    card.setAttribute('data-series', drone.series);

    card.innerHTML = `
      <div class="dc-image" style="background: linear-gradient(160deg, ${drone.colors[0]}20, ${drone.colors[1]}50);">
        <div class="dc-svg-wrap">${svg}</div>
        <div class="dc-series-badge" style="background:${drone.colors[0]}28; border-color:${drone.colors[0]}; color:${drone.colors[0]};">
          ${tier.name}
        </div>
        <div class="dc-tier-sub" style="color:${drone.colors[0]}cc;">${tier.subtitle}</div>
      </div>
      <div class="dc-info">
        <h3 class="dc-name" style="color:${drone.colors[0]};">${drone.name}</h3>
        <p class="dc-desc">${drone.desc}</p>
        <div class="dc-stats">
          <div class="dc-stat">
            <span class="dc-stat-label">Accumulative Days</span>
            <span class="dc-stat-val">${drone.investmentalDays} Days</span>
          </div>
          <div class="dc-stat">
            <span class="dc-stat-label">Price</span>
            <span class="dc-stat-val">${fmtMoneyFull(drone.price)}</span>
          </div>
          <div class="dc-stat">
            <span class="dc-stat-label">Daily Income</span>
            <span class="dc-stat-val" style="color:#4ade80;">${fmtMoneyFull(dailyRate)}</span>
          </div>
          <div class="dc-stat">
            <span class="dc-stat-label">Total Income</span>
            <span class="dc-stat-val total-income" style="color:${drone.colors[0]};">${fmtMoneyFull(drone.totalIncome)}</span>
          </div>
        </div>
        <button class="buy-btn" style="background: linear-gradient(135deg, ${drone.colors[0]}, ${drone.colors[1]});"
          onclick="openModal('${drone.id}')">
          🚁 Purchase Drone
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ── Filter ───────────────────────────────────────────────────
window.filterDrones = function(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderDrones(filter);
};

// ── Modal ────────────────────────────────────────────────────
window.openModal = function(id) {
  modalDrone = DRONE_CATALOGUE.find(d => d.id === id);
  modalQty   = 1;
  if (!modalDrone) return;

  const d        = modalDrone;
  const dailyRate = d.totalIncome / d.investmentalDays;
  const svg       = (DRONE_SVGS && DRONE_SVGS[d.svgKey]) ? DRONE_SVGS[d.svgKey] : '';
  const tier      = (SERIES_LABEL && SERIES_LABEL[d.series]) ? SERIES_LABEL[d.series] : { name: d.series, subtitle: '' };

  // SVG in modal icon slot
  const iconEl = document.getElementById('modal-icon');
  iconEl.innerHTML = svg;
  iconEl.style.color = d.colors[0];

  document.getElementById('modal-name').textContent = d.name;
  document.getElementById('modal-name').style.color = d.colors[0];
  document.getElementById('modal-tier').textContent = tier.name + ' · ' + tier.subtitle + ' · ' + d.desc;
  document.getElementById('modal-days').textContent = d.investmentalDays + ' accumulative';

  document.getElementById('modal-stats').innerHTML = `
    <div class="ms-item"><span>Price</span><strong>${fmtMoneyFull(d.price)}</strong></div>
    <div class="ms-item"><span>Daily Return</span><strong style="color:#4ade80;">${fmtMoneyFull(dailyRate)}</strong></div>
    <div class="ms-item"><span>Accumulative Days</span><strong>${d.investmentalDays} days</strong></div>
    <div class="ms-item"><span>Total Income</span><strong style="color:${d.colors[0]};">${fmtMoneyFull(d.totalIncome)}</strong></div>
  `;

  updateModal();

  document.getElementById('modal-backdrop').classList.add('show');
  document.getElementById('purchase-modal').classList.add('show');
};

window.closeModal = function() {
  document.getElementById('modal-backdrop').classList.remove('show');
  document.getElementById('purchase-modal').classList.remove('show');
};

window.changeQty = function(delta) {
  modalQty = Math.max(1, Math.min(99, modalQty + delta));
  updateModal();
};

function updateModal() {
  if (!modalDrone) return;
  document.getElementById('modal-qty').textContent        = modalQty;
  document.getElementById('modal-total').textContent      = fmtMoneyFull(modalDrone.price * modalQty);
  document.getElementById('modal-projected').textContent  = fmtMoneyFull(modalDrone.totalIncome * modalQty);
}

// ── Confirm Purchase ─────────────────────────────────────────
window.confirmPurchase = function() {
  if (!modalDrone) return;

  const portfolio = getPortfolio();
  const now       = new Date().toISOString();

  for (let i = 0; i < modalQty; i++) {
    portfolio.push({ id: modalDrone.id, purchaseDate: now, qty: 1 });
  }
  savePortfolio(portfolio);
  closeModal();

  const toast = document.getElementById('toast');
  toast.textContent = `✅ ${modalQty}× ${modalDrone.name} added to fleet!`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
};

// ── Init ─────────────────────────────────────────────────────
renderDrones('all');
