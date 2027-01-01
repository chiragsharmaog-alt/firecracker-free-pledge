/**
 * Firecracker-Free Pledge — Dataset, constants, presets & source citations.
 * Zero-build browser module attached to window.FFP_DATA.
 *
 * Note: Replace SITE_URL below with your live Netlify deployment URL
 * (also update meta tags in index.html and README.md).
 */
window.FFP_DATA = (() => {
  'use strict';

  const SITE_URL = 'https://chiragsharmaog-alt.github.io/firecracker-free-pledge';

  /** Conversion & reference constants */
  const CONSTANTS = {
    PM25_PER_CAR_KM_G: 0.003,       // BS-VI petrol car avg fine-particle exhaust (~g/km)
    CITY_SPEED_KMH: 40,             // Assumed average city driving speed
    PM25_PER_CAR_HOUR_G: 0.12,      // 0.003 * 40 = 0.12 g PM2.5 per driving hour
    CIG_BASELINE_UG_M3: 139,        // Closed 50 m³ room cigarette-smoke peak (µg/m³)
    INDIA_NAAQS_24H_UG_M3: 60,      // CPCB India 24-hr safe PM2.5 limit (µg/m³)
    WHO_2021_24H_UG_M3: 15,         // WHO 2021 24-hr PM2.5 guideline (µg/m³)
    AVG_BEDROOM_M3: 35,             // Helper visual: ~3.5m × 3.5m × 2.85m room
    CLEAN_AIR_M3_PER_G: 1000000 / 60, // ~16,667 m³ per gram at 60 µg/m³
    GREEN_CRACKER_RATIO: '50–70%'   // Certified green crackers vs conventional PM
  };

  /**
   * 8 common Indian firecracker categories.
   * Rows 1–6: Peer-reviewed Lung India (2019) Pune / CRF study.
   * Rows 7–8: Derived estimates from NEC weight & emission factors.
   */
  const CRACKERS = [
    {
      id: 'snake',
      name: 'Snake Tablet',
      localName: 'Saap / Naag Goli',
      shortLabel: 'Snake Tablet',
      pluralLabel: 'Snake Tablets',
      unitLabel: 'tablet',
      unitPlural: 'tablets',
      activeWeight: '~2–4 g',
      peakPM25: 64500,
      medianPM25: 39630,
      burnNote: 'burn ~9 s',
      peakDisplay: '64,500 µg/m³',
      peakSub: 'burn ~9 s · median 39,630 µg/m³',
      cigEquiv: 464,
      cigDisplay: '464',
      cigNote: 'exact IndiaSpend/CRF benchmark',
      pm25Grams: 0.7,
      pm25Min: 0.6,
      pm25Max: 0.8,
      pm25Range: '0.6–0.8 g',
      sourceStatus: 'Peer-reviewed',
      sourceStatusType: 'peer',
      citations: [1, 2],
      hazardNote: 'Silent; toxic soot inhaled from ~1 ft away',
      severity: 'extreme',
      severityLabel: 'Highest peak',
      quickAdd: null,
      ariaHint: 'Trigger snake tablet coil animation'
    },
    {
      id: 'ladi',
      name: '1,000-Wala Garland',
      localName: 'Ladi / Laad',
      shortLabel: 'Ladi',
      pluralLabel: 'Ladis',
      unitLabel: 'string',
      unitPlural: 'strings',
      activeWeight: '~150–250 g',
      peakPM25: 38540,
      medianPM25: 21660,
      burnNote: 'burn ~48 s',
      peakDisplay: '38,540 µg/m³',
      peakSub: 'burn ~48 s · median 21,660 µg/m³',
      cigEquiv: 277,
      cigDisplay: '277',
      cigNote: 'exact IndiaSpend/CRF benchmark',
      pm25Grams: 40,
      pm25Min: 30,
      pm25Max: 50,
      pm25Range: '30–50 g',
      sourceStatus: 'Peer-reviewed',
      sourceStatusType: 'peer',
      citations: [1, 2],
      hazardNote: 'Very loud; lingering smoke for 6+ minutes',
      severity: 'extreme',
      severityLabel: 'Largest total mass',
      quickAdd: null,
      ariaHint: 'Trigger ladi garland flash animation'
    },
    {
      id: 'pulpul',
      name: 'Pop-Pop / String Sparkler',
      localName: 'Pulpul',
      shortLabel: 'Pulpul',
      pluralLabel: 'Pulpuls',
      unitLabel: 'strip',
      unitPlural: 'strips',
      activeWeight: '~10–15 g',
      peakPM25: 28950,
      medianPM25: 12120,
      burnNote: null,
      peakDisplay: '28,950 µg/m³',
      peakSub: 'median 12,120 µg/m³',
      cigEquiv: 208,
      cigDisplay: '208',
      cigNote: '28,950 ÷ 139 µg/m³',
      pm25Grams: 2.5,
      pm25Min: 2,
      pm25Max: 3,
      pm25Range: '2–3 g',
      sourceStatus: 'Peer-reviewed',
      sourceStatusType: 'peer',
      citations: [1, 2],
      hazardNote: 'Low noise; dense metal-powder smoke close to kids',
      severity: 'high',
      severityLabel: 'Very high peak',
      quickAdd: null,
      ariaHint: 'Trigger pulpul snap starburst animation'
    },
    {
      id: 'phuljhadi',
      name: 'Sparkler',
      localName: 'Phuljhadi / Sursuri',
      shortLabel: 'Phuljhadi',
      pluralLabel: 'Phuljhadis',
      unitLabel: 'stick',
      unitPlural: 'sticks',
      activeWeight: '~5–8 g',
      peakPM25: 10390,
      medianPM25: 5230,
      burnNote: null,
      peakDisplay: '10,390 µg/m³',
      peakSub: 'median 5,230 µg/m³',
      cigEquiv: 75,
      cigDisplay: '75',
      cigNote: '10,390 ÷ 139 µg/m³',
      pm25Grams: 1.3,
      pm25Min: 1,
      pm25Max: 1.6,
      pm25Range: '1–1.6 g',
      sourceStatus: 'Peer-reviewed',
      sourceStatusType: 'peer',
      citations: [1, 2],
      hazardNote: 'Low noise; heavy iron/aluminium spark exposure',
      severity: 'high',
      severityLabel: 'Close-range sparks',
      quickAdd: { amount: 10, label: '+10 (1 box)' },
      ariaHint: 'Trigger phuljhadi sparkler animation'
    },
    {
      id: 'chakri',
      name: 'Ground Spinner',
      localName: 'Chakri',
      shortLabel: 'Chakri',
      pluralLabel: 'Chakris',
      unitLabel: 'piece',
      unitPlural: 'pieces',
      activeWeight: '~10–15 g',
      peakPM25: 9490,
      medianPM25: 3029,
      burnNote: null,
      peakDisplay: '9,490 µg/m³',
      peakSub: 'median 3,029 µg/m³',
      cigEquiv: 68,
      cigDisplay: '68',
      cigNote: '9,490 ÷ 139 µg/m³',
      pm25Grams: 2.5,
      pm25Min: 2,
      pm25Max: 3,
      pm25Range: '2–3 g',
      sourceStatus: 'Peer-reviewed',
      sourceStatusType: 'peer',
      citations: [1, 2],
      hazardNote: 'Low noise; ground-level smoke plume',
      severity: 'moderate',
      severityLabel: 'Ground plume',
      quickAdd: null,
      ariaHint: 'Trigger chakri spin animation'
    },
    {
      id: 'anar',
      name: 'Flower Pot',
      localName: 'Anar',
      shortLabel: 'Anar',
      pluralLabel: 'Anars',
      unitLabel: 'piece',
      unitPlural: 'pieces',
      activeWeight: '~25–40 g',
      peakPM25: 4860,
      medianPM25: 1866,
      burnNote: null,
      peakDisplay: '4,860 µg/m³',
      peakSub: 'median 1,866 µg/m³ · lowest at 6 ft, still >80× safe limit',
      cigEquiv: 35,
      cigDisplay: '35',
      cigNote: '4,860 ÷ 139 µg/m³',
      pm25Grams: 6.5,
      pm25Min: 5,
      pm25Max: 8,
      pm25Range: '5–8 g',
      sourceStatus: 'Peer-reviewed',
      sourceStatusType: 'peer',
      citations: [1, 2],
      hazardNote: 'Low–moderate noise; strontium/barium/metal fallout',
      severity: 'moderate',
      severityLabel: '>80× safe limit',
      quickAdd: null,
      ariaHint: 'Trigger anar fountain animation'
    },
    {
      id: 'rocket',
      name: 'Sky Rocket',
      localName: 'Rocket',
      shortLabel: 'Rocket',
      pluralLabel: 'Rockets',
      unitLabel: 'piece',
      unitPlural: 'pieces',
      activeWeight: '~20–35 g',
      peakPM25: null,
      medianPM25: null,
      burnNote: null,
      peakDisplay: 'High-altitude dispersion',
      peakSub: 'High-altitude dispersion — not in Pune ground study',
      cigEquiv: 32.5,
      cigDisplay: '~25–40',
      cigNote: 'midpoint 32.5 estimated',
      pm25Grams: 5.5,
      pm25Min: 4,
      pm25Max: 7,
      pm25Range: '4–7 g',
      sourceStatus: 'Estimated',
      sourceStatusType: 'estimated',
      citations: [4],
      hazardNote: 'Moderate–loud; strontium, barium, copper dust',
      severity: 'estimated',
      severityLabel: 'Estimated',
      quickAdd: null,
      ariaHint: 'Trigger rocket launch animation'
    },
    {
      id: 'sutli',
      name: 'Sutli / Atom Bomb',
      localName: 'Rassi / Laxmi Bomb',
      shortLabel: 'Sutli Bomb',
      pluralLabel: 'Sutli Bombs',
      unitLabel: 'piece',
      unitPlural: 'pieces',
      activeWeight: '~15–25 g',
      peakPM25: null,
      medianPM25: null,
      burnNote: null,
      peakDisplay: 'Shockwave burst',
      peakSub: 'Shockwave burst — not in Pune ground study',
      cigEquiv: 37.5,
      cigDisplay: '~30–45',
      cigNote: 'midpoint 37.5 estimated',
      pm25Grams: 4.0,
      pm25Min: 3,
      pm25Max: 5,
      pm25Range: '3–5 g',
      sourceStatus: 'Estimated',
      sourceStatusType: 'estimated',
      citations: [3, 4],
      hazardNote: 'Extreme noise: ~134 dB (exceeds 125 dB(AI) legal cap)',
      severity: 'noise',
      severityLabel: '~134 dB peak',
      quickAdd: null,
      ariaHint: 'Trigger sutli bomb shockwave animation'
    }
  ];

  /** Preset bundles for instant exploration */
  const PRESETS = [
    {
      id: 'household',
      label: 'Example Household',
      hint: '1 ladi + 10 phuljhadis + 5 anars',
      items: { ladi: 1, phuljhadi: 10, anar: 5 }
    },
    {
      id: 'kids',
      label: "Kids' Pack",
      hint: '2 snake + 2 pulpul + 10 phuljhadis + 3 chakri',
      items: { snake: 2, pulpul: 2, phuljhadi: 10, chakri: 3 }
    },
    {
      id: 'festive',
      label: 'Festive Big Night',
      hint: '2 ladi + 10 anars + 10 rockets + 5 sutli + 20 phuljhadis',
      items: { ladi: 2, anar: 10, rocket: 10, sutli: 5, phuljhadi: 20 }
    }
  ];

  /** Exact source citations & interactive popover definitions */
  const SOURCES = {
    1: {
      id: 1,
      badge: '[1]',
      shortTitle: 'Shah et al. — Lung India (2019)',
      year: '2019',
      tag: 'Peer-reviewed study',
      finding:
        'Measured personal breathing-zone PM2.5 exposure from burning six common Indian firecrackers in Pune (Chest Research Foundation). Snake tablets peaked at 64,500 µg/m³ (~9 s burn); 1,000-wala garland peaked at 38,540 µg/m³.',
      fullCitation:
        'Shah R, Limaye S, Ujagare D, Madas S, Salvi S. "Personal exposures to particulate matter <2.5 µm in mass median aerodynamic diameter (PM2.5) pollution during the burning of six most commonly used firecrackers in India." Lung India, 2019; 36(4): 324–329. PMID: 31290418 · DOI: 10.4103/lungindia.lungindia_440_18.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6625239/',
      linkLabel: 'Read study on PubMed Central ↗',
      secondaryUrl: 'https://doi.org/10.4103/lungindia.lungindia_440_18',
      secondaryLabel: 'DOI ↗'
    },
    2: {
      id: 2,
      badge: '[2]',
      shortTitle: 'IndiaSpend / The Wire (CRF Benchmark)',
      year: '2017 / 2019',
      tag: 'Data-journalism reporting',
      finding:
        'Translated CRF Pune firecracker PM2.5 peaks into cigarette-smoke equivalents using ~139 µg/m³ per cigarette in a 50 m³ closed room: 464 cigarettes for a snake tablet and 277 for a 1,000-wala garland. Rows 3–6 apply the same 139 µg/m³ ratio.',
      fullCitation:
        'IndiaSpend / The Wire (Swagata Yadavar, Oct 2017 / Oct 2019) cigarette-equivalent reporting citing ~139 µg/m³ per cigarette in a 50 m³ closed room, derived from the Chest Research Foundation (Pune) study published in Lung India (2019).',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6625239/',
      linkLabel: 'Underlying Lung India study ↗',
      secondaryUrl:
        'https://www.google.com/search?q=%22Swagata+Yadavar%22+IndiaSpend+464+cigarettes+snake+tablet+firecrackers',
      secondaryLabel: 'Search IndiaSpend/Wire report ↗'
    },
    3: {
      id: 3,
      badge: '[3]',
      shortTitle: 'Noise & Safe PM2.5 Standards',
      year: 'CPCB / WHO',
      tag: 'Regulatory benchmarks',
      finding:
        'India Environment Protection Rules / Supreme Court cap firecracker noise at 125 dB(AI) or 145 dB(C)pk at 4 m. CPCB NAAQS 24-hr PM2.5 limit is 60 µg/m³ vs. WHO 2021 guideline of 15 µg/m³ (4× stricter).',
      fullCitation:
        'India Environment Protection Rules / Supreme Court noise caps: 125 dB(AI) or 145 dB(C)pk at 4 m. Central Pollution Control Board (CPCB) National Ambient Air Quality Standards (NAAQS) 24-hr PM2.5 safe limit: 60 µg/m³; World Health Organization (WHO) 2021 24-hr guideline: 15 µg/m³.',
      url: 'https://www.who.int/publications/i/item/9789240034228',
      linkLabel: 'WHO 2021 Air Quality Guidelines ↗',
      secondaryUrl:
        'https://www.google.com/search?q=CPCB+NAAQS+PM2.5+60+ug%2Fm3+India+firecracker+125+dB+noise+limit',
      secondaryLabel: 'Search CPCB / noise rules ↗'
    },
    4: {
      id: 4,
      badge: '[4]',
      shortTitle: 'Derived Estimates & Methodology',
      year: 'Modelled',
      tag: 'Transparent estimate',
      finding:
        'Commercial net explosive content (NEC) weight × ~200 g PM2.5/kg NEC (~20% pyrotechnic emission factor). BS-VI petrol car comparison: ~0.003 g PM2.5/km (~0.12 g/hr at 40 km/h city speed). Green crackers emit roughly 50–70% of conventional PM.',
      fullCitation:
        'Derived estimates using typical commercial net explosive content (NEC) weights multiplied by ~200 g PM2.5/kg NEC pyrotechnic emission factor (~20%). Vehicle equivalence uses BS-VI petrol car exhaust of ~0.003 g PM2.5/km (~0.12 g/hr at 40 km/h city speed) — fine particles only, not CO₂. Certified green crackers generally emit ~50–70% of conventional particulate matter.',
      url: null,
      linkLabel: null,
      actionModal: true,
      actionLabel: 'Open full Methodology table'
    }
  };

  /** Extra tooltip info popovers for KPI cards */
  const INFO_TOPICS = {
    pm25: {
      badge: 'ⓘ',
      shortTitle: 'Total PM2.5 Mass Avoided',
      tag: 'Formula',
      finding:
        'Sum of (quantity × midpoint PM2.5 mass per unit). Displays the plausible low–high range alongside the midpoint because commercial brands, powder density, and sizes vary widely.',
      citations: [1, 4]
    },
    car: {
      badge: 'ⓘ',
      shortTitle: 'BS-VI Car-Driving Hours (PM2.5 Only)',
      tag: 'Not CO₂',
      finding:
        'Calculated as Total PM2.5 (g) ÷ 0.12 g/hr, based on ~0.003 g PM2.5/km × 40 km/h average city driving for a modern BS-VI petrol car. This compares fine-particle soot only — NOT carbon dioxide (CO₂) emissions.',
      citations: [4]
    },
    cig: {
      badge: 'ⓘ',
      shortTitle: 'Closed-Room Cigarette-Smoke Equivalent',
      tag: 'Important context',
      finding:
        'Each unit’s CRF value compares a single simulated breathing-zone peak event against ~139 µg/m³ per cigarette in a 50 m³ closed room. Totals illustrate cumulative smoke-equivalent impact — not a single sealed room filled simultaneously.',
      citations: [1, 2]
    },
    air: {
      badge: 'ⓘ',
      shortTitle: 'Clean-Air Volume Protected',
      tag: 'NAAQS vs WHO',
      finding:
        'Calculated as (PM2.5 g × 1,000,000) ÷ 60 µg/m³ (India’s 24-hr NAAQS limit = ~16,667 m³ per gram). Under the stricter WHO 2021 24-hr guideline (15 µg/m³), the same smoke contaminates 4× as much air (~66,667 m³ per gram).',
      citations: [3]
    },
    green: {
      badge: 'ⓘ',
      shortTitle: 'About "Green Crackers"',
      tag: 'Evidence note',
      finding:
        'Formulations certified as "green" crackers reduce certain barium/metal additives and lower particulate output, yet generally still emit roughly 50–70% of the fine particulate matter of conventional crackers.',
      citations: [4]
    }
  };

  /** Calculate full impact metrics for a given qty map */
  function calculateTotals(quantities) {
    let totalUnits = 0;
    let pm25Mid = 0;
    let pm25Min = 0;
    let pm25Max = 0;
    let cigMid = 0;
    const activeItems = [];

    for (const c of CRACKERS) {
      const q = Math.max(0, Math.floor(Number(quantities[c.id]) || 0));
      if (q > 0) {
        totalUnits += q;
        pm25Mid += q * c.pm25Grams;
        pm25Min += q * c.pm25Min;
        pm25Max += q * c.pm25Max;
        cigMid += q * c.cigEquiv;
        activeItems.push({ cracker: c, qty: q });
      }
    }

    const carHours = pm25Mid / CONSTANTS.PM25_PER_CAR_HOUR_G;
    const cleanAirM3 = (pm25Mid * 1000000) / CONSTANTS.INDIA_NAAQS_24H_UG_M3;
    const whoCleanAirM3 = (pm25Mid * 1000000) / CONSTANTS.WHO_2021_24H_UG_M3;
    const bedrooms = cleanAirM3 / CONSTANTS.AVG_BEDROOM_M3;

    return {
      totalUnits,
      pm25Mid,
      pm25Min,
      pm25Max,
      cigEquiv: Math.round(cigMid),
      carHours: Math.round(carHours),
      carHoursExact: carHours,
      cleanAirM3: Math.round(cleanAirM3),
      whoCleanAirM3: Math.round(whoCleanAirM3),
      bedrooms: Math.round(bedrooms),
      activeItems
    };
  }

  /** Format compact summary string of skipped items */
  function formatSkippedSummary(activeItems, maxItems = 6) {
    if (!activeItems.length) return '';
    const parts = activeItems.slice(0, maxItems).map(({ cracker, qty }) => {
      const label = qty === 1 ? cracker.shortLabel : cracker.pluralLabel;
      return `${qty} ${label}`;
    });
    if (activeItems.length > maxItems) {
      parts.push(`+${activeItems.length - maxItems} more`);
    }
    return parts.join(' · ');
  }

  return {
    SITE_URL,
    CONSTANTS,
    CRACKERS,
    PRESETS,
    SOURCES,
    INFO_TOPICS,
    calculateTotals,
    formatSkippedSummary
  };
})();
