/**
 * Firecracker-Free Pledge — Main Application Controller
 * Zero-build vanilla JS · State management, animations, citations, modal & certificate wiring.
 */
(() => {
  'use strict';

  const DATA = window.FFP_DATA;
  const ICONS = window.FFP_ICONS;
  const CERT = window.FFP_CERT;

  /**
   * Optional Google Apps Script Webhook (DISABLED by default).
   * To collect anonymous aggregate pledge counts in a Google Sheet,
   * uncomment and set your deployed Apps Script Web App URL below.
   * Note: We do NOT send personal names unless you explicitly modify the payload.
   */
  // const PLEDGE_WEBHOOK_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
  const PLEDGE_WEBHOOK_URL = '';

  const state = {
    quantities: {},
    activePreset: null,
    format: 'landscape',
    certId: CERT.generateId(),
    hasGenerated: false,
    dateStr: CERT.formatDate(new Date()),
    displayNums: { pm25: 0, car: 0, cig: 0, air: 0 },
    tweens: {},
    ambientDots: []
  };

  for (const c of DATA.CRACKERS) {
    state.quantities[c.id] = 0;
  }

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  const isReducedMotion = () => Boolean(reducedMotionQuery.matches);

  /** Utility: format integers/decimals neatly */
  function fmt(n, decimals = 0) {
    if (decimals > 0) {
      return Number(n.toFixed(decimals)).toLocaleString('en-IN', {
        maximumFractionDigits: decimals
      });
    }
    return Math.round(n).toLocaleString('en-IN');
  }

  /** Smoothly animate KPI numeric readouts */
  function animateValue(elId, key, target, decimals = 0) {
    const el = document.getElementById(elId);
    if (!el) return;

    if (state.tweens[key]) {
      cancelAnimationFrame(state.tweens[key]);
      state.tweens[key] = null;
    }

    const start = state.displayNums[key] || 0;
    if (isReducedMotion() || Math.abs(target - start) < 0.01) {
      state.displayNums[key] = target;
      el.textContent = fmt(target, decimals);
      return;
    }

    const duration = 440;
    const t0 = performance.now();

    function step(now) {
      const p = Math.min(1, (now - t0) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      const val = start + (target - start) * eased;
      state.displayNums[key] = val;
      el.textContent = fmt(val, decimals);
      if (p < 1) {
        state.tweens[key] = requestAnimationFrame(step);
      } else {
        state.displayNums[key] = target;
        el.textContent = fmt(target, decimals);
        state.tweens[key] = null;
      }
    }

    state.tweens[key] = requestAnimationFrame(step);
  }

  /** Create subtle floating ambient background dots shifting from soot -> clean teal */
  function initAmbientParticles() {
    const layer = document.getElementById('ambient-layer');
    if (!layer) return;
    const count = window.innerWidth < 640 ? 12 : 20;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      const size = 4 + Math.random() * 8;
      dot.className = i % 3 === 0 ? 'ambient-dot is-amber' : 'ambient-dot is-soot';
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${(Math.random() * 96).toFixed(2)}%`;
      dot.style.top = `${(Math.random() * 96).toFixed(2)}%`;
      dot.style.setProperty('--dur', `${(14 + Math.random() * 14).toFixed(1)}s`);
      dot.style.setProperty('--delay', `${(-Math.random() * 12).toFixed(1)}s`);
      frag.appendChild(dot);
      state.ambientDots.push(dot);
    }

    layer.appendChild(frag);
  }

  /** Shift ambient particles from grey/amber soot toward crisp teal clean-air sparkles */
  function updateAmbientTone(pm25Mid) {
    const total = state.ambientDots.length;
    if (!total) return;
    // Saturate fully clean-air around 100 g PM2.5 avoided
    const cleanRatio = Math.min(1, pm25Mid / 100);
    const cleanCount = Math.round(cleanRatio * total);

    state.ambientDots.forEach((dot, idx) => {
      if (idx < cleanCount) {
        dot.classList.remove('is-soot', 'is-amber');
        dot.classList.add('is-clean');
      } else {
        dot.classList.remove('is-clean');
        dot.classList.add(idx % 3 === 0 ? 'is-amber' : 'is-soot');
      }
    });
  }

  /** Emit tactile CSS/DOM particles around a cracker SVG stage */
  function emitParticles(stage, id, mode) {
    if (isReducedMotion()) return;
    const layer = stage.querySelector('.burst-layer');
    if (!layer) return;

    layer.innerHTML = '';
    const count = mode === 'save' ? 5 : 10;

    if (mode === 'save') {
      // Gentle calming teal clean-air sparkles on decrement
      for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.className = 'fx-particle fx-particle--star';
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        const dist = 28 + Math.random() * 20;
        p.style.width = `${7 + Math.random() * 5}px`;
        p.style.height = p.style.width;
        p.style.background = i % 2 === 0 ? '#14B8A6' : '#0F766E';
        p.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        p.style.setProperty('--ty', `${Math.sin(angle) * dist - 12}px`);
        p.style.setProperty('--dur', '520ms');
        layer.appendChild(p);
      }
      setTimeout(() => { layer.innerHTML = ''; }, 560);
      return;
    }

    // Per-cracker signature burst particles
    const paletteMap = {
      snake:     ['#64748B', '#94A3B8', '#F97316', '#475569'],
      ladi:      ['#EF4444', '#F97316', '#FDE047', '#FB923C'],
      pulpul:    ['#FEF08A', '#FFFFFF', '#F59E0B', '#38BDF8'],
      phuljhadi: ['#FDE047', '#F59E0B', '#FB923C', '#FEF9C3'],
      chakri:    ['#F59E0B', '#14B8A6', '#FDE047', '#EA580C'],
      anar:      ['#FDE047', '#F59E0B', '#EA580C', '#FEF9C3'],
      rocket:    ['#14B8A6', '#F59E0B', '#EF4444', '#FDE047'],
      sutli:     ['#DC2626', '#F97316', '#FDE047', '#15803D']
    };
    const colors = paletteMap[id] || ['#F59E0B', '#14B8A6'];

    if (id === 'sutli') {
      // Shockwave ring + ~134 dB pulse chip
      const ring = document.createElement('span');
      ring.className = 'fx-particle fx-particle--ring';
      ring.style.setProperty('--clr', '#DC2626');
      layer.appendChild(ring);

      const db = document.createElement('span');
      db.className = 'fx-particle fx-particle--db';
      db.textContent = '~134 dB';
      layer.appendChild(db);
    }

    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      const isStar = id === 'phuljhadi' || id === 'pulpul' || id === 'anar' || i % 2 === 0;
      p.className = isStar ? 'fx-particle fx-particle--star' : 'fx-particle';

      const size = id === 'snake' ? 8 + Math.random() * 6 : 5 + Math.random() * 6;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.background = colors[i % colors.length];

      let tx, ty;
      if (id === 'anar') {
        const spread = (Math.random() - 0.5) * 86;
        tx = spread;
        ty = -(32 + Math.random() * 44);
      } else if (id === 'snake') {
        tx = (Math.random() - 0.5) * 46;
        ty = -(28 + Math.random() * 34);
      } else if (id === 'rocket') {
        tx = 16 + Math.random() * 42;
        ty = -(24 + Math.random() * 44);
      } else {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
        const dist = 34 + Math.random() * 30;
        tx = Math.cos(angle) * dist;
        ty = Math.sin(angle) * dist;
      }

      p.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      p.style.setProperty('--ty', `${ty.toFixed(1)}px`);
      p.style.setProperty('--dur', `${540 + Math.round(Math.random() * 140)}ms`);
      layer.appendChild(p);
    }

    setTimeout(() => { layer.innerHTML = ''; }, 720);
  }

  /** Trigger card icon burst or gentle decrement puff */
  function triggerCardAnimation(id, mode = 'burst') {
    const card = document.querySelector(`.cracker-card[data-id="${id}"]`);
    if (!card) return;
    const stage = card.querySelector('.icon-stage');
    if (!stage) return;

    stage.classList.remove('is-bursting', 'is-saving');
    // Force reflow so rapid taps re-trigger cleanly
    void stage.offsetWidth;

    const cls = mode === 'save' ? 'is-saving' : 'is-bursting';
    stage.classList.add(cls);
    emitParticles(stage, id, mode);

    clearTimeout(stage._animTimer);
    stage._animTimer = setTimeout(() => {
      stage.classList.remove(cls);
    }, mode === 'save' ? 420 : 690);
  }

  /** Bounce quantity input when incremented/updated */
  function bounceQty(id) {
    const input = document.getElementById(`qty-${id}`);
    if (!input) return;
    input.classList.remove('is-bouncing');
    void input.offsetWidth;
    input.classList.add('is-bouncing');
  }

  /** Celebratory teal-and-gold burst over certificate preview canvas */
  function triggerCertificateCelebration() {
    if (isReducedMotion()) return;
    const layer = document.getElementById('celebrate-layer');
    if (!layer) return;
    layer.innerHTML = '';
    const colors = ['#0F766E', '#14B8A6', '#5EEAD4', '#D97706', '#FDE047'];

    for (let i = 0; i < 28; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const w = 6 + Math.random() * 8;
      const h = 4 + Math.random() * 6;
      piece.style.width = `${w}px`;
      piece.style.height = `${h}px`;
      piece.style.background = colors[i % colors.length];
      const angle = Math.random() * Math.PI * 2;
      const dist = 70 + Math.random() * 190;
      piece.style.setProperty('--tx', `${(Math.cos(angle) * dist).toFixed(0)}px`);
      piece.style.setProperty('--ty', `${(Math.sin(angle) * dist - 30).toFixed(0)}px`);
      piece.style.setProperty('--rot', `${(Math.random() * 540 - 270).toFixed(0)}deg`);
      piece.style.setProperty('--dur', `${750 + Math.round(Math.random() * 420)}ms`);
      layer.appendChild(piece);
    }

    setTimeout(() => { layer.innerHTML = ''; }, 1250);
  }

  /** Render citation badge buttons HTML */
  function renderCiteBadges(citations) {
    return (citations || [])
      .map(
        (num) =>
          `<button type="button" class="cite-badge" data-cite="${num}" aria-label="Source ${num}">[${num}]</button>`
      )
      .join('');
  }

  /** Build Quick Preset Chips */
  function renderPresets() {
    const host = document.getElementById('preset-chips');
    if (!host) return;
    host.innerHTML = DATA.PRESETS.map(
      (p) => `
        <button type="button" class="chip" data-preset="${p.id}" title="${p.hint}">
          ${p.label}
        </button>`
    ).join('');

    host.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset]');
      if (!btn) return;
      applyPreset(btn.dataset.preset);
    });

    const resetBtn = document.getElementById('btn-reset-all');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        for (const c of DATA.CRACKERS) state.quantities[c.id] = 0;
        state.activePreset = null;
        syncUI({ skipAnim: true });
      });
    }
  }

  /** Apply a named preset bundle */
  function applyPreset(presetId) {
    const preset = DATA.PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    for (const c of DATA.CRACKERS) {
      state.quantities[c.id] = preset.items[c.id] || 0;
    }
    state.activePreset = presetId;
    syncUI({ skipAnim: true });
    // Trigger playful staggered pops on included items
    Object.keys(preset.items).forEach((id, i) => {
      setTimeout(() => triggerCardAnimation(id, 'burst'), i * 70);
    });
  }

  /** Build the 8 Firecracker Cards */
  function renderCrackerGrid() {
    const grid = document.getElementById('cracker-grid');
    if (!grid) return;

    const sevClassMap = {
      extreme: 'severity-extreme',
      high: 'severity-high',
      moderate: 'severity-moderate',
      estimated: 'severity-estimated',
      noise: 'severity-noise'
    };

    grid.innerHTML = DATA.CRACKERS.map((c) => {
      const statusClass = c.sourceStatusType === 'peer' ? 'status-pill--peer' : 'status-pill--estimated';
      const peakValClass = c.peakPM25 === null ? 'card-peak-val card-peak-val--est' : 'card-peak-val';
      const quickAddHtml = c.quickAdd
        ? `<button type="button" class="quick-add-chip" data-action="quick-add" data-id="${c.id}" data-amount="${c.quickAdd.amount}">${c.quickAdd.label}</button>`
        : '';

      return `
        <article class="cracker-card" data-id="${c.id}" role="listitem">
          <div class="card-top">
            <span class="status-pill ${statusClass}">
              ${c.sourceStatus}${renderCiteBadges(c.citations)}
            </span>
            <span class="severity-tag ${sevClassMap[c.severity] || 'severity-estimated'}">${c.severityLabel}</span>
          </div>

          <button type="button" class="icon-stage" data-action="replay" data-id="${c.id}" aria-label="${c.ariaHint}">
            ${ICONS.get(c.id)}
            <span class="burst-layer" aria-hidden="true"></span>
          </button>

          <div class="card-title-block">
            <h3 class="card-title">${c.name}</h3>
            <p class="card-local">${c.localName}</p>
          </div>

          <div class="card-peak">
            <span class="card-peak-label">Peak PM<sub>2.5</sub> (breathing distance)</span>
            <span class="${peakValClass}">${c.peakDisplay}</span>
            <span class="card-peak-sub">${c.peakSub}</span>
          </div>

          <div class="card-meta-grid">
            <div class="meta-box">
              <span class="meta-box-k">Active wt.</span>
              <span class="meta-box-v">${c.activeWeight}</span>
            </div>
            <div class="meta-box">
              <span class="meta-box-k">Cig. equiv.</span>
              <span class="meta-box-v">${c.cigDisplay}</span>
            </div>
            <div class="meta-box">
              <span class="meta-box-k">PM<sub>2.5</sub>/unit</span>
              <span class="meta-box-v">${c.pm25Range}</span>
            </div>
          </div>

          <p class="card-hazard">${c.hazardNote}</p>

          <div class="card-controls">
            <div class="stepper-row">
              <div class="stepper" role="group" aria-label="Quantity for ${c.name}">
                <button type="button" class="step-btn step-btn--minus" data-action="dec" data-id="${c.id}" aria-label="Decrease ${c.name}" disabled>−</button>
                <input
                  type="number"
                  id="qty-${c.id}"
                  class="qty-input"
                  data-id="${c.id}"
                  min="0"
                  max="999"
                  step="1"
                  inputmode="numeric"
                  value="0"
                  aria-label="Number of ${c.name} skipped"
                />
                <button type="button" class="step-btn step-btn--plus" data-action="inc" data-id="${c.id}" aria-label="Increase ${c.name}">+</button>
              </div>
            </div>

            <div class="quick-add-row">
              <span class="unit-hint">per ${c.unitLabel}</span>
              ${quickAddHtml}
            </div>

            <div class="card-subtotal" id="sub-${c.id}"></div>
          </div>
        </article>
      `;
    }).join('');

    // Event delegation on grid
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;

      if (action === 'replay') {
        triggerCardAnimation(id, 'burst');
      } else if (action === 'inc') {
        setQty(id, (state.quantities[id] || 0) + 1);
      } else if (action === 'dec') {
        setQty(id, Math.max(0, (state.quantities[id] || 0) - 1));
      } else if (action === 'quick-add') {
        const amt = Number(btn.dataset.amount) || 10;
        setQty(id, (state.quantities[id] || 0) + amt);
      }
    });

    grid.addEventListener('input', (e) => {
      if (!e.target.matches('.qty-input')) return;
      const id = e.target.dataset.id;
      const raw = parseInt(e.target.value, 10);
      const val = Number.isNaN(raw) ? 0 : Math.min(999, Math.max(0, raw));
      setQty(id, val, { fromInput: true });
    });

    grid.addEventListener('blur', (e) => {
      if (!e.target.matches('.qty-input')) return;
      const id = e.target.dataset.id;
      e.target.value = String(state.quantities[id] || 0);
    }, true);
  }

  /** Update a single cracker quantity and trigger feedback */
  function setQty(id, newVal, opts = {}) {
    const prev = state.quantities[id] || 0;
    const clamped = Math.min(999, Math.max(0, Math.floor(newVal)));
    state.quantities[id] = clamped;
    state.activePreset = null;

    if (clamped > prev) {
      triggerCardAnimation(id, 'burst');
      bounceQty(id);
    } else if (clamped < prev) {
      triggerCardAnimation(id, 'save');
      bounceQty(id);
    }

    syncUI({ skipInputRewriteId: opts.fromInput ? id : null });
  }

  /** Sync cards, KPIs, mobile sticky bar, ambient particles & certificate preview */
  function syncUI(opts = {}) {
    const totals = DATA.calculateTotals(state.quantities);

    // Preset chip active highlight
    document.querySelectorAll('[data-preset]').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.preset === state.activePreset);
    });

    // Update each card
    for (const c of DATA.CRACKERS) {
      const q = state.quantities[c.id] || 0;
      const card = document.querySelector(`.cracker-card[data-id="${c.id}"]`);
      if (!card) continue;
      card.classList.toggle('is-selected', q > 0);

      const input = document.getElementById(`qty-${c.id}`);
      if (input && opts.skipInputRewriteId !== c.id) {
        input.value = String(q);
      }

      const minusBtn = card.querySelector('.step-btn--minus');
      if (minusBtn) minusBtn.disabled = q <= 0;

      const sub = document.getElementById(`sub-${c.id}`);
      if (sub && q > 0) {
        const pm = q * c.pm25Grams;
        const cg = Math.round(q * c.cigEquiv);
        sub.textContent = `${fmt(pm, pm % 1 === 0 ? 0 : 1)} g PM2.5 · ~${fmt(cg)} cig equiv.`;
      }
    }

    // Update KPI readouts with smooth count-up tweening
    const pmDec = totals.pm25Mid % 1 === 0 ? 0 : 1;
    animateValue('kpi-pm25', 'pm25', totals.pm25Mid, pmDec);
    animateValue('kpi-car', 'car', totals.carHours, 0);
    animateValue('kpi-cig', 'cig', totals.cigEquiv, 0);
    animateValue('kpi-air', 'air', totals.cleanAirM3, 0);

    const rangeEl = document.getElementById('kpi-pm25-range');
    if (rangeEl) {
      rangeEl.textContent =
        totals.totalUnits > 0
          ? `Estimated range: ${fmt(totals.pm25Min, totals.pm25Min % 1 === 0 ? 0 : 1)}–${fmt(totals.pm25Max, totals.pm25Max % 1 === 0 ? 0 : 1)} g`
          : 'Select crackers below to estimate';
    }

    const airHelper = document.getElementById('kpi-air-helper');
    if (airHelper) {
      airHelper.textContent =
        totals.totalUnits > 0
          ? `≈ ${fmt(totals.bedrooms)} avg. bedrooms (35 m³ each)`
          : "Below 60 µg/m³ daily limit (~16,667 m³/g)";
    }

    // Total items pill
    const pill = document.getElementById('total-units-pill');
    const pillCount = document.getElementById('total-units-count');
    const pillWord = document.getElementById('total-units-word');
    if (pillCount) pillCount.textContent = fmt(totals.totalUnits);
    if (pillWord) pillWord.textContent = totals.totalUnits === 1 ? 'item' : 'items';
    if (pill) pill.classList.toggle('has-items', totals.totalUnits > 0);

    // Summary strip
    const sumLine = document.getElementById('calc-summary-line');
    if (sumLine) {
      if (totals.totalUnits > 0) {
        const list = DATA.formatSkippedSummary(totals.activeItems, 6);
        sumLine.innerHTML = `Skipped: <strong>${list}</strong> → ~<strong>${fmt(totals.pm25Mid, pmDec)} g PM<sub>2.5</sub></strong> avoided.`;
      } else {
        sumLine.textContent =
          'Add firecrackers above, or skip straight ahead to sign a general firecracker-free pledge.';
      }
    }

    // Sticky mobile bottom bar
    const mobBar = document.getElementById('mobile-sticky-bar');
    if (mobBar) {
      const showBar = totals.totalUnits > 0;
      mobBar.hidden = !showBar;
      document.body.classList.toggle('has-sticky-bar', showBar);
      if (showBar) {
        document.getElementById('mob-pm25').textContent = fmt(totals.pm25Mid, pmDec);
        document.getElementById('mob-car').textContent = fmt(totals.carHours);
        document.getElementById('mob-units').textContent = fmt(totals.totalUnits);
        const mw = document.getElementById('mob-unit-word');
        if (mw) mw.textContent = totals.totalUnits === 1 ? 'item' : 'items';
      }
    }

    // Shift ambient particles toward clean-air teal
    updateAmbientTone(totals.pm25Mid);

    // Live-update certificate preview
    renderCertificatePreview(totals);
  }

  /** Render live certificate Canvas */
  function renderCertificatePreview(totalsOverride) {
    const canvas = document.getElementById('certificate-canvas');
    if (!canvas) return;
    const totals = totalsOverride || DATA.calculateTotals(state.quantities);
    const nameInput = document.getElementById('input-name');
    const locInput = document.getElementById('input-location');
    const occInput = document.getElementById('input-occasion');

    CERT.render(canvas, {
      format: state.format,
      name: nameInput ? nameInput.value : '',
      location: locInput ? locInput.value : '',
      occasion: occInput ? occInput.value : 'New Year 2027',
      totals,
      certId: state.certId,
      dateStr: state.dateStr
    });

    const badge = document.getElementById('preview-badge');
    if (badge) {
      const fmtLabel = CERT.FORMATS[state.format].label;
      badge.textContent = state.hasGenerated
        ? `Ready · ${fmtLabel}`
        : `Live Preview · ${fmtLabel}`;
    }

    const idEl = document.getElementById('preview-id');
    if (idEl) idEl.textContent = state.certId;
  }

  /** Wire Certificate form, validation, download, WhatsApp share & copy */
  function initCertificateForm() {
    const form = document.getElementById('pledge-form');
    const nameInput = document.getElementById('input-name');
    const locInput = document.getElementById('input-location');
    const occInput = document.getElementById('input-occasion');
    const nameCount = document.getElementById('name-count');
    const locCount = document.getElementById('location-count');
    const nameError = document.getElementById('name-error');
    const statusEl = document.getElementById('share-status');
    const downloadBtn = document.getElementById('btn-download');
    const shareBtn = document.getElementById('btn-share');
    const copyBtn = document.getElementById('btn-copy-msg');
    const copyLabel = document.getElementById('copy-msg-label');
    const canvas = document.getElementById('certificate-canvas');

    const showStatus = (msg, ms = 3200) => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      clearTimeout(statusEl._t);
      if (ms > 0) statusEl._t = setTimeout(() => { statusEl.textContent = ''; }, ms);
    };

    const validateName = () => {
      const cleaned = CERT.sanitizeText(nameInput.value, 50);
      if (!cleaned) {
        nameInput.classList.add('is-invalid');
        nameError.textContent = 'Please enter your name for the certificate.';
        nameInput.focus();
        return false;
      }
      nameInput.classList.remove('is-invalid');
      nameError.textContent = '';
      return true;
    };

    // Character counters + live redraw
    nameInput.addEventListener('input', () => {
      nameCount.textContent = `${nameInput.value.length}/50`;
      if (nameInput.classList.contains('is-invalid') && nameInput.value.trim()) {
        nameInput.classList.remove('is-invalid');
        nameError.textContent = '';
      }
      renderCertificatePreview();
    });

    locInput.addEventListener('input', () => {
      locCount.textContent = `${locInput.value.length}/45`;
      renderCertificatePreview();
    });

    occInput.addEventListener('change', () => renderCertificatePreview());

    // Format toggle
    document.querySelectorAll('.format-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.format;
        if (!next || next === state.format) return;
        state.format = next;
        document.querySelectorAll('.format-btn').forEach((b) => {
          const active = b.dataset.format === next;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', String(active));
        });
        renderCertificatePreview();
      });
    });

    // Generate / Update button
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateName()) return;
      state.hasGenerated = true;
      state.certId = CERT.generateId();
      state.dateStr = CERT.formatDate(new Date());
      renderCertificatePreview();
      triggerCertificateCelebration();
      showStatus('Certificate updated! Ready to download or share.');

      // Optional aggregate webhook ping (disabled unless PLEDGE_WEBHOOK_URL is set)
      if (PLEDGE_WEBHOOK_URL) {
        const totals = DATA.calculateTotals(state.quantities);
        fetch(PLEDGE_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            occasion: occInput.value,
            totalUnits: totals.totalUnits,
            pm25Grams: Number(totals.pm25Mid.toFixed(1)),
            date: new Date().toISOString()
          })
        }).catch(() => {});
      }
    });

    // Download PNG
    downloadBtn.addEventListener('click', async () => {
      if (!validateName()) return;
      state.hasGenerated = true;
      renderCertificatePreview();
      await new Promise((r) => setTimeout(r, 80));
      try {
        const filename = await CERT.downloadPNG(canvas, nameInput.value);
        showStatus(`Downloaded ${filename}`);
      } catch (_) {
        showStatus('Could not export image. Try taking a screenshot or long-pressing the preview.');
      }
    });

    // Native Share / WhatsApp Fallback
    shareBtn.addEventListener('click', async () => {
      if (!validateName()) return;
      state.hasGenerated = true;
      renderCertificatePreview();
      const totals = DATA.calculateTotals(state.quantities);
      const message = CERT.buildShareMessage({
        name: nameInput.value,
        location: locInput.value,
        occasion: occInput.value,
        totals
      });

      try {
        const blob = await CERT.toBlob(canvas);
        const file = new File(
          [blob],
          `Firecracker-Free-Pledge-${CERT.slugify(nameInput.value)}.png`,
          { type: 'image/png' }
        );
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'Firecracker-Free Pledge',
            text: message,
            files: [file]
          });
          showStatus('Shared successfully!');
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }

      // Fallback: copy share message + open WhatsApp share link
      await copyText(message);
      const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showStatus('Message copied & WhatsApp opened! Download PNG to attach your certificate.');
    });

    // Copy Share Message
    copyBtn.addEventListener('click', async () => {
      const totals = DATA.calculateTotals(state.quantities);
      const message = CERT.buildShareMessage({
        name: nameInput.value || 'I',
        location: locInput.value,
        occasion: occInput.value,
        totals
      });
      const ok = await copyText(message);
      if (ok) {
        copyLabel.textContent = 'Copied!';
        showStatus('Share message copied to clipboard.');
        setTimeout(() => { copyLabel.textContent = 'Copy Share Message'; }, 2200);
      } else {
        showStatus('Clipboard blocked — please copy manually.');
      }
    });
  }

  /** Clipboard helper with textarea fallback for older in-app WebViews */
  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  /** Interactive Citation & Info Popover (OWID / The Pudding style) */
  function initPopovers() {
    const popover = document.getElementById('source-popover');
    const tagEl = document.getElementById('popover-tag');
    const titleEl = document.getElementById('popover-title');
    const bodyEl = document.getElementById('popover-body');
    const linksEl = document.getElementById('popover-links');
    const closeBtn = document.getElementById('popover-close');

    if (!popover) return;

    let activeTrigger = null;
    let hideTimer = null;
    let pinnedByTap = false;

    const clearHideTimer = () => {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
    };

    const hidePopover = () => {
      clearHideTimer();
      popover.hidden = true;
      if (activeTrigger) {
        activeTrigger.setAttribute('aria-expanded', 'false');
        activeTrigger = null;
      }
      pinnedByTap = false;
    };

    const scheduleHide = () => {
      if (pinnedByTap) return;
      clearHideTimer();
      hideTimer = setTimeout(hidePopover, 180);
    };

    const positionPopover = (trigger) => {
      const rect = trigger.getBoundingClientRect();
      popover.style.left = '12px';
      popover.style.top = '12px';
      popover.hidden = false;

      const popRect = popover.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const margin = 12;

      let left = rect.left + rect.width / 2 - popRect.width / 2;
      left = Math.max(margin, Math.min(vw - popRect.width - margin, left));

      let top = rect.bottom + 8;
      if (top + popRect.height > vh - margin) {
        top = rect.top - popRect.height - 8;
      }
      top = Math.max(margin, Math.min(vh - popRect.height - margin, top));

      popover.style.left = `${Math.round(left)}px`;
      popover.style.top = `${Math.round(top)}px`;
    };

    const showForTrigger = (trigger, pin = false) => {
      clearHideTimer();
      const citeId = trigger.dataset.cite;
      const infoId = trigger.dataset.info;

      if (citeId) {
        const src = DATA.SOURCES[citeId];
        if (!src) return;
        tagEl.textContent = `${src.badge} · ${src.tag}`;
        titleEl.textContent = src.shortTitle;
        bodyEl.textContent = src.finding;
        let linksHtml = '';
        if (src.url) {
          linksHtml += `<a href="${src.url}" target="_blank" rel="noopener noreferrer">${src.linkLabel}</a>`;
        }
        if (src.secondaryUrl) {
          linksHtml += `<a href="${src.secondaryUrl}" target="_blank" rel="noopener noreferrer">${src.secondaryLabel}</a>`;
        }
        if (src.actionModal) {
          linksHtml += `<button type="button" data-open-modal="sources-modal">${src.actionLabel} →</button>`;
        }
        linksEl.innerHTML = linksHtml;
      } else if (infoId) {
        const info = DATA.INFO_TOPICS[infoId];
        if (!info) return;
        tagEl.textContent = info.tag;
        titleEl.textContent = info.shortTitle;
        bodyEl.textContent = info.finding;
        const cites = (info.citations || [])
          .map((n) => {
            const s = DATA.SOURCES[n];
            return s && s.url
              ? `<a href="${s.url}" target="_blank" rel="noopener noreferrer">[${n}] ${s.shortTitle} ↗</a>`
              : `<button type="button" data-open-modal="sources-modal">[${n}] View Methodology →</button>`;
          })
          .join('');
        linksEl.innerHTML = cites;
      }

      if (activeTrigger && activeTrigger !== trigger) {
        activeTrigger.setAttribute('aria-expanded', 'false');
      }
      activeTrigger = trigger;
      activeTrigger.setAttribute('aria-expanded', 'true');
      pinnedByTap = pin;
      positionPopover(trigger);
    };

    // Hover / Focus for desktop pointers
    document.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (!e.target || typeof e.target.closest !== 'function') return;
      const trigger = e.target.closest('[data-cite], [data-info]');
      if (!trigger) return;
      showForTrigger(trigger, false);
    }, true);

    document.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (!e.target || typeof e.target.closest !== 'function') return;
      const trigger = e.target.closest('[data-cite], [data-info]');
      if (!trigger) return;
      scheduleHide();
    }, true);

    popover.addEventListener('pointerenter', clearHideTimer);
    popover.addEventListener('pointerleave', scheduleHide);

    document.addEventListener('focusin', (e) => {
      if (!e.target || typeof e.target.closest !== 'function') return;
      const trigger = e.target.closest('[data-cite], [data-info]');
      if (trigger) showForTrigger(trigger, false);
    });

    // Tap / Click toggle
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-cite], [data-info]');
      if (trigger) {
        e.stopPropagation();
        if (activeTrigger === trigger && !popover.hidden && pinnedByTap) {
          hidePopover();
        } else {
          showForTrigger(trigger, true);
        }
        return;
      }
      if (e.target.closest('#source-popover')) {
        if (e.target.closest('[data-open-modal]')) {
          hidePopover();
        }
        return;
      }
      if (!popover.hidden) hidePopover();
    });

    closeBtn.addEventListener('click', hidePopover);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !popover.hidden) hidePopover();
    });
    window.addEventListener('resize', () => {
      if (activeTrigger && !popover.hidden) positionPopover(activeTrigger);
    });
    window.addEventListener('scroll', () => {
      if (!popover.hidden && !pinnedByTap) hidePopover();
    }, { passive: true });
  }

  /** Populate & wire Sources & Methodology Modal */
  function initModal() {
    const tbody = document.getElementById('methodology-table-body');
    const refList = document.getElementById('modal-ref-list');

    if (tbody) {
      const peerRows = DATA.CRACKERS.filter((c) => c.sourceStatusType === 'peer');
      const estRows = DATA.CRACKERS.filter((c) => c.sourceStatusType !== 'peer');

      const rowHtml = (c) => `
        <tr>
          <td><strong>${c.name}</strong><br><span style="color:#64748B;font-size:0.75rem;">${c.localName}</span></td>
          <td>${c.activeWeight}</td>
          <td>${c.peakDisplay}<br><span style="color:#64748B;font-size:0.73rem;">${c.peakSub}</span></td>
          <td>${c.cigDisplay}<br><span style="color:#64748B;font-size:0.73rem;">${c.cigNote}</span></td>
          <td><strong>${c.pm25Grams} g</strong><br><span style="color:#64748B;font-size:0.73rem;">range ${c.pm25Range}</span></td>
          <td>${c.sourceStatus} [${c.citations.join(', ')}]</td>
        </tr>
      `;

      tbody.innerHTML = `
        <tr class="table-group-row table-group-row--peer">
          <td colspan="6">Rows 1–6 · Peer-Reviewed Measurements — Shah et al., Lung India (2019), Pune / CRF</td>
        </tr>
        ${peerRows.map(rowHtml).join('')}
        <tr class="table-group-row table-group-row--est">
          <td colspan="6">Rows 7–8 · Derived Estimates — Commercial NEC Weights × Emission Factor [4]</td>
        </tr>
        ${estRows.map(rowHtml).join('')}
      `;
    }

    if (refList) {
      refList.innerHTML = [1, 2, 3, 4]
        .map((id) => {
          const s = DATA.SOURCES[id];
          const links = [];
          if (s.url) {
            links.push(`<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.linkLabel}</a>`);
          }
          if (s.secondaryUrl) {
            links.push(`<a href="${s.secondaryUrl}" target="_blank" rel="noopener noreferrer">${s.secondaryLabel}</a>`);
          }
          return `
            <li>
              <strong>${s.shortTitle}</strong> — ${s.fullCitation}
              ${links.length ? `<div class="ref-links">${links.join('')}</div>` : ''}
            </li>
          `;
        })
        .join('');
    }

    const modal = document.getElementById('sources-modal');
    if (!modal) return;
    let lastFocused = null;

    const openModal = () => {
      lastFocused = document.activeElement;
      modal.hidden = false;
      document.body.classList.add('modal-open');
      const closeBtn = modal.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      modal.hidden = true;
      document.body.classList.remove('modal-open');
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    };

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-modal="sources-modal"]')) {
        openModal();
      } else if (e.target.closest('[data-close-modal="sources-modal"]')) {
        closeModal();
      } else if (e.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    const printBtn = document.getElementById('btn-print');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
  }

  /** Boot app */
  function init() {
    initAmbientParticles();
    renderPresets();
    renderCrackerGrid();
    initCertificateForm();
    initPopovers();
    initModal();
    syncUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
