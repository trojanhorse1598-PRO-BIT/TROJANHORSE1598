// ============================================================
//  Account Creation App — Full Logic
// ============================================================

let generatedOtp = '';
let countdownInterval = null;

// ── Utility ─────────────────────────────────────────────────
function $(id) { return document.getElementById(id); }

function showError(id, msg) {
  const el = $(id);
  if (el) { el.textContent = msg; }
}

function clearErrors(...ids) {
  ids.forEach(id => { const el = $(id); if (el) el.textContent = ''; });
}

function markInvalid(inputId, invalid) {
  const el = $(inputId);
  if (!el) return;
  if (invalid) el.classList.add('invalid');
  else el.classList.remove('invalid');
}

// ── Step Navigation ──────────────────────────────────────────
function goToStep(n) {
  // Hide all steps
  document.querySelectorAll('.form-step').forEach(el => el.classList.remove('active'));

  const target = $('step-' + n);
  if (target) target.classList.add('active');

  // Update step dots
  for (let i = 1; i <= 3; i++) {
    const dot = $('step-dot-' + i);
    if (!dot) continue;
    dot.classList.remove('active', 'done');
    if (i < n) dot.classList.add('done');
    else if (i === n) dot.classList.add('active');
  }

  // Update connector lines
  document.querySelectorAll('.step-line').forEach((line, idx) => {
    line.classList.toggle('done', idx + 1 < n);
  });
}

// ── Step 1 Validation ────────────────────────────────────────
function validateStep1() {
  clearErrors('err-fullname', 'err-email', 'err-username');
  let valid = true;

  const name = $('fullname').value.trim();
  const email = $('email').value.trim();
  const username = $('username').value.trim();

  if (!name || name.length < 2) {
    showError('err-fullname', 'Please enter your full name (min 2 characters).');
    markInvalid('fullname', true); valid = false;
  } else { markInvalid('fullname', false); }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    showError('err-email', 'Please enter a valid email address.');
    markInvalid('email', true); valid = false;
  } else { markInvalid('email', false); }

  if (!username || username.length < 3 || /\s/.test(username)) {
    showError('err-username', 'Username must be 3+ characters with no spaces.');
    markInvalid('username', true); valid = false;
  } else { markInvalid('username', false); }

  return valid;
}

// Override step 2 button click
window.goToStep = function(n) {
  if (n === 2 && !validateStep1()) return;
  _goToStep(n);
};

function _goToStep(n) {
  document.querySelectorAll('.form-step').forEach(el => el.classList.remove('active'));
  const target = $('step-' + n);
  if (target) target.classList.add('active');

  for (let i = 1; i <= 3; i++) {
    const dot = $('step-dot-' + i);
    if (!dot) continue;
    dot.classList.remove('active', 'done');
    if (i < n) dot.classList.add('done');
    else if (i === n) dot.classList.add('active');
  }

  document.querySelectorAll('.step-line').forEach((line, idx) => {
    line.classList.toggle('done', idx + 1 < n);
  });
}

// Re-assign after override
const _origGoToStep = window.goToStep;

// ── Password Strength ─────────────────────────────────────────
window.checkStrength = function(val) {
  const bar = $('strength-bar');
  const label = $('strength-label');
  if (!bar || !label) return;

  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const levels = [
    { pct: '0%',   color: 'transparent', text: '' },
    { pct: '25%',  color: '#ff6b8a',     text: '⚠️  Weak' },
    { pct: '50%',  color: '#f9a825',     text: '🔶 Fair' },
    { pct: '75%',  color: '#4fc3f7',     text: '🔷 Good' },
    { pct: '100%', color: '#4ade80',     text: '✅ Strong' },
  ];

  const lvl = levels[Math.min(score, 4)];
  bar.style.width = lvl.pct;
  bar.style.background = lvl.color;
  label.textContent = lvl.text;
  label.style.color = lvl.color;
};

// ── Toggle Password Visibility ────────────────────────────────
window.togglePassword = function(id, btn) {
  const input = $(id);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
};

// ── Send OTP ──────────────────────────────────────────────────
window.sendOtp = function() {
  clearErrors('err-password', 'err-confirm-password', 'err-phone');
  let valid = true;

  const pw = $('password').value;
  const cpw = $('confirm-password').value;
  const phone = $('phone').value.trim();

  if (!pw || pw.length < 8) {
    showError('err-password', 'Password must be at least 8 characters.');
    markInvalid('password', true); valid = false;
  } else { markInvalid('password', false); }

  if (pw !== cpw) {
    showError('err-confirm-password', 'Passwords do not match.');
    markInvalid('confirm-password', true); valid = false;
  } else { markInvalid('confirm-password', false); }

  const phoneRegex = /^[\d\s\-().+]{7,15}$/;
  if (!phone || !phoneRegex.test(phone)) {
    showError('err-phone', 'Enter a valid phone number.');
    markInvalid('phone', true); valid = false;
  } else { markInvalid('phone', false); }

  if (!valid) return;

  // Generate mock OTP
  generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

  const cc = $('country-code').value;
  $('otp-sent-to').textContent =
    `Code sent to ${cc} ${phone} — For demo, your OTP is: ${generatedOtp}`;

  _goToStep(3);
  startCountdown();

  // Auto-focus first OTP input
  const inputs = document.querySelectorAll('.otp-input');
  if (inputs[0]) inputs[0].focus();
};

