/**
 * Firecracker-Free Pledge — Vibrant emoji-style inline SVG illustrations
 * Identical rendering across Android, iOS, and Desktop browsers.
 * Attached to window.FFP_ICONS.
 */
window.FFP_ICONS = (() => {
  'use strict';

  const SVGS = {
    /** 1. Snake Tablet (Saap / Naag Goli) — coiled dark carbon ash rising from a glowing pellet */
    snake: `
      <svg class="cracker-svg svg-snake" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="sn-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FEF08A"/>
            <stop offset="45%" stop-color="#F97316"/>
            <stop offset="100%" stop-color="#DC2626" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="sn-body" x1="20" y1="78" x2="72" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#334155"/>
            <stop offset="55%" stop-color="#1E293B"/>
            <stop offset="100%" stop-color="#475569"/>
          </linearGradient>
        </defs>
        <!-- Soft soot puffs -->
        <g class="sn-smoke">
          <circle cx="56" cy="24" r="7" fill="#94A3B8" opacity="0.45"/>
          <circle cx="67" cy="18" r="5" fill="#CBD5E1" opacity="0.5"/>
          <circle cx="44" cy="19" r="4.5" fill="#94A3B8" opacity="0.38"/>
        </g>
        <!-- Base foil saucer -->
        <ellipse cx="48" cy="79" rx="28" ry="8" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
        <ellipse cx="48" cy="77" rx="22" ry="5.5" fill="#E2E8F0"/>
        <!-- Small black tablet base -->
        <ellipse cx="48" cy="74" rx="11" ry="4" fill="#0F172A"/>
        <!-- Rising coiled ash snake -->
        <g class="sn-coil">
          <path d="M47 73 C32 71, 29 58, 45 55 C64 52, 65 40, 44 39 C29 38, 30 27, 48 28 C58 28.5, 62 34, 57 38"
                stroke="url(#sn-body)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Texture ridges -->
          <path d="M47 73 C32 71, 29 58, 45 55 C64 52, 65 40, 44 39 C29 38, 30 27, 48 28 C58 28.5, 62 34, 57 38"
                stroke="#64748B" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" opacity="0.55"/>
          <!-- Glowing ember tip -->
          <circle class="sn-ember" cx="55" cy="72" r="10" fill="url(#sn-glow)"/>
          <circle cx="55" cy="72" r="3.4" fill="#FDE047"/>
          <circle cx="53.5" cy="70.5" r="1.4" fill="#FFFFFF"/>
        </g>
      </svg>
    `,

    /** 2. 1,000-Wala Garland (Ladi / Laad) — braided string of red cracker tubes with gold wraps */
    ladi: `
      <svg class="cracker-svg svg-ladi" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ld-red" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#EF4444"/>
            <stop offset="100%" stop-color="#B91C1C"/>
          </linearGradient>
          <linearGradient id="ld-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#FDE047"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
        </defs>
        <g class="ld-bundle">
          <!-- Hanging fuse loop -->
          <path d="M48 11 C40 4, 56 4, 48 11 L48 22" stroke="#78350F" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Central braided spine -->
          <path d="M48 20 L48 80" stroke="#92400E" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Left & right staggered red crackers -->
          <g transform="rotate(-18 35 28)">
            <rect x="20" y="24" width="24" height="9" rx="4" fill="url(#ld-red)" stroke="#7F1D1D" stroke-width="1.5"/>
            <rect x="26" y="24" width="4" height="9" fill="url(#ld-gold)"/>
          </g>
          <g transform="rotate(18 61 28)">
            <rect x="52" y="24" width="24" height="9" rx="4" fill="url(#ld-red)" stroke="#7F1D1D" stroke-width="1.5"/>
            <rect x="66" y="24" width="4" height="9" fill="url(#ld-gold)"/>
          </g>
          <g transform="rotate(-22 33 42)">
            <rect x="17" y="38" width="25" height="9.5" rx="4" fill="url(#ld-red)" stroke="#7F1D1D" stroke-width="1.5"/>
            <rect x="23" y="38" width="4" height="9.5" fill="url(#ld-gold)"/>
          </g>
          <g transform="rotate(22 63 42)">
            <rect x="54" y="38" width="25" height="9.5" rx="4" fill="url(#ld-red)" stroke="#7F1D1D" stroke-width="1.5"/>
            <rect x="69" y="38" width="4" height="9.5" fill="url(#ld-gold)"/>
          </g>
          <g transform="rotate(-16 34 56)">
            <rect x="18" y="52" width="25" height="9.5" rx="4" fill="url(#ld-red)" stroke="#7F1D1D" stroke-width="1.5"/>
            <rect x="24" y="52" width="4" height="9.5" fill="url(#ld-gold)"/>
          </g>
          <g transform="rotate(16 62 56)">
            <rect x="53" y="52" width="25" height="9.5" rx="4" fill="url(#ld-red)" stroke="#7F1D1D" stroke-width="1.5"/>
            <rect x="68" y="52" width="4" height="9.5" fill="url(#ld-gold)"/>
          </g>
          <g transform="rotate(-12 36 70)">
            <rect x="21" y="66" width="23" height="9" rx="4" fill="url(#ld-red)" stroke="#7F1D1D" stroke-width="1.5"/>
            <rect x="27" y="66" width="4" height="9" fill="url(#ld-gold)"/>
          </g>
          <g transform="rotate(12 60 70)">
            <rect x="52" y="66" width="23" height="9" rx="4" fill="url(#ld-red)" stroke="#7F1D1D" stroke-width="1.5"/>
            <rect x="65" y="66" width="4" height="9" fill="url(#ld-gold)"/>
          </g>
          <!-- Sequential pop flashes -->
          <circle class="ld-flash f1" cx="24" cy="27" r="5" fill="#FEF08A"/>
          <circle class="ld-flash f2" cx="73" cy="43" r="5.5" fill="#FDBA74"/>
          <circle class="ld-flash f3" cx="24" cy="59" r="5.5" fill="#FEF08A"/>
          <circle class="ld-flash f4" cx="70" cy="73" r="6" fill="#FB923C"/>
          <!-- Active bottom fuse spark -->
          <path d="M48 80 Q50 85 55 86" stroke="#78350F" stroke-width="2.6" stroke-linecap="round"/>
          <path class="ld-spark" d="M56 80 L57.8 84.2 L62 86 L57.8 87.8 L56 92 L54.2 87.8 L50 86 L54.2 84.2 Z" fill="#F59E0B"/>
          <circle cx="56" cy="86" r="2.2" fill="#FEF9C3"/>
        </g>
      </svg>
    `,

    /** 3. Pulpul (Pop-Pop / String Sparkler) — silver/colorful metallic strip with bright snap burst */
    pulpul: `
      <svg class="cracker-svg svg-pulpul" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="pp-foil" x1="16" y1="26" x2="76" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#E0E7FF"/>
            <stop offset="45%" stop-color="#94A3B8"/>
            <stop offset="100%" stop-color="#475569"/>
          </linearGradient>
        </defs>
        <g class="pp-strip">
          <!-- Back ribbon strip -->
          <path d="M18 68 C26 56, 36 52, 48 48 C60 44, 68 38, 76 26" stroke="#CBD5E1" stroke-width="14" stroke-linecap="round"/>
          <path d="M18 68 C26 56, 36 52, 48 48 C60 44, 68 38, 76 26" stroke="url(#pp-foil)" stroke-width="10" stroke-linecap="round"/>
          <!-- Colorful foil knots/tabs -->
          <circle cx="24" cy="61" r="6" fill="#0F766E" stroke="#115E59" stroke-width="1.6"/>
          <circle cx="38" cy="52" r="6.5" fill="#D97706" stroke="#92400E" stroke-width="1.6"/>
          <circle cx="55" cy="44" r="6.5" fill="#DC2626" stroke="#991B1B" stroke-width="1.6"/>
          <circle cx="71" cy="31" r="6" fill="#0284C7" stroke="#075985" stroke-width="1.6"/>
          <!-- Highlights -->
          <circle cx="22.5" cy="59.5" r="2" fill="#FFFFFF" opacity="0.65"/>
          <circle cx="36.5" cy="50.5" r="2" fill="#FFFFFF" opacity="0.65"/>
          <circle cx="53.5" cy="42.5" r="2" fill="#FFFFFF" opacity="0.65"/>
          <circle cx="69.5" cy="29.5" r="2" fill="#FFFFFF" opacity="0.65"/>
        </g>
        <!-- Sharp yellow-white snap starburst -->
        <g class="pp-burst">
          <path d="M62 12 L65 24 L76 17 L69 27 L83 31 L70 35 L77 45 L66 39 L63 50 L59 38 L49 44 L54 34 L42 30 L55 26 L48 16 L59 22 Z"
                fill="#FDE047" stroke="#F59E0B" stroke-width="1.6" stroke-linejoin="round"/>
          <circle cx="62" cy="31" r="6" fill="#FFFFFF"/>
        </g>
        <!-- Secondary mini pops -->
        <g class="pp-mini">
          <path d="M25 32 L27 38 L33 40 L27 42 L25 48 L23 42 L17 40 L23 38 Z" fill="#FDBA74"/>
          <path d="M77 56 L78.5 60 L82.5 61.5 L78.5 63 L77 67 L75.5 63 L71.5 61.5 L75.5 60 Z" fill="#FDE047"/>
        </g>
      </svg>
    `,

    /** 4. Sparkler (Phuljhadi / Sursuri) — slim wire handle with warm golden starburst tip */
    phuljhadi: `
      <svg class="cracker-svg svg-phuljhadi" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="ph-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FEF9C3"/>
            <stop offset="45%" stop-color="#F59E0B" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Wire handle & chemical coating -->
        <line x1="18" y1="80" x2="62" y2="36" stroke="#64748B" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="34" y1="64" x2="60" y2="38" stroke="#334155" stroke-width="7.5" stroke-linecap="round"/>
        <line x1="34" y1="64" x2="58" y2="40" stroke="#475569" stroke-width="2.5" stroke-dasharray="1.5 4" stroke-linecap="round"/>
        <!-- Radiant spark head -->
        <g class="ph-sparks" transform-origin="61 35">
          <circle cx="61" cy="35" r="24" fill="url(#ph-halo)"/>
          <!-- Long golden rays -->
          <g stroke="#F59E0B" stroke-width="2.8" stroke-linecap="round">
            <line x1="61" y1="8" x2="61" y2="21"/>
            <line x1="61" y1="49" x2="61" y2="62"/>
            <line x1="34" y1="35" x2="47" y2="35"/>
            <line x1="75" y1="35" x2="88" y2="35"/>
          </g>
          <!-- Diagonal warm amber rays -->
          <g stroke="#EA580C" stroke-width="2.4" stroke-linecap="round">
            <line x1="42" y1="16" x2="51" y2="25"/>
            <line x1="71" y1="45" x2="80" y2="54"/>
            <line x1="80" y1="16" x2="71" y2="25"/>
            <line x1="51" y1="45" x2="42" y2="54"/>
          </g>
          <!-- Twinkling star dots -->
          <circle cx="61" cy="5" r="2.6" fill="#FDE047"/>
          <circle cx="88" cy="24" r="2.4" fill="#FB923C"/>
          <circle cx="82" cy="56" r="2.2" fill="#FDE047"/>
          <circle cx="40" cy="14" r="2.2" fill="#FDBA74"/>
          <circle cx="31" cy="36" r="2" fill="#FDE047"/>
          <!-- Bright inner star -->
          <path d="M61 20 L65 31 L76 35 L65 39 L61 50 L57 39 L46 35 L57 31 Z" fill="#FEF08A" stroke="#F59E0B" stroke-width="1.2"/>
          <circle cx="61" cy="35" r="5" fill="#FFFFFF"/>
        </g>
      </svg>
    `,

    /** 5. Ground Spinner (Chakri) — classic teal-red-gold spiral disc with concentric arc trails */
    chakri: `
      <svg class="cracker-svg svg-chakri" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ch-arc" x1="10" y1="10" x2="86" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F59E0B"/>
            <stop offset="50%" stop-color="#FDE047"/>
            <stop offset="100%" stop-color="#14B8A6"/>
          </linearGradient>
        </defs>
        <!-- Outer spin arc trails -->
        <g class="ch-trails">
          <path d="M48 8 A40 40 0 0 1 86 38" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M84 58 A40 40 0 0 1 52 88" stroke="#14B8A6" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M22 79 A40 40 0 0 1 10 42" stroke="#F97316" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="87" cy="44" r="3" fill="#FDE047"/>
          <circle cx="14" cy="33" r="2.6" fill="#F59E0B"/>
          <circle cx="43" cy="88" r="2.6" fill="#14B8A6"/>
        </g>
        <!-- Spinning wheel body -->
        <g class="ch-wheel" transform-origin="48 48">
          <circle cx="48" cy="48" r="28" fill="#14B8A6" stroke="#0F766E" stroke-width="2.6"/>
          <circle cx="48" cy="48" r="21" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
          <!-- Iconic chakri spiral -->
          <path d="M48 48 m0 -4 a4 4 0 1 1 -4 4 a9 9 0 1 1 9 9 a14 14 0 1 1 -14 -14 a19 19 0 0 1 28 -4"
                stroke="#B91C1C" stroke-width="3.6" stroke-linecap="round" fill="none"/>
          <!-- Side nozzle jets -->
          <rect x="70" y="42" width="12" height="7" rx="2.5" fill="#78350F" transform="rotate(18 76 45)"/>
          <path d="M81 46 L90 50 L83 54 Z" fill="#F97316"/>
          <rect x="14" y="47" width="12" height="7" rx="2.5" fill="#78350F" transform="rotate(18 20 50)"/>
          <path d="M15 50 L6 46 L13 42 Z" fill="#F59E0B"/>
          <!-- Center eyelet -->
          <circle cx="48" cy="48" r="5" fill="#0F172A"/>
          <circle cx="48" cy="48" r="2" fill="#FEF08A"/>
        </g>
      </svg>
    `,

    /** 6. Flower Pot (Anar) — decorated conical clay/foil pot erupting twinkling fountain sparks */
    anar: `
      <svg class="cracker-svg svg-anar" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="an-cone" x1="28" y1="48" x2="68" y2="84" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F59E0B"/>
            <stop offset="50%" stop-color="#D97706"/>
            <stop offset="100%" stop-color="#9A3412"/>
          </linearGradient>
          <linearGradient id="an-plume" x1="48" y1="48" x2="48" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FEF9C3"/>
            <stop offset="55%" stop-color="#F59E0B"/>
            <stop offset="100%" stop-color="#EA580C" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Fountain spark spray -->
        <g class="an-fountain">
          <path d="M48 47 C45 30, 32 19, 20 23" stroke="url(#an-plume)" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M48 47 C51 30, 64 19, 76 23" stroke="url(#an-plume)" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M48 47 C47 26, 40 12, 34 11" stroke="#FDE047" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M48 47 C49 26, 56 12, 62 11" stroke="#FDE047" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M48 47 L48 9" stroke="#FEF08A" stroke-width="3" stroke-linecap="round"/>
          <!-- Twinkling droplets -->
          <circle cx="19" cy="24" r="3" fill="#FB923C"/>
          <circle cx="77" cy="24" r="3" fill="#FB923C"/>
          <circle cx="32" cy="11" r="2.6" fill="#FDE047"/>
          <circle cx="64" cy="11" r="2.6" fill="#FDE047"/>
          <circle cx="48" cy="7" r="3.2" fill="#FEF08A"/>
          <circle cx="28" cy="31" r="2.1" fill="#FDE047"/>
          <circle cx="68" cy="31" r="2.1" fill="#FDE047"/>
        </g>
        <!-- Bright mouth glow -->
        <ellipse cx="48" cy="48" rx="9" ry="4" fill="#FEF08A"/>
        <!-- Conical body -->
        <path d="M40 48 L22 83 C21 85, 23 87, 25 87 L71 87 C73 87, 75 85, 74 83 L56 48 Z"
              fill="url(#an-cone)" stroke="#7C2D12" stroke-width="2" stroke-linejoin="round"/>
        <!-- Decorative teal & cream festive bands -->
        <path d="M35.5 57 L60.5 57 L64.5 65 L31.5 65 Z" fill="#0F766E"/>
        <path d="M29 70 L67 70 L70 76 L26 76 Z" fill="#FEF3C7"/>
        <!-- Zigzag diamond motif -->
        <path d="M34 61 L38 58.5 L42 61 L46 58.5 L50 61 L54 58.5 L58 61 L62 58.5" stroke="#FDE68A" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Mouth rim -->
        <ellipse cx="48" cy="48" rx="8" ry="3" fill="#451A03"/>
        <circle cx="48" cy="47.5" r="3.5" fill="#FEF9C3"/>
      </svg>
    `,

    /** 7. Sky Rocket — classic Indian wooden-stick bottle rocket tilted for takeoff */
    rocket: `
      <svg class="cracker-svg svg-rocket" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="rk-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#0F766E"/>
            <stop offset="50%" stop-color="#14B8A6"/>
            <stop offset="100%" stop-color="#0D9488"/>
          </linearGradient>
          <linearGradient id="rk-nose" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#EF4444"/>
            <stop offset="100%" stop-color="#B91C1C"/>
          </linearGradient>
        </defs>
        <!-- Aerial mini burst ring -->
        <g class="rk-burst">
          <circle cx="72" cy="19" r="10" stroke="#FDE047" stroke-width="2" stroke-dasharray="3 4" opacity="0.85"/>
          <path d="M72 5 L73.5 9.5 L78 11 L73.5 12.5 L72 17 L70.5 12.5 L66 11 L70.5 9.5 Z" fill="#F59E0B"/>
        </g>
        <!-- Rocket assembly -->
        <g class="rk-ship" transform="rotate(34 48 48)">
          <!-- Long bamboo stick -->
          <rect x="46" y="48" width="4.5" height="40" rx="2" fill="#B45309" stroke="#78350F" stroke-width="1"/>
          <!-- Tail flame plume -->
          <g class="rk-flame">
            <path d="M40 53 Q48 76 56 53 Z" fill="#F97316"/>
            <path d="M43 53 Q48 67 53 53 Z" fill="#FEF08A"/>
          </g>
          <!-- Side fins -->
          <path d="M36 42 L28 53 L39 51 Z" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.2"/>
          <path d="M60 42 L68 53 L57 51 Z" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.2"/>
          <!-- Cylindrical paper tube -->
          <rect x="37" y="25" width="22" height="29" rx="3" fill="url(#rk-body)" stroke="#115E59" stroke-width="1.8"/>
          <!-- Cream & gold diagonal stripes -->
          <rect x="37" y="34" width="22" height="5" fill="#FEF3C7"/>
          <rect x="37" y="43" width="22" height="4" fill="#F59E0B"/>
          <!-- Pointed red cone -->
          <path d="M35 26 L48 6 L61 26 Z" fill="url(#rk-nose)" stroke="#7F1D1D" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Shine highlight -->
          <line x1="42" y1="29" x2="42" y2="50" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.35"/>
        </g>
      </svg>
    `,

    /** 8. Sutli / Atom Bomb (Rassi / Laxmi Bomb) — twine-wrapped green bomb with shockwave rings */
    sutli: `
      <svg class="cracker-svg svg-sutli" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Expanding shockwave rings -->
        <g class="su-waves">
          <circle cx="48" cy="52" r="28" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="6 5" opacity="0.5"/>
          <circle cx="48" cy="52" r="38" stroke="#F97316" stroke-width="1.8" stroke-dasharray="5 6" opacity="0.38"/>
        </g>
        <!-- Main bomb body -->
        <g class="su-body">
          <!-- Fuse cord -->
          <path d="M48 25 C48 14, 62 12, 68 18" stroke="#451A03" stroke-width="4" stroke-linecap="round" fill="none"/>
          <!-- Fuse spark -->
          <g class="su-spark">
            <path d="M69 9 L71.2 15.2 L77.5 17.5 L71.2 19.8 L69 26 L66.8 19.8 L60.5 17.5 L66.8 15.2 Z" fill="#F59E0B"/>
            <circle cx="69" cy="17.5" r="3" fill="#FEF9C3"/>
          </g>
          <!-- Classic sutli cube/sphere wrapped in thick jute twine -->
          <rect x="24" y="29" width="48" height="46" rx="14" fill="#15803D" stroke="#14532D" stroke-width="2.4"/>
          <!-- Diagonal jute twine cross-wrapping -->
          <path d="M27 36 L69 68" stroke="#EAB308" stroke-width="4" stroke-linecap="round"/>
          <path d="M36 29 L72 56" stroke="#CA8A04" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M24 49 L58 75" stroke="#CA8A04" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M69 36 L27 68" stroke="#FDE047" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M60 29 L24 56" stroke="#CA8A04" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M72 49 L38 75" stroke="#EAB308" stroke-width="3.4" stroke-linecap="round"/>
          <!-- Center red warning band/seal -->
          <circle cx="48" cy="52" r="10.5" fill="#DC2626" stroke="#FEF2F2" stroke-width="2"/>
          <path d="M44 52 L48 46 L52 52 L48 58 Z" fill="#FEF08A"/>
          <!-- Highlight -->
          <path d="M31 35 C35 32, 41 31, 46 31" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.35"/>
        </g>
      </svg>
    `
  };

  function get(id) {
    return SVGS[id] || '';
  }

  return { get };
})();
