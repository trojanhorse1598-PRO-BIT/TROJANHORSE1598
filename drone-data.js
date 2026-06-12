// ============================================================
//  Trojan Horse — Drone Catalogue
//  Currency: UGX | All days earn (weekends included)
//  Tiers: SCOUT → GUARDIAN → APEX → ZEUS
// ============================================================

// ── SVG Drone Illustrations (inline, unique per drone) ───────
const DRONE_SVGS = {

  // SCOUT TIER — lightweight recon frames
  S1: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="42" rx="22" ry="7" fill="#001833" stroke="#00d2ff" stroke-width="1.5"/>
    <rect x="53" y="35" width="14" height="14" rx="3" fill="#002a4a" stroke="#00d2ff" stroke-width="1"/>
    <circle cx="60" cy="42" r="4" fill="#00d2ff" opacity="0.8"/>
    <line x1="38" y1="42" x2="18" y2="30" stroke="#00d2ff" stroke-width="1.5"/>
    <line x1="82" y1="42" x2="102" y2="30" stroke="#00d2ff" stroke-width="1.5"/>
    <line x1="38" y1="42" x2="18" y2="54" stroke="#00d2ff" stroke-width="1.5"/>
    <line x1="82" y1="42" x2="102" y2="54" stroke="#00d2ff" stroke-width="1.5"/>
    <circle cx="18" cy="30" r="7" fill="none" stroke="#00d2ff" stroke-width="1.5"/>
    <circle cx="102" cy="30" r="7" fill="none" stroke="#00d2ff" stroke-width="1.5"/>
    <circle cx="18" cy="54" r="7" fill="none" stroke="#00d2ff" stroke-width="1.5"/>
    <circle cx="102" cy="54" r="7" fill="none" stroke="#00d2ff" stroke-width="1.5"/>
    <circle cx="18" cy="30" r="3" fill="#00d2ff" opacity="0.6"/>
    <circle cx="102" cy="30" r="3" fill="#00d2ff" opacity="0.6"/>
    <circle cx="18" cy="54" r="3" fill="#00d2ff" opacity="0.6"/>
    <circle cx="102" cy="54" r="3" fill="#00d2ff" opacity="0.6"/>
    <rect x="57" y="49" width="6" height="8" rx="1" fill="#00d2ff" opacity="0.7"/>
  </svg>`,

  S2: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <polygon points="60,28 80,52 60,58 40,52" fill="#001a3d" stroke="#0099ff" stroke-width="1.5"/>
    <circle cx="60" cy="43" r="6" fill="#0066cc" stroke="#00aaff" stroke-width="1"/>
    <line x1="40" y1="52" x2="20" y2="38" stroke="#0099ff" stroke-width="1.5"/>
    <line x1="80" y1="52" x2="100" y2="38" stroke="#0099ff" stroke-width="1.5"/>
    <line x1="40" y1="52" x2="22" y2="62" stroke="#0099ff" stroke-width="1.5"/>
    <line x1="80" y1="52" x2="98" y2="62" stroke="#0099ff" stroke-width="1.5"/>
    <circle cx="20" cy="38" r="7" fill="none" stroke="#0099ff" stroke-width="1.5"/>
    <circle cx="100" cy="38" r="7" fill="none" stroke="#0099ff" stroke-width="1.5"/>
    <circle cx="22" cy="62" r="7" fill="none" stroke="#0099ff" stroke-width="1.5"/>
    <circle cx="98" cy="62" r="7" fill="none" stroke="#0099ff" stroke-width="1.5"/>
    <circle cx="20" cy="38" r="3" fill="#0099ff" opacity="0.7"/>
    <circle cx="100" cy="38" r="3" fill="#0099ff" opacity="0.7"/>
    <circle cx="22" cy="62" r="3" fill="#0099ff" opacity="0.7"/>
    <circle cx="98" cy="62" r="3" fill="#0099ff" opacity="0.7"/>
    <rect x="55" y="52" width="10" height="5" rx="2" fill="#00aaff" opacity="0.8"/>
  </svg>`,

  S3: `<svg viewBox="0 0 140 70" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="70" cy="38" rx="40" ry="10" fill="#001828" stroke="#4fc3f7" stroke-width="1.5"/>
    <ellipse cx="70" cy="33" rx="18" ry="6" fill="#002a40" stroke="#4fc3f7" stroke-width="1"/>
    <polygon points="30,38 10,30 10,46" fill="#4fc3f7" opacity="0.5"/>
    <polygon points="110,38 130,30 130,46" fill="#4fc3f7" opacity="0.5"/>
    <rect x="63" y="44" width="14" height="5" rx="2" fill="#4fc3f7" opacity="0.7"/>
    <line x1="50" y1="33" x2="30" y2="20" stroke="#4fc3f7" stroke-width="1"/>
    <line x1="90" y1="33" x2="110" y2="20" stroke="#4fc3f7" stroke-width="1"/>
    <circle cx="30" cy="20" r="5" fill="none" stroke="#4fc3f7" stroke-width="1.5"/>
    <circle cx="110" cy="20" r="5" fill="none" stroke="#4fc3f7" stroke-width="1.5"/>
    <circle cx="30" cy="20" r="2" fill="#4fc3f7"/>
    <circle cx="110" cy="20" r="2" fill="#4fc3f7"/>
    <circle cx="70" cy="35" r="4" fill="#4fc3f7" opacity="0.6"/>
  </svg>`,

  S4: `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
    <rect x="42" y="35" width="36" height="20" rx="4" fill="#001525" stroke="#0096c7" stroke-width="1.5"/>
    <rect x="48" y="30" width="24" height="8" rx="2" fill="#002030" stroke="#0096c7" stroke-width="1"/>
    <line x1="42" y1="45" x2="16" y2="35" stroke="#0096c7" stroke-width="2"/>
    <line x1="78" y1="45" x2="104" y2="35" stroke="#0096c7" stroke-width="2"/>
    <line x1="42" y1="45" x2="16" y2="58" stroke="#0096c7" stroke-width="2"/>
    <line x1="78" y1="45" x2="104" y2="58" stroke="#0096c7" stroke-width="2"/>
    <ellipse cx="16" cy="35" rx="8" ry="4" fill="none" stroke="#0096c7" stroke-width="1.5"/>
    <ellipse cx="104" cy="35" rx="8" ry="4" fill="none" stroke="#0096c7" stroke-width="1.5"/>
    <ellipse cx="16" cy="58" rx="8" ry="4" fill="none" stroke="#0096c7" stroke-width="1.5"/>
    <ellipse cx="104" cy="58" rx="8" ry="4" fill="none" stroke="#0096c7" stroke-width="1.5"/>
    <rect x="56" y="55" width="8" height="12" rx="2" fill="#0096c7" opacity="0.8"/>
    <rect x="52" y="65" width="16" height="3" rx="1" fill="#0096c7" opacity="0.5"/>
  </svg>`,

  S5: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="40" r="20" fill="none" stroke="#48cae4" stroke-width="1.5" stroke-dasharray="4 2"/>
    <circle cx="60" cy="40" r="12" fill="#001c2e" stroke="#48cae4" stroke-width="1.5"/>
    <circle cx="60" cy="40" r="5" fill="#48cae4" opacity="0.9"/>
    <line x1="40" y1="40" x2="16" y2="28" stroke="#48cae4" stroke-width="1.5"/>
    <line x1="80" y1="40" x2="104" y2="28" stroke="#48cae4" stroke-width="1.5"/>
    <line x1="40" y1="40" x2="16" y2="52" stroke="#48cae4" stroke-width="1.5"/>
    <line x1="80" y1="40" x2="104" y2="52" stroke="#48cae4" stroke-width="1.5"/>
    <circle cx="16" cy="28" r="7" fill="none" stroke="#48cae4" stroke-width="1.5"/>
    <circle cx="104" cy="28" r="7" fill="none" stroke="#48cae4" stroke-width="1.5"/>
    <circle cx="16" cy="52" r="7" fill="none" stroke="#48cae4" stroke-width="1.5"/>
    <circle cx="104" cy="52" r="7" fill="none" stroke="#48cae4" stroke-width="1.5"/>
    <circle cx="16" cy="28" r="3" fill="#48cae4"/>
    <circle cx="104" cy="28" r="3" fill="#48cae4"/>
    <circle cx="16" cy="52" r="3" fill="#48cae4"/>
    <circle cx="104" cy="52" r="3" fill="#48cae4"/>
  </svg>`,

  S6: `<svg viewBox="0 0 140 70" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="70" cy="40" rx="45" ry="8" fill="#001020" stroke="#38bdf8" stroke-width="1.5"/>
    <ellipse cx="70" cy="36" rx="20" ry="6" fill="#001828" stroke="#38bdf8" stroke-width="1"/>
    <rect x="65" y="44" width="10" height="6" rx="2" fill="#38bdf8" opacity="0.7"/>
    <line x1="50" y1="36" x2="20" y2="22" stroke="#38bdf8" stroke-width="1.5"/>
    <line x1="90" y1="36" x2="120" y2="22" stroke="#38bdf8" stroke-width="1.5"/>
    <circle cx="20" cy="22" r="6" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
    <circle cx="120" cy="22" r="6" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
    <circle cx="20" cy="22" r="2.5" fill="#38bdf8"/>
    <circle cx="120" cy="22" r="2.5" fill="#38bdf8"/>
    <path d="M25,40 Q70,55 115,40" stroke="#38bdf8" stroke-width="1" fill="none" opacity="0.4"/>
  </svg>`,

  S7: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <polygon points="60,22 76,38 76,58 60,64 44,58 44,38" fill="#001520" stroke="#7dd3fc" stroke-width="1.5"/>
    <circle cx="60" cy="43" r="8" fill="#002030" stroke="#7dd3fc" stroke-width="1"/>
    <circle cx="60" cy="43" r="3" fill="#7dd3fc"/>
    <line x1="44" y1="38" x2="20" y2="25" stroke="#7dd3fc" stroke-width="1.5"/>
    <line x1="76" y1="38" x2="100" y2="25" stroke="#7dd3fc" stroke-width="1.5"/>
    <line x1="44" y1="58" x2="20" y2="65" stroke="#7dd3fc" stroke-width="1.5"/>
    <line x1="76" y1="58" x2="100" y2="65" stroke="#7dd3fc" stroke-width="1.5"/>
    <circle cx="20" cy="25" r="7" fill="none" stroke="#7dd3fc" stroke-width="1.5"/>
    <circle cx="100" cy="25" r="7" fill="none" stroke="#7dd3fc" stroke-width="1.5"/>
    <circle cx="20" cy="65" r="7" fill="none" stroke="#7dd3fc" stroke-width="1.5"/>
    <circle cx="100" cy="65" r="7" fill="none" stroke="#7dd3fc" stroke-width="1.5"/>
    <circle cx="20" cy="25" r="3" fill="#7dd3fc"/>
    <circle cx="100" cy="25" r="3" fill="#7dd3fc"/>
    <circle cx="20" cy="65" r="3" fill="#7dd3fc"/>
    <circle cx="100" cy="65" r="3" fill="#7dd3fc"/>
  </svg>`,

  S8: `<svg viewBox="0 0 130 80" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="65" cy="42" rx="30" ry="12" fill="#001520" stroke="#0ea5e9" stroke-width="1.5"/>
    <ellipse cx="65" cy="38" rx="14" ry="7" fill="#002535" stroke="#0ea5e9" stroke-width="1"/>
    <path d="M35,50 L10,62 L10,55 L35,50" fill="#0ea5e9" opacity="0.5"/>
    <path d="M95,50 L120,62 L120,55 L95,50" fill="#0ea5e9" opacity="0.5"/>
    <circle cx="65" cy="40" r="4" fill="#0ea5e9" opacity="0.9"/>
    <line x1="48" y1="36" x2="25" y2="20" stroke="#0ea5e9" stroke-width="1.5"/>
    <line x1="82" y1="36" x2="105" y2="20" stroke="#0ea5e9" stroke-width="1.5"/>
    <circle cx="25" cy="20" r="6" fill="none" stroke="#0ea5e9" stroke-width="1.5"/>
    <circle cx="105" cy="20" r="6" fill="none" stroke="#0ea5e9" stroke-width="1.5"/>
    <circle cx="25" cy="20" r="2.5" fill="#0ea5e9"/>
    <circle cx="105" cy="20" r="2.5" fill="#0ea5e9"/>
    <rect x="60" y="50" width="10" height="8" rx="2" fill="#0ea5e9" opacity="0.6"/>
  </svg>`,

  // GUARDIAN TIER — eco/utility drones
  G1: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="44" rx="20" ry="7" fill="#012010" stroke="#4ade80" stroke-width="1.5"/>
    <rect x="54" y="37" width="12" height="14" rx="3" fill="#022818" stroke="#4ade80" stroke-width="1"/>
    <circle cx="60" cy="44" r="4" fill="#4ade80" opacity="0.7"/>
    <line x1="40" y1="44" x2="18" y2="32" stroke="#4ade80" stroke-width="1.5"/>
    <line x1="80" y1="44" x2="102" y2="32" stroke="#4ade80" stroke-width="1.5"/>
    <line x1="40" y1="44" x2="18" y2="56" stroke="#4ade80" stroke-width="1.5"/>
    <line x1="80" y1="44" x2="102" y2="56" stroke="#4ade80" stroke-width="1.5"/>
    <circle cx="18" cy="32" r="7" fill="none" stroke="#4ade80" stroke-width="1.5"/>
    <circle cx="102" cy="32" r="7" fill="none" stroke="#4ade80" stroke-width="1.5"/>
    <circle cx="18" cy="56" r="7" fill="none" stroke="#4ade80" stroke-width="1.5"/>
    <circle cx="102" cy="56" r="7" fill="none" stroke="#4ade80" stroke-width="1.5"/>
    <circle cx="18" cy="32" r="3" fill="#4ade80" opacity="0.7"/>
    <circle cx="102" cy="32" r="3" fill="#4ade80" opacity="0.7"/>
    <circle cx="18" cy="56" r="3" fill="#4ade80" opacity="0.7"/>
    <circle cx="102" cy="56" r="3" fill="#4ade80" opacity="0.7"/>
    <path d="M50,37 Q60,28 70,37" stroke="#4ade80" stroke-width="1" fill="none" opacity="0.5"/>
  </svg>`,

  G2: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <rect x="44" y="34" width="32" height="18" rx="5" fill="#011c0e" stroke="#22c55e" stroke-width="1.5"/>
    <rect x="50" y="28" width="20" height="8" rx="2" fill="#022b14" stroke="#22c55e" stroke-width="1"/>
    <line x1="44" y1="43" x2="18" y2="30" stroke="#22c55e" stroke-width="2"/>
    <line x1="76" y1="43" x2="102" y2="30" stroke="#22c55e" stroke-width="2"/>
    <line x1="44" y1="43" x2="18" y2="56" stroke="#22c55e" stroke-width="2"/>
    <line x1="76" y1="43" x2="102" y2="56" stroke="#22c55e" stroke-width="2"/>
    <circle cx="18" cy="30" r="8" fill="none" stroke="#22c55e" stroke-width="1.5"/>
    <circle cx="102" cy="30" r="8" fill="none" stroke="#22c55e" stroke-width="1.5"/>
    <circle cx="18" cy="56" r="8" fill="none" stroke="#22c55e" stroke-width="1.5"/>
    <circle cx="102" cy="56" r="8" fill="none" stroke="#22c55e" stroke-width="1.5"/>
    <circle cx="18" cy="30" r="3.5" fill="#22c55e"/>
    <circle cx="102" cy="30" r="3.5" fill="#22c55e"/>
    <circle cx="18" cy="56" r="3.5" fill="#22c55e"/>
    <circle cx="102" cy="56" r="3.5" fill="#22c55e"/>
    <rect x="57" y="52" width="6" height="10" rx="1" fill="#22c55e" opacity="0.7"/>
  </svg>`,

  G3: `<svg viewBox="0 0 130 85" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="33" width="50" height="22" rx="5" fill="#011c0e" stroke="#86efac" stroke-width="1.5"/>
    <rect x="50" y="26" width="30" height="9" rx="3" fill="#022b14" stroke="#86efac" stroke-width="1"/>
    <line x1="40" y1="44" x2="14" y2="30" stroke="#86efac" stroke-width="2"/>
    <line x1="90" y1="44" x2="116" y2="30" stroke="#86efac" stroke-width="2"/>
    <line x1="40" y1="44" x2="14" y2="58" stroke="#86efac" stroke-width="2"/>
    <line x1="90" y1="44" x2="116" y2="58" stroke="#86efac" stroke-width="2"/>
    <circle cx="14" cy="30" r="9" fill="none" stroke="#86efac" stroke-width="1.5"/>
    <circle cx="116" cy="30" r="9" fill="none" stroke="#86efac" stroke-width="1.5"/>
    <circle cx="14" cy="58" r="9" fill="none" stroke="#86efac" stroke-width="1.5"/>
    <circle cx="116" cy="58" r="9" fill="none" stroke="#86efac" stroke-width="1.5"/>
    <circle cx="14" cy="30" r="4" fill="#86efac"/>
    <circle cx="116" cy="30" r="4" fill="#86efac"/>
    <circle cx="14" cy="58" r="4" fill="#86efac"/>
    <circle cx="116" cy="58" r="4" fill="#86efac"/>
    <rect x="60" y="55" width="10" height="12" rx="2" fill="#86efac" opacity="0.7"/>
  </svg>`,

  G4: `<svg viewBox="0 0 130 85" xmlns="http://www.w3.org/2000/svg">
    <polygon points="65,25 90,48 65,60 40,48" fill="#011c14" stroke="#34d399" stroke-width="1.5"/>
    <circle cx="65" cy="43" r="9" fill="#022b1e" stroke="#34d399" stroke-width="1"/>
    <circle cx="65" cy="43" r="4" fill="#34d399" opacity="0.8"/>
    <line x1="40" y1="48" x2="14" y2="35" stroke="#34d399" stroke-width="2"/>
    <line x1="90" y1="48" x2="116" y2="35" stroke="#34d399" stroke-width="2"/>
    <line x1="40" y1="48" x2="14" y2="62" stroke="#34d399" stroke-width="2"/>
    <line x1="90" y1="48" x2="116" y2="62" stroke="#34d399" stroke-width="2"/>
    <circle cx="14" cy="35" r="9" fill="none" stroke="#34d399" stroke-width="1.5"/>
    <circle cx="116" cy="35" r="9" fill="none" stroke="#34d399" stroke-width="1.5"/>
    <circle cx="14" cy="62" r="9" fill="none" stroke="#34d399" stroke-width="1.5"/>
    <circle cx="116" cy="62" r="9" fill="none" stroke="#34d399" stroke-width="1.5"/>
    <circle cx="14" cy="35" r="4" fill="#34d399"/>
    <circle cx="116" cy="35" r="4" fill="#34d399"/>
    <circle cx="14" cy="62" r="4" fill="#34d399"/>
    <circle cx="116" cy="62" r="4" fill="#34d399"/>
    <line x1="55" y1="25" x2="75" y2="25" stroke="#34d399" stroke-width="2"/>
    <line x1="52" y1="28" x2="78" y2="28" stroke="#34d399" stroke-width="1" opacity="0.5"/>
  </svg>`,

  G5: `<svg viewBox="0 0 130 85" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="65" cy="45" rx="28" ry="10" fill="#011c10" stroke="#6ee7b7" stroke-width="1.5"/>
    <ellipse cx="65" cy="40" rx="14" ry="7" fill="#022b18" stroke="#6ee7b7" stroke-width="1"/>
    <circle cx="65" cy="43" r="5" fill="#6ee7b7" opacity="0.7"/>
    <line x1="37" y1="45" x2="12" y2="32" stroke="#6ee7b7" stroke-width="2"/>
    <line x1="93" y1="45" x2="118" y2="32" stroke="#6ee7b7" stroke-width="2"/>
    <line x1="37" y1="45" x2="12" y2="58" stroke="#6ee7b7" stroke-width="2"/>
    <line x1="93" y1="45" x2="118" y2="58" stroke="#6ee7b7" stroke-width="2"/>
    <circle cx="12" cy="32" r="9" fill="none" stroke="#6ee7b7" stroke-width="1.5"/>
    <circle cx="118" cy="32" r="9" fill="none" stroke="#6ee7b7" stroke-width="1.5"/>
    <circle cx="12" cy="58" r="9" fill="none" stroke="#6ee7b7" stroke-width="1.5"/>
    <circle cx="118" cy="58" r="9" fill="none" stroke="#6ee7b7" stroke-width="1.5"/>
    <circle cx="12" cy="32" r="4" fill="#6ee7b7"/>
    <circle cx="118" cy="32" r="4" fill="#6ee7b7"/>
    <circle cx="12" cy="58" r="4" fill="#6ee7b7"/>
    <circle cx="118" cy="58" r="4" fill="#6ee7b7"/>
    <path d="M51,40 Q65,30 79,40" stroke="#6ee7b7" stroke-width="1.5" fill="none"/>
  </svg>`,

  G6: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <rect x="42" y="32" width="56" height="26" rx="6" fill="#011c0e" stroke="#10b981" stroke-width="1.5"/>
    <rect x="52" y="24" width="36" height="10" rx="3" fill="#022b14" stroke="#10b981" stroke-width="1"/>
    <line x1="42" y1="45" x2="14" y2="30" stroke="#10b981" stroke-width="2"/>
    <line x1="98" y1="45" x2="126" y2="30" stroke="#10b981" stroke-width="2"/>
    <line x1="42" y1="45" x2="14" y2="60" stroke="#10b981" stroke-width="2"/>
    <line x1="98" y1="45" x2="126" y2="60" stroke="#10b981" stroke-width="2"/>
    <circle cx="14" cy="30" r="10" fill="none" stroke="#10b981" stroke-width="1.5"/>
    <circle cx="126" cy="30" r="10" fill="none" stroke="#10b981" stroke-width="1.5"/>
    <circle cx="14" cy="60" r="10" fill="none" stroke="#10b981" stroke-width="1.5"/>
    <circle cx="126" cy="60" r="10" fill="none" stroke="#10b981" stroke-width="1.5"/>
    <circle cx="14" cy="30" r="4.5" fill="#10b981"/>
    <circle cx="126" cy="30" r="4.5" fill="#10b981"/>
    <circle cx="14" cy="60" r="4.5" fill="#10b981"/>
    <circle cx="126" cy="60" r="4.5" fill="#10b981"/>
    <circle cx="70" cy="45" r="6" fill="#10b981" opacity="0.6"/>
    <rect x="66" y="58" width="8" height="12" rx="2" fill="#10b981" opacity="0.7"/>
  </svg>`,

  G7: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="70" cy="48" rx="35" ry="12" fill="#0a1800" stroke="#a3e635" stroke-width="1.5"/>
    <ellipse cx="70" cy="42" rx="18" ry="8" fill="#142800" stroke="#a3e635" stroke-width="1"/>
    <circle cx="70" cy="45" r="6" fill="#a3e635" opacity="0.8"/>
    <line x1="35" y1="48" x2="10" y2="33" stroke="#a3e635" stroke-width="2"/>
    <line x1="105" y1="48" x2="130" y2="33" stroke="#a3e635" stroke-width="2"/>
    <line x1="35" y1="48" x2="10" y2="63" stroke="#a3e635" stroke-width="2"/>
    <line x1="105" y1="48" x2="130" y2="63" stroke="#a3e635" stroke-width="2"/>
    <circle cx="10" cy="33" r="10" fill="none" stroke="#a3e635" stroke-width="1.5"/>
    <circle cx="130" cy="33" r="10" fill="none" stroke="#a3e635" stroke-width="1.5"/>
    <circle cx="10" cy="63" r="10" fill="none" stroke="#a3e635" stroke-width="1.5"/>
    <circle cx="130" cy="63" r="10" fill="none" stroke="#a3e635" stroke-width="1.5"/>
    <circle cx="10" cy="33" r="4.5" fill="#a3e635"/>
    <circle cx="130" cy="33" r="4.5" fill="#a3e635"/>
    <circle cx="10" cy="63" r="4.5" fill="#a3e635"/>
    <circle cx="130" cy="63" r="4.5" fill="#a3e635"/>
    <path d="M52,42 Q70,28 88,42" stroke="#a3e635" stroke-width="2" fill="none"/>
    <line x1="60" y1="34" x2="60" y2="26" stroke="#a3e635" stroke-width="1.5"/>
    <line x1="70" y1="32" x2="70" y2="22" stroke="#a3e635" stroke-width="1.5"/>
    <line x1="80" y1="34" x2="80" y2="26" stroke="#a3e635" stroke-width="1.5"/>
  </svg>`,

  G8: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <circle cx="70" cy="45" r="22" fill="none" stroke="#84cc16" stroke-width="1.5" stroke-dasharray="5 2"/>
    <circle cx="70" cy="45" r="14" fill="#0f1f00" stroke="#84cc16" stroke-width="1.5"/>
    <circle cx="70" cy="45" r="7" fill="#84cc16" opacity="0.8"/>
    <line x1="48" y1="45" x2="14" y2="30" stroke="#84cc16" stroke-width="2"/>
    <line x1="92" y1="45" x2="126" y2="30" stroke="#84cc16" stroke-width="2"/>
    <line x1="48" y1="45" x2="14" y2="60" stroke="#84cc16" stroke-width="2"/>
    <line x1="92" y1="45" x2="126" y2="60" stroke="#84cc16" stroke-width="2"/>
    <circle cx="14" cy="30" r="10" fill="none" stroke="#84cc16" stroke-width="1.5"/>
    <circle cx="126" cy="30" r="10" fill="none" stroke="#84cc16" stroke-width="1.5"/>
    <circle cx="14" cy="60" r="10" fill="none" stroke="#84cc16" stroke-width="1.5"/>
    <circle cx="126" cy="60" r="10" fill="none" stroke="#84cc16" stroke-width="1.5"/>
    <circle cx="14" cy="30" r="4.5" fill="#84cc16"/>
    <circle cx="126" cy="30" r="4.5" fill="#84cc16"/>
    <circle cx="14" cy="60" r="4.5" fill="#84cc16"/>
    <circle cx="126" cy="60" r="4.5" fill="#84cc16"/>
  </svg>`,

  // APEX TIER — AI stealth drones
  A1: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <polygon points="60,20 85,55 60,62 35,55" fill="#150a2e" stroke="#a78bfa" stroke-width="1.5"/>
    <circle cx="60" cy="44" r="8" fill="#200e40" stroke="#a78bfa" stroke-width="1"/>
    <circle cx="60" cy="44" r="3.5" fill="#a78bfa" opacity="0.9"/>
    <line x1="35" y1="55" x2="12" y2="42" stroke="#a78bfa" stroke-width="1.5"/>
    <line x1="85" y1="55" x2="108" y2="42" stroke="#a78bfa" stroke-width="1.5"/>
    <line x1="35" y1="55" x2="12" y2="65" stroke="#a78bfa" stroke-width="1.5"/>
    <line x1="85" y1="55" x2="108" y2="65" stroke="#a78bfa" stroke-width="1.5"/>
    <circle cx="12" cy="42" r="8" fill="none" stroke="#a78bfa" stroke-width="1.5"/>
    <circle cx="108" cy="42" r="8" fill="none" stroke="#a78bfa" stroke-width="1.5"/>
    <circle cx="12" cy="65" r="8" fill="none" stroke="#a78bfa" stroke-width="1.5"/>
    <circle cx="108" cy="65" r="8" fill="none" stroke="#a78bfa" stroke-width="1.5"/>
    <circle cx="12" cy="42" r="3.5" fill="#a78bfa"/>
    <circle cx="108" cy="42" r="3.5" fill="#a78bfa"/>
    <circle cx="12" cy="65" r="3.5" fill="#a78bfa"/>
    <circle cx="108" cy="65" r="3.5" fill="#a78bfa"/>
  </svg>`,

  A2: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <polygon points="60,18 88,50 60,65 32,50" fill="#15082a" stroke="#c084fc" stroke-width="1.5"/>
    <polygon points="60,30 74,48 60,54 46,48" fill="#22103d" stroke="#c084fc" stroke-width="1"/>
    <circle cx="60" cy="44" r="5" fill="#c084fc" opacity="0.8"/>
    <line x1="32" y1="50" x2="10" y2="36" stroke="#c084fc" stroke-width="1.5"/>
    <line x1="88" y1="50" x2="110" y2="36" stroke="#c084fc" stroke-width="1.5"/>
    <line x1="32" y1="50" x2="10" y2="64" stroke="#c084fc" stroke-width="1.5"/>
    <line x1="88" y1="50" x2="110" y2="64" stroke="#c084fc" stroke-width="1.5"/>
    <circle cx="10" cy="36" r="9" fill="none" stroke="#c084fc" stroke-width="1.5"/>
    <circle cx="110" cy="36" r="9" fill="none" stroke="#c084fc" stroke-width="1.5"/>
    <circle cx="10" cy="64" r="9" fill="none" stroke="#c084fc" stroke-width="1.5"/>
    <circle cx="110" cy="64" r="9" fill="none" stroke="#c084fc" stroke-width="1.5"/>
    <circle cx="10" cy="36" r="4" fill="#c084fc"/>
    <circle cx="110" cy="36" r="4" fill="#c084fc"/>
    <circle cx="10" cy="64" r="4" fill="#c084fc"/>
    <circle cx="110" cy="64" r="4" fill="#c084fc"/>
  </svg>`,

  A3: `<svg viewBox="0 0 140 75" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,15 110,45 70,55 30,45" fill="#0d0a28" stroke="#818cf8" stroke-width="1.5"/>
    <ellipse cx="70" cy="40" rx="16" ry="7" fill="#141030" stroke="#818cf8" stroke-width="1"/>
    <circle cx="70" cy="40" r="4" fill="#818cf8" opacity="0.9"/>
    <line x1="30" y1="45" x2="8" y2="35" stroke="#818cf8" stroke-width="1.5"/>
    <line x1="110" y1="45" x2="132" y2="35" stroke="#818cf8" stroke-width="1.5"/>
    <circle cx="8" cy="35" r="8" fill="none" stroke="#818cf8" stroke-width="1.5"/>
    <circle cx="132" cy="35" r="8" fill="none" stroke="#818cf8" stroke-width="1.5"/>
    <circle cx="8" cy="35" r="3.5" fill="#818cf8"/>
    <circle cx="132" cy="35" r="3.5" fill="#818cf8"/>
    <path d="M30,55 L8,65" stroke="#818cf8" stroke-width="1.5"/>
    <path d="M110,55 L132,65" stroke="#818cf8" stroke-width="1.5"/>
    <circle cx="8" cy="65" r="8" fill="none" stroke="#818cf8" stroke-width="1.5"/>
    <circle cx="132" cy="65" r="8" fill="none" stroke="#818cf8" stroke-width="1.5"/>
    <circle cx="8" cy="65" r="3.5" fill="#818cf8"/>
    <circle cx="132" cy="65" r="3.5" fill="#818cf8"/>
  </svg>`,

  A4: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,12 105,50 70,65 35,50" fill="#180830" stroke="#e879f9" stroke-width="1.5"/>
    <circle cx="70" cy="45" r="12" fill="#250d42" stroke="#e879f9" stroke-width="1"/>
    <circle cx="70" cy="45" r="5.5" fill="#e879f9" opacity="0.9"/>
    <line x1="35" y1="50" x2="10" y2="36" stroke="#e879f9" stroke-width="2"/>
    <line x1="105" y1="50" x2="130" y2="36" stroke="#e879f9" stroke-width="2"/>
    <line x1="35" y1="50" x2="10" y2="65" stroke="#e879f9" stroke-width="2"/>
    <line x1="105" y1="50" x2="130" y2="65" stroke="#e879f9" stroke-width="2"/>
    <circle cx="10" cy="36" r="10" fill="none" stroke="#e879f9" stroke-width="1.5"/>
    <circle cx="130" cy="36" r="10" fill="none" stroke="#e879f9" stroke-width="1.5"/>
    <circle cx="10" cy="65" r="10" fill="none" stroke="#e879f9" stroke-width="1.5"/>
    <circle cx="130" cy="65" r="10" fill="none" stroke="#e879f9" stroke-width="1.5"/>
    <circle cx="10" cy="36" r="4.5" fill="#e879f9"/>
    <circle cx="130" cy="36" r="4.5" fill="#e879f9"/>
    <circle cx="10" cy="65" r="4.5" fill="#e879f9"/>
    <circle cx="130" cy="65" r="4.5" fill="#e879f9"/>
    <circle cx="70" cy="45" r="18" fill="none" stroke="#e879f9" stroke-width="0.8" opacity="0.3" stroke-dasharray="3 2"/>
  </svg>`,

  A5: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,10 112,52 70,68 28,52" fill="#1a0830" stroke="#d946ef" stroke-width="1.5"/>
    <polygon points="70,25 95,50 70,58 45,50" fill="#260c40" stroke="#d946ef" stroke-width="1"/>
    <circle cx="70" cy="45" r="6" fill="#d946ef" opacity="0.9"/>
    <line x1="28" y1="52" x2="8" y2="38" stroke="#d946ef" stroke-width="2"/>
    <line x1="112" y1="52" x2="132" y2="38" stroke="#d946ef" stroke-width="2"/>
    <line x1="28" y1="52" x2="8" y2="68" stroke="#d946ef" stroke-width="2"/>
    <line x1="112" y1="52" x2="132" y2="68" stroke="#d946ef" stroke-width="2"/>
    <circle cx="8" cy="38" r="10" fill="none" stroke="#d946ef" stroke-width="1.5"/>
    <circle cx="132" cy="38" r="10" fill="none" stroke="#d946ef" stroke-width="1.5"/>
    <circle cx="8" cy="68" r="10" fill="none" stroke="#d946ef" stroke-width="1.5"/>
    <circle cx="132" cy="68" r="10" fill="none" stroke="#d946ef" stroke-width="1.5"/>
    <circle cx="8" cy="38" r="4.5" fill="#d946ef"/>
    <circle cx="132" cy="38" r="4.5" fill="#d946ef"/>
    <circle cx="8" cy="68" r="4.5" fill="#d946ef"/>
    <circle cx="132" cy="68" r="4.5" fill="#d946ef"/>
  </svg>`,

  A6: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="70" cy="48" rx="35" ry="14" fill="#150826" stroke="#f0abfc" stroke-width="1.5"/>
    <ellipse cx="70" cy="42" rx="18" ry="8" fill="#200c36" stroke="#f0abfc" stroke-width="1"/>
    <circle cx="70" cy="45" r="6" fill="#f0abfc" opacity="0.7"/>
    <line x1="35" y1="48" x2="10" y2="34" stroke="#f0abfc" stroke-width="2"/>
    <line x1="105" y1="48" x2="130" y2="34" stroke="#f0abfc" stroke-width="2"/>
    <line x1="35" y1="48" x2="10" y2="62" stroke="#f0abfc" stroke-width="2"/>
    <line x1="105" y1="48" x2="130" y2="62" stroke="#f0abfc" stroke-width="2"/>
    <circle cx="10" cy="34" r="10" fill="none" stroke="#f0abfc" stroke-width="1.5"/>
    <circle cx="130" cy="34" r="10" fill="none" stroke="#f0abfc" stroke-width="1.5"/>
    <circle cx="10" cy="62" r="10" fill="none" stroke="#f0abfc" stroke-width="1.5"/>
    <circle cx="130" cy="62" r="10" fill="none" stroke="#f0abfc" stroke-width="1.5"/>
    <circle cx="10" cy="34" r="4.5" fill="#f0abfc"/>
    <circle cx="130" cy="34" r="4.5" fill="#f0abfc"/>
    <circle cx="10" cy="62" r="4.5" fill="#f0abfc"/>
    <circle cx="130" cy="62" r="4.5" fill="#f0abfc"/>
    <ellipse cx="70" cy="48" rx="42" ry="18" fill="none" stroke="#f0abfc" stroke-width="0.8" opacity="0.25" stroke-dasharray="4 3"/>
  </svg>`,

  A7: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,8 118,55 70,72 22,55" fill="#1c0535" stroke="#e879f9" stroke-width="2"/>
    <circle cx="70" cy="48" r="14" fill="#2a0848" stroke="#e879f9" stroke-width="1.5"/>
    <circle cx="70" cy="48" r="7" fill="#e879f9" opacity="0.9"/>
    <circle cx="70" cy="48" r="20" fill="none" stroke="#e879f9" stroke-width="0.8" opacity="0.3" stroke-dasharray="3 2"/>
    <line x1="22" y1="55" x2="5" y2="40" stroke="#e879f9" stroke-width="2"/>
    <line x1="118" y1="55" x2="135" y2="40" stroke="#e879f9" stroke-width="2"/>
    <line x1="22" y1="55" x2="5" y2="70" stroke="#e879f9" stroke-width="2"/>
    <line x1="118" y1="55" x2="135" y2="70" stroke="#e879f9" stroke-width="2"/>
    <circle cx="5" cy="40" r="10" fill="none" stroke="#e879f9" stroke-width="1.5"/>
    <circle cx="135" cy="40" r="10" fill="none" stroke="#e879f9" stroke-width="1.5"/>
    <circle cx="5" cy="70" r="10" fill="none" stroke="#e879f9" stroke-width="1.5"/>
    <circle cx="135" cy="70" r="10" fill="none" stroke="#e879f9" stroke-width="1.5"/>
    <circle cx="5" cy="40" r="5" fill="#e879f9"/>
    <circle cx="135" cy="40" r="5" fill="#e879f9"/>
    <circle cx="5" cy="70" r="5" fill="#e879f9"/>
    <circle cx="135" cy="70" r="5" fill="#e879f9"/>
  </svg>`,

  A8: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,5 125,55 70,75 15,55" fill="#1e0438" stroke="#c026d3" stroke-width="2"/>
    <polygon points="70,20 108,52 70,64 32,52" fill="#2a0848" stroke="#c026d3" stroke-width="1"/>
    <circle cx="70" cy="46" r="10" fill="#c026d3" opacity="0.9"/>
    <circle cx="70" cy="46" r="16" fill="none" stroke="#c026d3" stroke-width="1" opacity="0.4" stroke-dasharray="3 2"/>
    <circle cx="70" cy="46" r="24" fill="none" stroke="#c026d3" stroke-width="0.8" opacity="0.2" stroke-dasharray="2 3"/>
    <line x1="15" y1="55" x2="3" y2="38" stroke="#c026d3" stroke-width="2"/>
    <line x1="125" y1="55" x2="137" y2="38" stroke="#c026d3" stroke-width="2"/>
    <line x1="15" y1="55" x2="3" y2="72" stroke="#c026d3" stroke-width="2"/>
    <line x1="125" y1="55" x2="137" y2="72" stroke="#c026d3" stroke-width="2"/>
    <circle cx="3" cy="38" r="10" fill="none" stroke="#c026d3" stroke-width="1.5"/>
    <circle cx="137" cy="38" r="10" fill="none" stroke="#c026d3" stroke-width="1.5"/>
    <circle cx="3" cy="72" r="10" fill="none" stroke="#c026d3" stroke-width="1.5"/>
    <circle cx="137" cy="72" r="10" fill="none" stroke="#c026d3" stroke-width="1.5"/>
    <circle cx="3" cy="38" r="5" fill="#c026d3"/>
    <circle cx="137" cy="38" r="5" fill="#c026d3"/>
    <circle cx="3" cy="72" r="5" fill="#c026d3"/>
    <circle cx="137" cy="72" r="5" fill="#c026d3"/>
  </svg>`,

  // ZEUS TIER — god-tier combat drones
  Z1: `<svg viewBox="0 0 130 75" xmlns="http://www.w3.org/2000/svg">
    <polygon points="65,18 95,52 65,60 35,52" fill="#200505" stroke="#f87171" stroke-width="1.5"/>
    <ellipse cx="65" cy="42" rx="14" ry="6" fill="#300808" stroke="#f87171" stroke-width="1"/>
    <circle cx="65" cy="42" r="4" fill="#f87171" opacity="0.9"/>
    <line x1="35" y1="52" x2="12" y2="38" stroke="#f87171" stroke-width="2"/>
    <line x1="95" y1="52" x2="118" y2="38" stroke="#f87171" stroke-width="2"/>
    <line x1="35" y1="52" x2="12" y2="62" stroke="#f87171" stroke-width="2"/>
    <line x1="95" y1="52" x2="118" y2="62" stroke="#f87171" stroke-width="2"/>
    <circle cx="12" cy="38" r="9" fill="none" stroke="#f87171" stroke-width="1.5"/>
    <circle cx="118" cy="38" r="9" fill="none" stroke="#f87171" stroke-width="1.5"/>
    <circle cx="12" cy="62" r="9" fill="none" stroke="#f87171" stroke-width="1.5"/>
    <circle cx="118" cy="62" r="9" fill="none" stroke="#f87171" stroke-width="1.5"/>
    <circle cx="12" cy="38" r="4" fill="#f87171"/>
    <circle cx="118" cy="38" r="4" fill="#f87171"/>
    <circle cx="12" cy="62" r="4" fill="#f87171"/>
    <circle cx="118" cy="62" r="4" fill="#f87171"/>
    <line x1="55" y1="18" x2="48" y2="10" stroke="#f87171" stroke-width="1.5"/>
    <line x1="75" y1="18" x2="82" y2="10" stroke="#f87171" stroke-width="1.5"/>
  </svg>`,

  Z2: `<svg viewBox="0 0 140 85" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,12 108,55 70,68 32,55" fill="#250500" stroke="#fb923c" stroke-width="2"/>
    <ellipse cx="70" cy="46" rx="18" ry="8" fill="#340800" stroke="#fb923c" stroke-width="1"/>
    <circle cx="70" cy="46" r="5" fill="#fb923c" opacity="0.9"/>
    <line x1="32" y1="55" x2="8" y2="40" stroke="#fb923c" stroke-width="2"/>
    <line x1="108" y1="55" x2="132" y2="40" stroke="#fb923c" stroke-width="2"/>
    <line x1="32" y1="55" x2="8" y2="68" stroke="#fb923c" stroke-width="2"/>
    <line x1="108" y1="55" x2="132" y2="68" stroke="#fb923c" stroke-width="2"/>
    <circle cx="8" cy="40" r="10" fill="none" stroke="#fb923c" stroke-width="1.5"/>
    <circle cx="132" cy="40" r="10" fill="none" stroke="#fb923c" stroke-width="1.5"/>
    <circle cx="8" cy="68" r="10" fill="none" stroke="#fb923c" stroke-width="1.5"/>
    <circle cx="132" cy="68" r="10" fill="none" stroke="#fb923c" stroke-width="1.5"/>
    <circle cx="8" cy="40" r="4.5" fill="#fb923c"/>
    <circle cx="132" cy="40" r="4.5" fill="#fb923c"/>
    <circle cx="8" cy="68" r="4.5" fill="#fb923c"/>
    <circle cx="132" cy="68" r="4.5" fill="#fb923c"/>
    <line x1="58" y1="12" x2="50" y2="3" stroke="#fb923c" stroke-width="2"/>
    <line x1="82" y1="12" x2="90" y2="3" stroke="#fb923c" stroke-width="2"/>
  </svg>`,

  Z3: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,8 115,58 70,72 25,58" fill="#1e0800" stroke="#fbbf24" stroke-width="2"/>
    <circle cx="70" cy="50" r="14" fill="#2c0e00" stroke="#fbbf24" stroke-width="1.5"/>
    <circle cx="70" cy="50" r="6" fill="#fbbf24" opacity="0.9"/>
    <circle cx="70" cy="50" r="20" fill="none" stroke="#fbbf24" stroke-width="0.8" opacity="0.3" stroke-dasharray="3 2"/>
    <line x1="25" y1="58" x2="5" y2="42" stroke="#fbbf24" stroke-width="2"/>
    <line x1="115" y1="58" x2="135" y2="42" stroke="#fbbf24" stroke-width="2"/>
    <line x1="25" y1="58" x2="5" y2="74" stroke="#fbbf24" stroke-width="2"/>
    <line x1="115" y1="58" x2="135" y2="74" stroke="#fbbf24" stroke-width="2"/>
    <circle cx="5" cy="42" r="10" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
    <circle cx="135" cy="42" r="10" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
    <circle cx="5" cy="74" r="10" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
    <circle cx="135" cy="74" r="10" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
    <circle cx="5" cy="42" r="5" fill="#fbbf24"/>
    <circle cx="135" cy="42" r="5" fill="#fbbf24"/>
    <circle cx="5" cy="74" r="5" fill="#fbbf24"/>
    <circle cx="135" cy="74" r="5" fill="#fbbf24"/>
    <line x1="57" y1="8" x2="48" y2="0" stroke="#fbbf24" stroke-width="2"/>
    <line x1="83" y1="8" x2="92" y2="0" stroke="#fbbf24" stroke-width="2"/>
  </svg>`,

  Z4: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,5 120,58 70,75 20,58" fill="#1a0800" stroke="#facc15" stroke-width="2"/>
    <polygon points="70,20 105,55 70,65 35,55" fill="#260c00" stroke="#facc15" stroke-width="1"/>
    <circle cx="70" cy="48" r="10" fill="#facc15" opacity="0.9"/>
    <circle cx="70" cy="48" r="16" fill="none" stroke="#facc15" stroke-width="1" opacity="0.4" stroke-dasharray="3 2"/>
    <line x1="20" y1="58" x2="3" y2="43" stroke="#facc15" stroke-width="2"/>
    <line x1="120" y1="58" x2="137" y2="43" stroke="#facc15" stroke-width="2"/>
    <line x1="20" y1="58" x2="3" y2="74" stroke="#facc15" stroke-width="2"/>
    <line x1="120" y1="58" x2="137" y2="74" stroke="#facc15" stroke-width="2"/>
    <circle cx="3" cy="43" r="10" fill="none" stroke="#facc15" stroke-width="1.5"/>
    <circle cx="137" cy="43" r="10" fill="none" stroke="#facc15" stroke-width="1.5"/>
    <circle cx="3" cy="74" r="10" fill="none" stroke="#facc15" stroke-width="1.5"/>
    <circle cx="137" cy="74" r="10" fill="none" stroke="#facc15" stroke-width="1.5"/>
    <circle cx="3" cy="43" r="5" fill="#facc15"/>
    <circle cx="137" cy="43" r="5" fill="#facc15"/>
    <circle cx="3" cy="74" r="5" fill="#facc15"/>
    <circle cx="137" cy="74" r="5" fill="#facc15"/>
    <line x1="55" y1="5" x2="45" y2="-3" stroke="#facc15" stroke-width="2"/>
    <line x1="85" y1="5" x2="95" y2="-3" stroke="#facc15" stroke-width="2"/>
  </svg>`,

  Z5: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,10 116,55 70,70 24,55" fill="#1c0900" stroke="#fde68a" stroke-width="2"/>
    <ellipse cx="70" cy="48" rx="22" ry="10" fill="#280c00" stroke="#fde68a" stroke-width="1.5"/>
    <circle cx="70" cy="48" r="6" fill="#fde68a" opacity="0.9"/>
    <line x1="24" y1="55" x2="5" y2="40" stroke="#fde68a" stroke-width="2"/>
    <line x1="116" y1="55" x2="135" y2="40" stroke="#fde68a" stroke-width="2"/>
    <line x1="24" y1="55" x2="5" y2="70" stroke="#fde68a" stroke-width="2"/>
    <line x1="116" y1="55" x2="135" y2="70" stroke="#fde68a" stroke-width="2"/>
    <circle cx="5" cy="40" r="10" fill="none" stroke="#fde68a" stroke-width="1.5"/>
    <circle cx="135" cy="40" r="10" fill="none" stroke="#fde68a" stroke-width="1.5"/>
    <circle cx="5" cy="70" r="10" fill="none" stroke="#fde68a" stroke-width="1.5"/>
    <circle cx="135" cy="70" r="10" fill="none" stroke="#fde68a" stroke-width="1.5"/>
    <circle cx="5" cy="40" r="5" fill="#fde68a"/>
    <circle cx="135" cy="40" r="5" fill="#fde68a"/>
    <circle cx="5" cy="70" r="5" fill="#fde68a"/>
    <circle cx="135" cy="70" r="5" fill="#fde68a"/>
    <polyline points="55,10 48,2 70,10 92,2 85,10" stroke="#fde68a" stroke-width="1.5" fill="none"/>
  </svg>`,

  Z6: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,6 118,52 70,70 22,52" fill="#200600" stroke="#f97316" stroke-width="2"/>
    <polygon points="70,22 102,50 70,60 38,50" fill="#2e0a00" stroke="#f97316" stroke-width="1"/>
    <circle cx="70" cy="46" r="7" fill="#f97316" opacity="0.9"/>
    <circle cx="70" cy="46" r="14" fill="none" stroke="#f97316" stroke-width="0.8" opacity="0.35" stroke-dasharray="3 2"/>
    <line x1="22" y1="52" x2="4" y2="37" stroke="#f97316" stroke-width="2"/>
    <line x1="118" y1="52" x2="136" y2="37" stroke="#f97316" stroke-width="2"/>
    <line x1="22" y1="52" x2="4" y2="68" stroke="#f97316" stroke-width="2"/>
    <line x1="118" y1="52" x2="136" y2="68" stroke="#f97316" stroke-width="2"/>
    <circle cx="4" cy="37" r="10" fill="none" stroke="#f97316" stroke-width="1.5"/>
    <circle cx="136" cy="37" r="10" fill="none" stroke="#f97316" stroke-width="1.5"/>
    <circle cx="4" cy="68" r="10" fill="none" stroke="#f97316" stroke-width="1.5"/>
    <circle cx="136" cy="68" r="10" fill="none" stroke="#f97316" stroke-width="1.5"/>
    <circle cx="4" cy="37" r="5" fill="#f97316"/>
    <circle cx="136" cy="37" r="5" fill="#f97316"/>
    <circle cx="4" cy="68" r="5" fill="#f97316"/>
    <circle cx="136" cy="68" r="5" fill="#f97316"/>
    <line x1="55" y1="6" x2="42" y2="-2" stroke="#f97316" stroke-width="2"/>
    <line x1="85" y1="6" x2="98" y2="-2" stroke="#f97316" stroke-width="2"/>
    <line x1="70" y1="6" x2="70" y2="-3" stroke="#f97316" stroke-width="2"/>
  </svg>`,

  Z7: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,4 122,55 70,74 18,55" fill="#1a0000" stroke="#dc2626" stroke-width="2"/>
    <polygon points="70,18 108,53 70,65 32,53" fill="#260000" stroke="#dc2626" stroke-width="1.5"/>
    <circle cx="70" cy="48" r="11" fill="#dc2626" opacity="0.9"/>
    <circle cx="70" cy="48" r="18" fill="none" stroke="#dc2626" stroke-width="1" opacity="0.35" stroke-dasharray="3 2"/>
    <circle cx="70" cy="48" r="26" fill="none" stroke="#dc2626" stroke-width="0.8" opacity="0.2" stroke-dasharray="2 3"/>
    <line x1="18" y1="55" x2="2" y2="40" stroke="#dc2626" stroke-width="2"/>
    <line x1="122" y1="55" x2="138" y2="40" stroke="#dc2626" stroke-width="2"/>
    <line x1="18" y1="55" x2="2" y2="72" stroke="#dc2626" stroke-width="2"/>
    <line x1="122" y1="55" x2="138" y2="72" stroke="#dc2626" stroke-width="2"/>
    <circle cx="2" cy="40" r="10" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <circle cx="138" cy="40" r="10" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <circle cx="2" cy="72" r="10" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <circle cx="138" cy="72" r="10" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <circle cx="2" cy="40" r="5" fill="#dc2626"/>
    <circle cx="138" cy="40" r="5" fill="#dc2626"/>
    <circle cx="2" cy="72" r="5" fill="#dc2626"/>
    <circle cx="138" cy="72" r="5" fill="#dc2626"/>
    <polyline points="58,4 46,-4 70,4 94,-4 82,4" stroke="#dc2626" stroke-width="2" fill="none"/>
  </svg>`,

  Z8: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <polygon points="70,2 128,58 70,78 12,58" fill="#100000" stroke="#ef4444" stroke-width="2.5"/>
    <polygon points="70,16 114,55 70,68 26,55" fill="#1c0000" stroke="#ef4444" stroke-width="1.5"/>
    <polygon points="70,30 100,53 70,62 40,53" fill="#280000" stroke="#ef4444" stroke-width="1"/>
    <circle cx="70" cy="50" r="10" fill="#ef4444" opacity="1"/>
    <circle cx="70" cy="50" r="17" fill="none" stroke="#ef4444" stroke-width="1" opacity="0.4" stroke-dasharray="3 2"/>
    <circle cx="70" cy="50" r="26" fill="none" stroke="#ef4444" stroke-width="0.8" opacity="0.25" stroke-dasharray="2 3"/>
    <line x1="12" y1="58" x2="1" y2="42" stroke="#ef4444" stroke-width="2.5"/>
    <line x1="128" y1="58" x2="139" y2="42" stroke="#ef4444" stroke-width="2.5"/>
    <line x1="12" y1="58" x2="1" y2="74" stroke="#ef4444" stroke-width="2.5"/>
    <line x1="128" y1="58" x2="139" y2="74" stroke="#ef4444" stroke-width="2.5"/>
    <circle cx="1" cy="42" r="10" fill="none" stroke="#ef4444" stroke-width="2"/>
    <circle cx="139" cy="42" r="10" fill="none" stroke="#ef4444" stroke-width="2"/>
    <circle cx="1" cy="74" r="10" fill="none" stroke="#ef4444" stroke-width="2"/>
    <circle cx="139" cy="74" r="10" fill="none" stroke="#ef4444" stroke-width="2"/>
    <circle cx="1" cy="42" r="5" fill="#ef4444"/>
    <circle cx="139" cy="42" r="5" fill="#ef4444"/>
    <circle cx="1" cy="74" r="5" fill="#ef4444"/>
    <circle cx="139" cy="74" r="5" fill="#ef4444"/>
    <polyline points="54,2 40,-6 70,2 100,-6 86,2" stroke="#ef4444" stroke-width="2.5" fill="none"/>
    <line x1="70" y1="2" x2="70" y2="-6" stroke="#ef4444" stroke-width="2.5"/>
  </svg>`,
};