// ── OTP Countdown ─────────────────────────────────────────────
function startCountdown(seconds = 30) {
  const resendBtn = $('resend-btn');
  const countdownEl = $('countdown');
  const timerText = $('timer-text');

  if (resendBtn) resendBtn.disabled = true;
  if (timerText) timerText.style.display = 'inline';

  let s = seconds;
  if (countdownEl) countdownEl.textContent = s;

  clearInterval(countdownInterval);
  countdownInterval = setInterval(() => {
    s--;
    if (countdownEl) countdownEl.textContent = s;
    if (s <= 0) {
      clearInterval(countdownInterval);
      if (timerText) timerText.style.display = 'none';
      if (resendBtn) resendBtn.disabled = false;
    }
  }, 1000);
}

// ── Resend OTP ────────────────────────────────────────────────
window.resendOtp = function() {
  generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
  $('otp-sent-to').textContent =
    `New code sent! For demo, your OTP is: ${generatedOtp}`;
  showError('err-otp', '');

  // Clear inputs
  document.querySelectorAll('.otp-input').forEach(inp => {
    inp.value = '';
    inp.classList.remove('filled', 'invalid');
  });
  document.querySelectorAll('.otp-input')[0].focus();
  startCountdown(30);
};

// ── Verify OTP ────────────────────────────────────────────────
window.verifyOtp = function() {
  const inputs = document.querySelectorAll('.otp-input');
  const entered = Array.from(inputs).map(i => i.value).join('');

  if (entered.length < 6) {
    showError('err-otp', 'Please enter all 6 digits.');
    inputs.forEach(i => i.classList.add('invalid'));
    return;
  }

  if (entered !== generatedOtp) {
    showError('err-otp', 'Incorrect code. Please try again.');
    inputs.forEach(i => {
      i.classList.add('invalid');
      i.classList.remove('filled');
    });
    // Shake + clear
    setTimeout(() => {
      inputs.forEach(i => { i.value = ''; i.classList.remove('invalid'); });
      inputs[0].focus();
    }, 600);
    return;
  }

  // Success!
  clearInterval(countdownInterval);
  document.querySelectorAll('.form-step').forEach(el => el.classList.remove('active'));
  $('step-success').classList.add('active');

  // Mark all dots done
  for (let i = 1; i <= 3; i++) {
    const dot = $('step-dot-' + i);
    if (dot) { dot.classList.remove('active'); dot.classList.add('done'); }
  }
  document.querySelectorAll('.step-line').forEach(l => l.classList.add('done'));
};

// ── OTP Input Auto-advance ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const otpInputs = document.querySelectorAll('.otp-input');

  otpInputs.forEach((input, idx) => {
    input.addEventListener('input', (e) => {
      const val = e.target.value.replace(/\D/g, '');
      e.target.value = val;

      if (val) {
        e.target.classList.add('filled');
        e.target.classList.remove('invalid');
        if (idx < otpInputs.length - 1) otpInputs[idx + 1].focus();
      } else {
        e.target.classList.remove('filled');
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && idx > 0) {
        otpInputs[idx - 1].focus();
        otpInputs[idx - 1].value = '';
        otpInputs[idx - 1].classList.remove('filled');
      }
      // Allow paste
      if (e.key === 'v' && (e.ctrlKey || e.metaKey)) return;
    });

    // Handle paste on any OTP box
    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData)
        .getData('text').replace(/\D/g, '').slice(0, 6);
      pasted.split('').forEach((ch, i) => {
        if (otpInputs[i]) {
          otpInputs[i].value = ch;
          otpInputs[i].classList.add('filled');
        }
      });
      const next = pasted.length < 6 ? pasted.length : 5;
      otpInputs[next].focus();
    });
  });

  // Live validation: remove red on fix
  $('fullname').addEventListener('input', () => markInvalid('fullname', false));
  $('email').addEventListener('input', () => markInvalid('email', false));
  $('username').addEventListener('input', () => markInvalid('username', false));
  $('confirm-password').addEventListener('input', () => markInvalid('confirm-password', false));
  $('phone').addEventListener('input', () => markInvalid('phone', false));
});
