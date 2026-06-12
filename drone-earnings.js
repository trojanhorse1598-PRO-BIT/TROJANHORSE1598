// ============================================================
//  DroneVest — Earnings Page Logic
// ============================================================

function isWeekday(date) {
  const d = date.getDay();
  return d !== 0 && d !== 6;
}

function renderEarnings() {
  const portfolio  = getPortfolio();
  const summaryEl  = document.getElementById('earn-summary');
  const breakdownEl = document.getElementById('earn-breakdown');
  const historyBody = document.getElementById('history-body');
  const histTable  = document.getElementById('history-table');
  const emptyEl    = document.getElementById('earn-empty');

  if (portfolio.length === 0) {
    summaryEl.innerHTML  = '';
    breakdownEl.innerHTML = '';
    histTable.style.display = 'none';
    emptyEl.style.display   = 'flex';
    renderWeekCalendar([]);
    return;
  }

  emptyEl.style.display   = 'none';
  histTable.style.display = 'table';

  let totalEarned = 0, todayTotal = 0, weekTotal = 0, allDailyRate = 0;

  // Build history rows
  const rows = [];
  const now  = new Date();

  portfolio.forEach(item => {
    const drone = getDroneById(item.id);
    if (!drone) return;

    const dailyRate  = drone.totalIncome / drone.lockDays;
    allDailyRate    += dailyRate;
    const elapsed    = workingDaysElapsed(item.purchaseDate);
    const done       = Math.min(elapsed, drone.lockDays);
    totalEarned     += done * dailyRate;

    // Today's earning
    if (isWeekday(now) && elapsed > 0 && elapsed <= drone.lockDays) {
      todayTotal += dailyRate;
    }

    // This week Mon–Fri payouts
    const weekStart = getWeekStart(now);
    for (let i = 0; i < 5; i++) {
      const d = new Date(weekStart);
      d.setDate(d.getDate() + i);
      if (d <= now) {
        const wd = workingDaysElapsed(item.purchaseDate);
        if (wd > 0 && wd <= drone.lockDays) weekTotal += dailyRate;
      }
    }

    // History: one row per completed working day (up to last 10)
    for (let day = 1; day <= Math.min(done, 10); day++) {
      const payDate = addWorkingDays(item.purchaseDate, day);
      rows.push({
        date: payDate,
        drone: drone.name,
        emoji: drone.emoji,
        rate: dailyRate,
        amount: dailyRate,
        status: payDate <= now ? 'Paid' : 'Pending',
        color: drone.colors[0],
      });
    }
  });

  // Sort history newest first
  rows.sort((a, b) => b.date - a.date);

  // Summary
  summaryEl.innerHTML = `
    <div class="es-card">
      <div class="es-icon">💰</div>
      <div>
        <p class="es-val">${fmtMoney(totalEarned)}</p>
        <p class="es-label">Total Earned</p>
      </div>
    </div>
    <div class="es-card">
      <div class="es-icon" style="color:#4ade80;">📅</div>
      <div>
        <p class="es-val" style="color:#4ade80;">${fmtMoney(isWeekday(now) ? allDailyRate : 0)}</p>
        <p class="es-label">Today's Payout${!isWeekday(now) ? ' (Weekend — No payout)' : ''}</p>
      </div>
    </div>
    <div class="es-card">
      <div class="es-icon" style="color:#a78bfa;">📆</div>
      <div>
        <p class="es-val" style="color:#a78bfa;">${fmtMoney(allDailyRate * 5)}</p>
        <p class="es-label">This Week (Est.)</p>
      </div>
    </div>
    <div class="es-card">
      <div class="es-icon" style="color:#00d2ff;">⚡</div>
      <div>
        <p class="es-val" style="color:#00d2ff;">${fmtMoney(allDailyRate)}</p>
        <p class="es-label">Daily Rate</p>
      </div>
    </div>
  `;

  // Weekly calendar
  renderWeekCalendar(portfolio);

  // Per-drone breakdown
  breakdownEl.innerHTML = '';
  const seen = {};
  portfolio.forEach(item => {
    const drone = getDroneById(item.id);
    if (!drone) return;
    const key = drone.id;
    if (!seen[key]) seen[key] = { drone, count: 0, earned: 0 };
    const elapsed = workingDaysElapsed(item.purchaseDate);
    const done = Math.min(elapsed, drone.lockDays);
    seen[key].earned += done * (drone.totalIncome / drone.lockDays);
    seen[key].count++;
  });

  Object.values(seen).forEach(({ drone, count, earned }) => {
    const daily = drone.totalIncome / drone.lockDays;
    const div = document.createElement('div');
    div.className = 'earn-drone-row';
    div.innerHTML = `
      <div class="edr-icon" style="color:${drone.colors[0]}; text-shadow:0 0 16px ${drone.colors[0]}80;">${drone.emoji}</div>
      <div class="edr-info">
        <p class="edr-name" style="color:${drone.colors[0]};">${drone.name} <span class="edr-qty">×${count}</span></p>
        <p class="edr-sub">${drone.lockDays} accumulative days · UGX ${drone.price.toLocaleString()} per unit</p>
      </div>
      <div class="edr-amounts">
        <div class="edr-amt">
          <span>Daily</span>
          <strong style="color:#4ade80;">${fmtMoneyFull(daily * count)}</strong>
        </div>
        <div class="edr-amt">
          <span>Earned</span>
          <strong style="color:#4ade80;">${fmtMoneyFull(earned)}</strong>
        </div>
        <div class="edr-amt">
          <span>Total</span>
          <strong style="color:${drone.colors[0]};">${fmtMoneyFull(drone.totalIncome * count)}</strong>
        </div>
      </div>
    `;
    breakdownEl.appendChild(div);
  });

  // History table
  historyBody.innerHTML = '';
  if (rows.length === 0) {
    historyBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:24px;">No payout history yet — check back after a working day.</td></tr>`;
  } else {
    rows.forEach(row => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${row.date.toLocaleDateString('en-UG',{weekday:'short',month:'short',day:'numeric',year:'numeric'})}</td>
        <td>${row.emoji} <span style="color:${row.color}">${row.drone}</span></td>
        <td>${fmtMoneyFull(row.rate)}</td>
        <td style="color:#4ade80; font-weight:700;">${fmtMoneyFull(row.amount)}</td>
        <td><span class="status-pill ${row.status === 'Paid' ? 'pill-paid' : 'pill-pending'}">${row.status}</span></td>
      `;
      historyBody.appendChild(tr);
    });
  }
}

function getWeekStart(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day; // Monday
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function renderWeekCalendar(portfolio) {
  const calEl = document.getElementById('week-calendar');
  const now   = new Date();
  const weekStart = getWeekStart(now);
  const days  = ['Mon','Tue','Wed','Thu','Fri'];

  let totalDailyRate = 0;
  portfolio.forEach(item => {
    const drone = getDroneById(item.id);
    if (!drone) return;
    const elapsed = workingDaysElapsed(item.purchaseDate);
    if (elapsed > 0 && elapsed <= drone.lockDays) {
      totalDailyRate += drone.totalIncome / drone.lockDays;
    }
  });

  calEl.innerHTML = '';
  days.forEach((day, i) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    const isToday   = d.toDateString() === now.toDateString();
    const isPast    = d < now && !isToday;
    const isFuture  = d > now;

    const div = document.createElement('div');
    div.className = `cal-day ${isToday ? 'cal-today' : ''} ${isPast ? 'cal-past' : ''} ${isFuture ? 'cal-future' : ''}`;
    div.innerHTML = `
      <p class="cal-day-name">${day}</p>
      <p class="cal-date">${d.getDate()}</p>
      <p class="cal-amount">${totalDailyRate > 0 ? fmtMoney(totalDailyRate) : '—'}</p>
      <p class="cal-status">${isPast ? '✅ Paid' : isToday ? '⚡ Today' : '⏳ Upcoming'}</p>
    `;
    calEl.appendChild(div);
  });

  // Weekend indicators
  ['Sat','Sun'].forEach(d => {
    const div = document.createElement('div');
    div.className = 'cal-day cal-weekend';
    div.innerHTML = `
      <p class="cal-day-name">${d}</p>
      <p class="cal-date">—</p>
      <p class="cal-amount" style="color:var(--text-muted);">Rest</p>
      <p class="cal-status" style="color:var(--text-muted);">🚫 No payout</p>
    `;
    calEl.appendChild(div);
  });
}

renderEarnings();
setInterval(renderEarnings, 60000);
