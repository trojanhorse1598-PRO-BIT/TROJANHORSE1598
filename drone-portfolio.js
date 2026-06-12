// ============================================================
//  DroneVest — Portfolio Page Logic
// ============================================================

function renderPortfolio() {
  const portfolio  = getPortfolio();
  const listEl     = document.getElementById('portfolio-list');
  const summaryEl  = document.getElementById('port-summary');
  const emptyEl    = document.getElementById('empty-state');

  if (portfolio.length === 0) {
    emptyEl.style.display    = 'flex';
    summaryEl.style.display  = 'none';
    listEl.innerHTML         = '';
    return;
  }

  emptyEl.style.display   = 'none';
  summaryEl.style.display = 'grid';

  // Aggregate totals
  let totalInvested = 0, totalEarned = 0, totalProjected = 0, active = 0;

  portfolio.forEach(item => {
    const drone = getDroneById(item.id);
    if (!drone) return;
    const elapsed  = workingDaysElapsed(item.purchaseDate);
    const done     = Math.min(elapsed, drone.lockDays);
    const dailyRate = drone.totalIncome / drone.lockDays;
    const earned   = done * dailyRate;

    totalInvested  += drone.price;
    totalEarned    += earned;
    totalProjected += drone.totalIncome;
    if (elapsed < drone.lockDays) active++;
  });

  // Summary cards
  summaryEl.innerHTML = `
    <div class="ps-card">
      <div class="ps-icon">💰</div>
      <div>
        <p class="ps-val">${fmtMoney(totalInvested)}</p>
        <p class="ps-label">Total Invested</p>
      </div>
    </div>
    <div class="ps-card">
      <div class="ps-icon" style="color:#4ade80;">📈</div>
      <div>
        <p class="ps-val" style="color:#4ade80;">${fmtMoney(totalEarned)}</p>
        <p class="ps-label">Earned So Far</p>
      </div>
    </div>
    <div class="ps-card">
      <div class="ps-icon" style="color:#a78bfa;">🎯</div>
      <div>
        <p class="ps-val" style="color:#a78bfa;">${fmtMoney(totalProjected)}</p>
        <p class="ps-label">Total Projected</p>
      </div>
    </div>
    <div class="ps-card">
      <div class="ps-icon" style="color:#00d2ff;">🚁</div>
      <div>
        <p class="ps-val" style="color:#00d2ff;">${active}</p>
        <p class="ps-label">Active Drones</p>
      </div>
    </div>
  `;

  // Individual drone cards
  listEl.innerHTML = '';
  portfolio.forEach((item, idx) => {
    const drone = getDroneById(item.id);
    if (!drone) return;

    const elapsed   = workingDaysElapsed(item.purchaseDate);
    const done      = Math.min(elapsed, drone.lockDays);
    const remaining = Math.max(0, drone.lockDays - elapsed);
    const pct       = Math.min(100, (done / drone.lockDays) * 100).toFixed(1);
    const dailyRate = drone.totalIncome / drone.lockDays;
    const earned    = done * dailyRate;
    const maturity  = addWorkingDays(item.purchaseDate, drone.lockDays);
    const isComplete = elapsed >= drone.lockDays;

    const card = document.createElement('div');
    card.className = 'port-card';
    card.innerHTML = `
      <div class="port-card-left" style="background: linear-gradient(135deg, ${drone.colors[0]}33, ${drone.colors[1]}55);">
        <div class="port-emoji" style="color:${drone.colors[0]}; text-shadow:0 0 24px ${drone.colors[0]}80;">${drone.emoji}</div>
        <div class="port-series" style="color:${drone.colors[0]};">${drone.series} Series</div>
      </div>
      <div class="port-card-right">
        <div class="port-card-top">
          <div>
            <h3 class="port-name" style="color:${drone.colors[0]};">${drone.name}</h3>
            <p class="port-bought">Purchased: ${new Date(item.purchaseDate).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</p>
          </div>
          <div class="port-status ${isComplete ? 'status-done' : 'status-active'}">
            ${isComplete ? '✅ Complete' : '⚡ Active'}
          </div>
        </div>

        <div class="port-progress-wrap">
          <div class="port-progress-bar">
            <div class="port-progress-fill" style="width:${pct}%; background: linear-gradient(90deg, ${drone.colors[0]}, ${drone.colors[1]});"></div>
          </div>
          <span class="port-pct">${pct}%</span>
        </div>

        <div class="port-stats-row">
          <div class="port-stat">
            <span>Invested</span>
            <strong>${fmtMoneyFull(drone.price)}</strong>
          </div>
          <div class="port-stat">
            <span>Daily Income</span>
            <strong style="color:#4ade80;">${fmtMoneyFull(dailyRate)}</strong>
          </div>
          <div class="port-stat">
            <span>Earned</span>
            <strong style="color:#4ade80;">${fmtMoneyFull(earned)}</strong>
          </div>
          <div class="port-stat">
            <span>${isComplete ? 'Matured' : 'Accumulative Days'}</span>
            <strong style="color:${drone.colors[0]};">${maturity.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</strong>
          </div>
          <div class="port-stat">
            <span>${isComplete ? 'Total Earned' : 'Days Remaining'}</span>
            <strong>${isComplete ? fmtMoneyFull(drone.totalIncome) : remaining + ' days'}</strong>
          </div>
          <div class="port-stat">
            <span>Total Income</span>
            <strong style="color:${drone.colors[0]};">${fmtMoneyFull(drone.totalIncome)}</strong>
          </div>
        </div>
      </div>
    `;
    listEl.appendChild(card);
  });
}

renderPortfolio();

// Auto-refresh every 60s
setInterval(renderPortfolio, 60000);