// ── Series tier labels ────────────────────────────────────────
const SERIES_LABEL = {
  E: { name: 'SCOUT',    subtitle: 'Tier I — Entry Class',       color: '#00d2ff' },
  G: { name: 'GUARDIAN', subtitle: 'Tier II — Utility Class',    color: '#4ade80' },
  A: { name: 'APEX',     subtitle: 'Tier III — Stealth Class',   color: '#e879f9' },
  Z: { name: 'ZEUS',     subtitle: 'Tier IV — God Class',        color: '#ef4444' },
};

const DRONE_CATALOGUE = [

  // ── SCOUT TIER (Entry) ───────────────────────────────────
  //  Price × ~3.5x over 7-14 days  (~30% daily)
  { id:'E1', series:'E', name:'Scout I — Phantom',     svgKey:'S1', colors:['#00d2ff','#0066cc'], price:20000,    investmentalDays:7,  totalIncome:70000,       dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Entry-level recon drone with dual cameras and AI stabilization.' },
  { id:'E2', series:'E', name:'Scout II — Spectre',    svgKey:'S2', colors:['#00d2ff','#003d99'], price:60000,    investmentalDays:7,  totalIncome:210000,      dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Mid-range surveillance drone with thermal imaging and 5G relay.' },
  { id:'E3', series:'E', name:'Scout III — Vanguard',  svgKey:'S3', colors:['#4fc3f7','#0077b6'], price:200000,   investmentalDays:8,  totalIncome:720000,      dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'High-altitude fixed-wing hybrid with 36-hour flight endurance.' },
  { id:'E4', series:'E', name:'Scout IV — Titan',      svgKey:'S4', colors:['#0096c7','#023e8a'], price:400000,   investmentalDays:9,  totalIncome:1480000,     dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Heavy-lift industrial drone for cargo and infrastructure inspection.' },
  { id:'E5', series:'E', name:'Scout V — Nebula',      svgKey:'S5', colors:['#48cae4','#0077b6'], price:1000000,  investmentalDays:10, totalIncome:3800000,     dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Premium autonomous swarm coordinator with satellite uplink.' },
  { id:'E6', series:'E', name:'Scout VI — Horizon',    svgKey:'S6', colors:['#38bdf8','#075985'], price:2500000,  investmentalDays:10, totalIncome:9500000,     dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Long-range oceanic patrol drone with wave-skimming navigation.' },
  { id:'E7', series:'E', name:'Scout VII — Cyclone',   svgKey:'S7', colors:['#7dd3fc','#0c4a6e'], price:6000000,  investmentalDays:12, totalIncome:23400000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'High-speed rotary-wing drone built for rapid urban logistics.' },
  { id:'E8', series:'E', name:'Scout VIII — Poseidon', svgKey:'S8', colors:['#0ea5e9','#0369a1'], price:15000000, investmentalDays:14, totalIncome:60000000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Amphibious elite drone operable in air and underwater environments.' },

  // ── GUARDIAN TIER (Utility) ──────────────────────────────
  //  Price × ~4.5x over 10-18 days (~30% daily)
  { id:'G1', series:'G', name:'Guardian I — Glider',      svgKey:'G1', colors:['#4ade80','#166534'], price:50000,    investmentalDays:10, totalIncome:190000,      dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Compact green-energy glider drone powered by solar cells.' },
  { id:'G2', series:'G', name:'Guardian II — Zephyr',     svgKey:'G2', colors:['#22c55e','#14532d'], price:150000,   investmentalDays:12, totalIncome:585000,      dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Agricultural surveillance drone with multispectral crop sensors.' },
  { id:'G3', series:'G', name:'Guardian III — Verdant',   svgKey:'G3', colors:['#86efac','#15803d'], price:500000,   investmentalDays:13, totalIncome:2000000,     dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Eco-class heavy drone with zero-emission hydrogen fuel cell.' },
  { id:'G4', series:'G', name:'Guardian IV — Stormrider', svgKey:'G4', colors:['#34d399','#064e3b'], price:1200000,  investmentalDays:14, totalIncome:4920000,     dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'All-weather drone engineered for extreme storm environments.' },
  { id:'G5', series:'G', name:'Guardian V — Terra',       svgKey:'G5', colors:['#6ee7b7','#065f46'], price:3000000,  investmentalDays:15, totalIncome:12750000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Forest-mapping drone with LIDAR and carbon footprint analytics.' },
  { id:'G6', series:'G', name:'Guardian VI — Terrapin',   svgKey:'G6', colors:['#10b981','#064e3b'], price:5000000,  investmentalDays:16, totalIncome:22000000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Geo-survey drone for land mapping, mining, and resource planning.' },
  { id:'G7', series:'G', name:'Guardian VII — Solaris',   svgKey:'G7', colors:['#a3e635','#365314'], price:10000000, investmentalDays:17, totalIncome:46000000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Solar-powered stratospheric drone with 72-hour continuous flight.' },
  { id:'G8', series:'G', name:'Guardian VIII — Gaia',     svgKey:'G8', colors:['#84cc16','#3f6212'], price:25000000, investmentalDays:18, totalIncome:118000000,   dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Self-recharging AI planetary scout — pinnacle of green tech.' },

  // ── APEX TIER (Stealth AI) ───────────────────────────────
  //  Price × ~5.5x over 14-25 days (~30% daily)
  { id:'A1', series:'A', name:'Apex I — Aurora',        svgKey:'A1', colors:['#a78bfa','#4c1d95'], price:300000,   investmentalDays:14, totalIncome:1320000,     dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'AI-first autonomous drone with real-time object recognition.' },
  { id:'A2', series:'A', name:'Apex II — Prism',        svgKey:'A2', colors:['#c084fc','#581c87'], price:800000,   investmentalDays:16, totalIncome:3680000,     dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Advanced multi-sensor drone with edge-AI decision processing.' },
  { id:'A3', series:'A', name:'Apex III — Eclipse',     svgKey:'A3', colors:['#818cf8','#312e81'], price:2000000,  investmentalDays:18, totalIncome:9600000,     dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Stealth-class drone with noise-cancelling propulsion system.' },
  { id:'A4', series:'A', name:'Apex IV — Zenith',       svgKey:'A4', colors:['#e879f9','#701a75'], price:5000000,  investmentalDays:20, totalIncome:25000000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Top-tier autonomous aerial platform with quantum-secure comms.' },
  { id:'A5', series:'A', name:'Apex V — Spectra',       svgKey:'A5', colors:['#d946ef','#86198f'], price:8000000,  investmentalDays:21, totalIncome:41600000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Multi-spectrum imaging drone for defense and intelligence ops.' },
  { id:'A6', series:'A', name:'Apex VI — Mirage',       svgKey:'A6', colors:['#f0abfc','#7e22ce'], price:12000000, investmentalDays:22, totalIncome:64800000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Cloaking-tech prototype — near-invisible to radar systems.' },
  { id:'A7', series:'A', name:'Apex VII — Pulsar',      svgKey:'A7', colors:['#e879f9','#4a044e'], price:30000000, investmentalDays:24, totalIncome:168000000,   dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Pulsed-energy drone with autonomous mission planning AI.' },
  { id:'A8', series:'A', name:'Apex VIII — Sovereign',  svgKey:'A8', colors:['#c026d3','#3b0764'], price:80000000, investmentalDays:25, totalIncome:460000000,   dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'The most powerful AI drone ever engineered. Reserved for legends.' },

  // ── ZEUS TIER (God-Class) ────────────────────────────────
  //  Price × ~7x over 21-45 days (~30% daily)
  { id:'Z1', series:'Z', name:'Zeus I — Crimson',      svgKey:'Z1', colors:['#f87171','#7f1d1d'], price:2500000,   investmentalDays:21, totalIncome:13750000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Ultra-fast racing drone for high-yield delivery corridors.' },
  { id:'Z2', series:'Z', name:'Zeus II — Inferno',     svgKey:'Z2', colors:['#fb923c','#7c2d12'], price:6000000,   investmentalDays:24, totalIncome:34200000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'High-velocity combat-grade reconnaissance with encrypted feeds.' },
  { id:'Z3', series:'Z', name:'Zeus III — Supernova',  svgKey:'Z3', colors:['#fbbf24','#78350f'], price:15000000,  investmentalDays:27, totalIncome:90000000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Legend-class drone — pinnacle of Trojan Horse technology.' },
  { id:'Z4', series:'Z', name:'Zeus IV — Omega',       svgKey:'Z4', colors:['#facc15','#713f12'], price:40000000,  investmentalDays:30, totalIncome:252000000,   dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'The ultimate investment machine. Only for the elite few.' },
  { id:'Z5', series:'Z', name:'Zeus V — Thunderbolt',  svgKey:'Z5', colors:['#fde68a','#92400e'], price:4000000,   investmentalDays:23, totalIncome:22400000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Strike-class drone with magnetic-pulse engine and instant takeoff.' },
  { id:'Z6', series:'Z', name:'Zeus VI — Blaze Rex',   svgKey:'Z6', colors:['#f97316','#431407'], price:10000000,  investmentalDays:26, totalIncome:60000000,    dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'Predator-class aerial enforcer with eagle-eye targeting system.' },
  { id:'Z7', series:'Z', name:'Zeus VII — Ragnarok',   svgKey:'Z7', colors:['#dc2626','#450a0a'], price:60000000,  investmentalDays:35, totalIncome:396000000,   dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'End-game war drone with full AI autonomy and self-repair nanobots.' },
  { id:'Z8', series:'Z', name:'Zeus VIII — Prime',     svgKey:'Z8', colors:['#ef4444','#1c0202'], price:150000000, investmentalDays:45, totalIncome:1050000000,  dailyReturn:function(){return this.totalIncome/this.investmentalDays;}, desc:'One drone. Unlimited power. The god-tier investment of Trojan Horse.' },
];

// ── Helpers ──────────────────────────────────────────────────

function daysElapsed(purchaseDateISO) {
  const start = new Date(purchaseDateISO);
  const now   = new Date();
  return Math.max(0, Math.floor((now - start) / 86400000));
}

function addDays(startISO, n) {
  const date = new Date(startISO);
  date.setDate(date.getDate() + n);
  return date;
}

// Keep legacy alias so portfolio/earnings JS doesn't break
const workingDaysElapsed = daysElapsed;
const addWorkingDays     = addDays;

function fmtMoney(n) {
  if (n >= 1_000_000_000) return 'UGX ' + (n / 1_000_000_000).toFixed(2) + 'B';
  if (n >= 1_000_000)     return 'UGX ' + (n / 1_000_000).toFixed(2) + 'M';
  if (n >= 1_000)         return 'UGX ' + (n / 1_000).toFixed(0) + 'K';
  return 'UGX ' + n.toLocaleString();
}

function fmtMoneyFull(n) {
  return 'UGX ' + Math.round(n).toLocaleString();
}

function getPortfolio() {
  return JSON.parse(localStorage.getItem('dv_portfolio') || '[]');
}

function savePortfolio(p) {
  localStorage.setItem('dv_portfolio', JSON.stringify(p));
}

function getDroneById(id) {
  return DRONE_CATALOGUE.find(d => d.id === id);
}
