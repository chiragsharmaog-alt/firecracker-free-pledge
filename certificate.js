/**
 * Firecracker-Free Pledge — High-DPI HTML5 Canvas Certificate Generator
 * Formats:
 *  - landscape: 1600 × 1130 px
 *  - square:    1080 × 1080 px (WhatsApp Share Card)
 * Attached to window.FFP_CERT.
 */
window.FFP_CERT = (() => {
  'use strict';

  const FORMATS = {
    landscape: { w: 1600, h: 1130, label: 'Landscape 1600×1130' },
    square:    { w: 1080, h: 1080, label: 'Square 1080×1080' }
  };

  const PALETTE = {
    bg: '#FAF7F2',
    bgCard: '#FFFFFF',
    ivoryEdge: '#F2ECE1',
    teal: '#0F766E',
    tealDark: '#0D5D57',
    tealBright: '#14B8A6',
    tealSoft: '#E6F6F4',
    amber: '#D97706',
    amberSoft: '#FEF3C7',
    slate: '#1B2430',
    muted: '#526071',
    lightMuted: '#6E7C8D',
    border: '#E3DCD0'
  };

  /** Generate client-side certificate ID (e.g., FFP-2027-A8K2M9) */
  function generateId() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return `FFP-2027-${code}`;
  }

  /** Format date as DD MMM YYYY */
  function formatDate(dateObj = new Date()) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dd = String(dateObj.getDate()).padStart(2, '0');
    const mmm = months[dateObj.getMonth()];
    const yyyy = dateObj.getFullYear();
    return `${dd} ${mmm} ${yyyy}`;
  }

  /** Clean & sanitize user text (preserving Unicode / Devanagari) */
  function sanitizeText(str, maxLen) {
    if (!str) return '';
    return String(str)
      .replace(/[\u0000-\u001F\u007F]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLen);
  }

  /** Slugify filename safely */
  function slugify(str) {
    const clean = sanitizeText(str, 40)
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    return clean || 'supporter';
  }

  /** Format number compactly with Indian/international commas */
  function fmtNum(n, decimals = 0) {
    if (decimals > 0) {
      const fixed = Number(n.toFixed(decimals));
      return fixed.toLocaleString('en-IN', { maximumFractionDigits: decimals });
    }
    return Math.round(n).toLocaleString('en-IN');
  }

  let activeRenderSeq = 0;

  /** Rounded rectangle helper (clamps radius safely to half min dimension) */
  function roundRect(ctx, x, y, w, h, r) {
    const cr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + cr, y);
    ctx.lineTo(x + w - cr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + cr);
    ctx.lineTo(x + w, y + h - cr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - cr, y + h);
    ctx.lineTo(x + cr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - cr);
    ctx.lineTo(x, y + cr);
    ctx.quadraticCurveTo(x, y, x + cr, y);
    ctx.closePath();
  }

  /** Word-wrap rich or plain lines cleanly on Canvas */
  function wrapText(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  /** Draw botanical-teal & soft-amber corner ornament */
  function drawCornerOrnament(ctx, x, y, sx, sy, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);

    ctx.strokeStyle = PALETTE.teal;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, size);
    ctx.lineTo(0, 0);
    ctx.lineTo(size, 0);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.amber;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(10, size * 0.65);
    ctx.lineTo(10, 10);
    ctx.lineTo(size * 0.65, 10);
    ctx.stroke();

    // Small diamond accent
    ctx.fillStyle = PALETTE.amber;
    ctx.beginPath();
    ctx.moveTo(22, 16);
    ctx.lineTo(28, 22);
    ctx.lineTo(22, 28);
    ctx.lineTo(16, 22);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  /** Procedural clean-air laurel / leaf-spark crest */
  function drawCrest(ctx, cx, cy, scale = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // Outer subtle glow ring
    const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, 62);
    grad.addColorStop(0, 'rgba(20, 184, 166, 0.22)');
    grad.addColorStop(1, 'rgba(20, 184, 166, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 62, 0, Math.PI * 2);
    ctx.fill();

    // Laurel arcs left & right
    ctx.strokeStyle = PALETTE.teal;
    ctx.lineWidth = 2.4;
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.beginPath();
      ctx.arc(0, 4, 44, Math.PI * 0.62, Math.PI * 1.18);
      ctx.stroke();

      // Tiny leaves along arc
      const leafAngles = [2.15, 2.48, 2.82, 3.16, 3.48];
      for (const a of leafAngles) {
        const lx = Math.cos(a) * 44;
        const ly = 4 + Math.sin(a) * 44;
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(a + 0.5);
        ctx.fillStyle = a > 2.9 ? PALETTE.tealBright : PALETTE.teal;
        ctx.beginPath();
        ctx.ellipse(0, -6, 4.2, 8.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // Center badge circle
    ctx.fillStyle = PALETTE.teal;
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = PALETTE.amber;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 25.5, 0, Math.PI * 2);
    ctx.stroke();

    // Clean-air droplet leaf inside
    ctx.fillStyle = '#FAF7F2';
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.bezierCurveTo(11, -7, 15, 2, 13, 10);
    ctx.bezierCurveTo(10, 17, 2, 18, 0, 18);
    ctx.bezierCurveTo(-2, 18, -10, 17, -13, 10);
    ctx.bezierCurveTo(-15, 2, -11, -7, 0, -15);
    ctx.closePath();
    ctx.fill();

    // Inner stem & veins
    ctx.strokeStyle = PALETTE.tealDark;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(0, 13);
    ctx.moveTo(0, 3);
    ctx.lineTo(6.5, -2.5);
    ctx.moveTo(0, 8);
    ctx.lineTo(-6, 3);
    ctx.stroke();

    // Tiny warm-gold spark at top
    ctx.fillStyle = PALETTE.amber;
    ctx.beginPath();
    ctx.moveTo(0, -49);
    ctx.lineTo(3, -41);
    ctx.lineTo(11, -38);
    ctx.lineTo(3, -35);
    ctx.lineTo(0, -27);
    ctx.lineTo(-3, -35);
    ctx.lineTo(-11, -38);
    ctx.lineTo(-3, -41);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  /** Wait briefly for web fonts so Canvas draws Plus Jakarta Sans / Fraunces / Devanagari crisply */
  async function waitForFonts() {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 1800))
        ]);
      } catch (_) {
        // Proceed with system fallback fonts if font loading throws
      }
    }
  }

  /** Main Canvas Renderer */
  async function render(canvas, opts) {
    const mySeq = ++activeRenderSeq;
    await waitForFonts();
    if (mySeq !== activeRenderSeq) return;

    const formatKey = opts.format === 'square' ? 'square' : 'landscape';
    const dim = FORMATS[formatKey];
    const W = dim.w;
    const H = dim.h;

    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }

    const ctx = canvas.getContext('2d');
    const isSq = formatKey === 'square';
    const cx = W / 2;

    const rawName = sanitizeText(opts.name, 50);
    const displayName = rawName || 'Your Name';
    const isPlaceholderName = !rawName;
    const location = sanitizeText(opts.location, 45);
    const occasion = sanitizeText(opts.occasion, 40) || 'New Year 2027';
    const totals = opts.totals;
    const hasItems = totals && totals.totalUnits > 0;
    const certId = opts.certId || 'FFP-2027-PREVIEW';
    const dateStr = opts.dateStr || formatDate(new Date());
    const siteUrl = (window.FFP_DATA && window.FFP_DATA.SITE_URL) || '[YOUR_NETLIFY_URL]';

    // 1. Warm-ivory cardstock base + subtle ambient washes
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, W, H);

    const wash1 = ctx.createRadialGradient(W * 0.16, H * 0.14, 20, W * 0.16, H * 0.14, W * 0.52);
    wash1.addColorStop(0, 'rgba(20, 184, 166, 0.085)');
    wash1.addColorStop(1, 'rgba(20, 184, 166, 0)');
    ctx.fillStyle = wash1;
    ctx.fillRect(0, 0, W, H);

    const wash2 = ctx.createRadialGradient(W * 0.88, H * 0.86, 20, W * 0.88, H * 0.86, W * 0.45);
    wash2.addColorStop(0, 'rgba(217, 119, 6, 0.07)');
    wash2.addColorStop(1, 'rgba(217, 119, 6, 0)');
    ctx.fillStyle = wash2;
    ctx.fillRect(0, 0, W, H);

    // Subtle cardstock dot pattern
    ctx.fillStyle = 'rgba(15, 118, 110, 0.028)';
    const step = isSq ? 42 : 48;
    for (let x = 28; x < W - 20; x += step) {
      for (let y = 28; y < H - 20; y += step) {
        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Inner crisp certificate panel + double border frame
    const outerPad = isSq ? 38 : 48;
    roundRect(ctx, outerPad, outerPad, W - outerPad * 2, H - outerPad * 2, 18);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.fill();
    ctx.strokeStyle = PALETTE.teal;
    ctx.lineWidth = isSq ? 3.5 : 4;
    ctx.stroke();

    const innerPad = outerPad + 14;
    roundRect(ctx, innerPad, innerPad, W - innerPad * 2, H - innerPad * 2, 12);
    ctx.strokeStyle = 'rgba(217, 119, 6, 0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Decorative corner brackets
    const cOff = outerPad + 28;
    const cSize = isSq ? 44 : 58;
    drawCornerOrnament(ctx, cOff, cOff, 1, 1, cSize);
    drawCornerOrnament(ctx, W - cOff, cOff, -1, 1, cSize);
    drawCornerOrnament(ctx, cOff, H - cOff, 1, -1, cSize);
    drawCornerOrnament(ctx, W - cOff, H - cOff, -1, -1, cSize);

    // 3. Crest
    drawCrest(ctx, cx, isSq ? 142 : 148, isSq ? 0.96 : 1.08);

    // 4. Header titles
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = PALETTE.tealDark;
    ctx.font = `700 ${isSq ? 19 : 21}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
    ctx.fillText('CERTIFICATE OF COMMITMENT', cx, isSq ? 222 : 242);

    // Subtle divider line under eyebrow
    ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - (isSq ? 90 : 120), isSq ? 242 : 264);
    ctx.lineTo(cx + (isSq ? 90 : 120), isSq ? 242 : 264);
    ctx.stroke();

    ctx.fillStyle = PALETTE.slate;
    ctx.font = `700 ${isSq ? 52 : 66}px "Fraunces", "Noto Sans Devanagari", Georgia, serif`;
    ctx.fillText('Firecracker-Free Pledge', cx, isSq ? 288 : 316);

    // 5. Statement: "This certifies that"
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `500 ${isSq ? 22 : 25}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
    ctx.fillText('This certifies that', cx, isSq ? 344 : 382);

    // Auto-shrinking full name (supports Devanagari cleanly)
    const maxNameWidth = W - (isSq ? 190 : 280);
    let nameFontSize = isSq ? 58 : 74;
    ctx.font = `700 ${nameFontSize}px "Fraunces", "Noto Sans Devanagari", Georgia, serif`;
    while (ctx.measureText(displayName).width > maxNameWidth && nameFontSize > 28) {
      nameFontSize -= 2;
      ctx.font = `700 ${nameFontSize}px "Fraunces", "Noto Sans Devanagari", Georgia, serif`;
    }

    const nameY = isSq ? 404 : 450;
    ctx.fillStyle = isPlaceholderName ? '#64748B' : PALETTE.tealDark;
    ctx.fillText(displayName, cx, nameY);

    // Subtle underline beneath name
    const nameLineW = Math.min(maxNameWidth, Math.max(260, ctx.measureText(displayName).width + 44));
    ctx.strokeStyle = 'rgba(15, 118, 110, 0.35)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - nameLineW / 2, nameY + nameFontSize * 0.54);
    ctx.lineTo(cx + nameLineW / 2, nameY + nameFontSize * 0.54);
    ctx.stroke();

    // Location line (if provided) + pledge sentence
    let sentenceStartY = isSq ? 464 : 522;
    if (location) {
      ctx.fillStyle = PALETTE.amber;
      ctx.font = `700 ${isSq ? 21 : 24}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
      ctx.fillText(`from ${location}`, cx, sentenceStartY);
      sentenceStartY += isSq ? 38 : 42;
    }

    const statementText = `has pledged to celebrate ${occasion} firecracker-free—choosing cleaner air, quieter streets, and safer lungs.`;
    ctx.fillStyle = PALETTE.slate;
    ctx.font = `500 ${isSq ? 23 : 27}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
    const wrappedStatement = wrapText(ctx, statementText, W - (isSq ? 170 : 280));
    const lineH = isSq ? 34 : 38;
    wrappedStatement.forEach((line, idx) => {
      ctx.fillText(line, cx, sentenceStartY + idx * lineH);
    });

    const afterStatementY = sentenceStartY + wrappedStatement.length * lineH + (isSq ? 24 : 18);

    // 6. Impact Metric Boxes OR Proud General Pledge Crest
    if (hasItems) {
      const boxGap = isSq ? 16 : 26;
      const boxTotalW = W - (isSq ? 136 : 200);
      const boxW = (boxTotalW - boxGap * 2) / 3;
      const boxH = isSq ? 162 : 178;
      const startX = (W - boxTotalW) / 2;
      const boxY = afterStatementY;

      const metrics = [
        {
          value: `~${fmtNum(totals.pm25Mid, totals.pm25Mid % 1 === 0 ? 0 : 1)} g`,
          label: 'PM2.5 Avoided',
          sub: `est. ${fmtNum(totals.pm25Min, 0)}–${fmtNum(totals.pm25Max, 0)} g range`,
          primary: true
        },
        {
          value: `~${fmtNum(totals.cigEquiv)}`,
          label: 'Cigarette-Smoke Equiv.',
          sub: '50 m³ closed-room ratio',
          primary: false
        },
        {
          value: `~${fmtNum(totals.carHours)} hrs`,
          label: 'BS-VI Car Smoke Equiv.',
          sub: 'fine particles, not CO₂',
          primary: false
        }
      ];

      metrics.forEach((m, i) => {
        const x = startX + i * (boxW + boxGap);
        roundRect(ctx, x, boxY, boxW, boxH, 16);
        if (m.primary) {
          const g = ctx.createLinearGradient(x, boxY, x + boxW, boxY + boxH);
          g.addColorStop(0, PALETTE.teal);
          g.addColorStop(1, PALETTE.tealDark);
          ctx.fillStyle = g;
          ctx.fill();
        } else {
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.strokeStyle = PALETTE.border;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Metric value (auto-scale slightly for huge numbers)
        let vFont = isSq ? 38 : 48;
        ctx.font = `800 ${vFont}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
        while (ctx.measureText(m.value).width > boxW - 26 && vFont > 24) {
          vFont -= 2;
          ctx.font = `800 ${vFont}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
        }
        ctx.fillStyle = m.primary ? '#FFFFFF' : PALETTE.tealDark;
        ctx.fillText(m.value, x + boxW / 2, boxY + (isSq ? 60 : 66));

        // Label
        ctx.fillStyle = m.primary ? 'rgba(255,255,255,0.94)' : PALETTE.slate;
        ctx.font = `700 ${isSq ? 17 : 20}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
        ctx.fillText(m.label, x + boxW / 2, boxY + (isSq ? 105 : 116));

        // Subtitle
        ctx.fillStyle = m.primary ? 'rgba(255,255,255,0.8)' : PALETTE.lightMuted;
        ctx.font = `600 ${isSq ? 14 : 16}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
        ctx.fillText(m.sub, x + boxW / 2, boxY + (isSq ? 134 : 146));
      });

      // Clean-air pill line
      const pillY = boxY + boxH + (isSq ? 34 : 36);
      const pillText = `~${fmtNum(totals.cleanAirM3)} m³ clean air kept below India's 60 µg/m³ daily limit`;
      ctx.font = `700 ${isSq ? 16 : 19}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
      const pillW = Math.min(W - 140, ctx.measureText(pillText).width + 44);
      const pillH = isSq ? 42 : 46;
      roundRect(ctx, cx - pillW / 2, pillY - pillH / 2, pillW, pillH, 999);
      ctx.fillStyle = PALETTE.tealSoft;
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.25)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = PALETTE.tealDark;
      ctx.fillText(pillText, cx, pillY);

      // Compact skipped summary string
      const summary = window.FFP_DATA
        ? window.FFP_DATA.formatSkippedSummary(totals.activeItems, isSq ? 5 : 6)
        : '';
      if (summary) {
        const sumText = `Skipped: ${summary}`;
        ctx.fillStyle = PALETTE.muted;
        ctx.font = `600 ${isSq ? 15 : 17}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
        const sumLines = wrapText(ctx, sumText, W - (isSq ? 150 : 220));
        sumLines.slice(0, 2).forEach((ln, idx) => {
          ctx.fillText(ln, cx, pillY + (isSq ? 44 : 46) + idx * 22);
        });
      }
    } else {
      // Proud General Firecracker-Free Pledge crest instead of 0 g boxes
      const bannerW = W - (isSq ? 170 : 280);
      const bannerH = isSq ? 190 : 196;
      const bx = cx - bannerW / 2;
      const by = afterStatementY + (isSq ? 8 : 12);

      roundRect(ctx, bx, by, bannerW, bannerH, 20);
      const bgGrad = ctx.createLinearGradient(bx, by, bx + bannerW, by + bannerH);
      bgGrad.addColorStop(0, PALETTE.tealSoft);
      bgGrad.addColorStop(1, '#F0FDFA');
      ctx.fillStyle = bgGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.35)';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Star ribbon badge
      ctx.fillStyle = PALETTE.amber;
      ctx.font = `700 ${isSq ? 20 : 22}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText('★  CLEAN-AIR ADVOCATE  ★', cx, by + (isSq ? 48 : 50));

      ctx.fillStyle = PALETTE.tealDark;
      ctx.font = `700 ${isSq ? 34 : 42}px "Fraunces", "Noto Sans Devanagari", Georgia, serif`;
      ctx.fillText('General Firecracker-Free Pledge', cx, by + (isSq ? 100 : 104));

      ctx.fillStyle = PALETTE.muted;
      ctx.font = `500 ${isSq ? 18 : 20}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
      ctx.fillText('Committed to zero firecrackers, protecting children, elders, pets & shared air.', cx, by + (isSq ? 148 : 150));
    }

    // 7. Footer separator & metadata (clear of inner border & corner ornaments)
    const footLineY = H - (isSq ? 168 : 168);
    ctx.strokeStyle = PALETTE.border;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(innerPad + 64, footLineY);
    ctx.lineTo(W - innerPad - 64, footLineY);
    ctx.stroke();

    const footTextY = H - (isSq ? 128 : 126);
    const leftX = innerPad + 66;
    const rightX = W - innerPad - 66;

    // Left: Date
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.lightMuted;
    ctx.font = `700 ${isSq ? 13 : 14}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('PLEDGE DATE', leftX, footTextY - 14);
    ctx.fillStyle = PALETTE.slate;
    ctx.font = `700 ${isSq ? 19 : 21}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(dateStr, leftX, footTextY + 11);

    // Center: URL
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.tealDark;
    ctx.font = `700 ${isSq ? 16 : 18}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(siteUrl, cx, footTextY + 4);

    // Right: Certificate ID
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.lightMuted;
    ctx.font = `700 ${isSq ? 13 : 14}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('PLEDGE ID', rightX, footTextY - 14);
    ctx.fillStyle = PALETTE.slate;
    ctx.font = `700 ${isSq ? 19 : 21}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(certId, rightX, footTextY + 11);

    // Tiny methodology line cleanly inside bottom border
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.lightMuted;
    ctx.font = `500 ${isSq ? 12 : 13.5}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(
      'Estimates based on Shah et al., Lung India (2019) & emission factors · Educational estimate, not direct household measurement.',
      cx,
      H - (isSq ? 82 : 84)
    );
  }

  /** Export canvas as PNG Blob */
  function toBlob(canvas) {
    return new Promise((resolve, reject) => {
      if (canvas.toBlob) {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Canvas blob export returned null.'));
        }, 'image/png', 1.0);
      } else {
        try {
          const dataUrl = canvas.toDataURL('image/png');
          const bin = atob(dataUrl.split(',')[1]);
          const arr = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          resolve(new Blob([arr], { type: 'image/png' }));
        } catch (err) {
          reject(err);
        }
      }
    });
  }

  /** Trigger PNG download (toBlob with toDataURL fallback) */
  async function downloadPNG(canvas, name) {
    const filename = `Firecracker-Free-Pledge-${slugify(name)}.png`;
    try {
      const blob = await toBlob(canvas);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      return filename;
    } catch (_) {
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return filename;
    }
  }

  /** Build WhatsApp / social share copy */
  function buildShareMessage({ name, location, occasion, totals }) {
    const siteUrl = (window.FFP_DATA && window.FFP_DATA.SITE_URL) || '[YOUR_NETLIFY_URL]';
    const who = sanitizeText(name, 50) || 'I';
    const locPart = sanitizeText(location, 45) ? ` (${sanitizeText(location, 45)})` : '';
    const occ = sanitizeText(occasion, 40) || 'New Year 2027';

    if (totals && totals.totalUnits > 0) {
      const pm = fmtNum(totals.pm25Mid, totals.pm25Mid % 1 === 0 ? 0 : 1);
      const summary = window.FFP_DATA ? window.FFP_DATA.formatSkippedSummary(totals.activeItems, 6) : '';
      return [
        `🌿 ${who}${locPart} just took the Firecracker-Free Pledge for ${occ}!`,
        ``,
        `By skipping ${summary}, that's an estimated:`,
        `• ~${pm} g PM2.5 smoke avoided`,
        `• ~${fmtNum(totals.carHours)} hrs of BS-VI car fine-particle exhaust (not CO₂)`,
        `• ~${fmtNum(totals.cigEquiv)} closed-room cigarette-smoke equivalent`,
        `• ~${fmtNum(totals.cleanAirM3)} m³ air kept below India's 60 µg/m³ daily limit`,
        ``,
        `Calculate your impact & create your own certificate:`,
        siteUrl
      ].join('\n');
    }

    return [
      `🌿 ${who}${locPart} just took the Firecracker-Free Pledge for ${occ}—choosing cleaner air, quieter streets, and safer lungs.`,
      ``,
      `Measure the smoke you avoid & make your own personalized certificate:`,
      siteUrl
    ].join('\n');
  }

  return {
    FORMATS,
    generateId,
    formatDate,
    sanitizeText,
    slugify,
    render,
    toBlob,
    downloadPNG,
    buildShareMessage
  };
})();
