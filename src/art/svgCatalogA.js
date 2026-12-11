// Richly detailed SVG artwork definitions (Part A: Gate, Hero Rajbari, Motifs, Thakur Dalan)

export const SVG_CATALOG_A = {
  gateArch: {
    width: 480,
    height: 760,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 760">
      <defs>
        <linearGradient id="sandstone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a86d42"/>
          <stop offset="35%" stop-color="#d79e6c"/>
          <stop offset="65%" stop-color="#e5b687"/>
          <stop offset="100%" stop-color="#8b5530"/>
        </linearGradient>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7e3a8"/>
          <stop offset="50%" stop-color="#e2bf74"/>
          <stop offset="100%" stop-color="#a67929"/>
        </linearGradient>
        <radialGradient id="toranMarigold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffd54f"/>
          <stop offset="70%" stop-color="#ff8f00"/>
          <stop offset="100%" stop-color="#d84315"/>
        </radialGradient>
      </defs>
      <!-- Outer royal night background -->
      <rect width="480" height="760" fill="#2d050c"/>
      <!-- Courtyard steps -->
      <rect x="30" y="680" width="420" height="80" fill="#6d4024"/>
      <rect x="55" y="660" width="370" height="22" fill="#8f5935"/>
      <rect x="75" y="642" width="330" height="20" fill="#b4784d"/>

      <!-- Left Sandstone Pillar -->
      <rect x="26" y="130" width="66" height="530" rx="4" fill="url(#sandstone)"/>
      <rect x="18" y="112" width="82" height="24" rx="4" fill="url(#goldGrad)"/>
      <rect x="18" y="642" width="82" height="30" rx="4" fill="#8b5530"/>
      <line x1="42" y1="150" x2="42" y2="630" stroke="#7d4a27" stroke-width="2" opacity="0.55"/>
      <line x1="59" y1="150" x2="59" y2="630" stroke="#7d4a27" stroke-width="2" opacity="0.55"/>
      <line x1="76" y1="150" x2="76" y2="630" stroke="#7d4a27" stroke-width="2" opacity="0.55"/>
      <!-- Pillar finial dome -->
      <path d="M26 112 Q59 58 92 112 Z" fill="url(#sandstone)"/>
      <circle cx="59" cy="68" r="8" fill="url(#goldGrad)"/>

      <!-- Right Sandstone Pillar -->
      <rect x="388" y="130" width="66" height="530" rx="4" fill="url(#sandstone)"/>
      <rect x="380" y="112" width="82" height="24" rx="4" fill="url(#goldGrad)"/>
      <rect x="380" y="642" width="82" height="30" rx="4" fill="#8b5530"/>
      <line x1="404" y1="150" x2="404" y2="630" stroke="#7d4a27" stroke-width="2" opacity="0.55"/>
      <line x1="421" y1="150" x2="421" y2="630" stroke="#7d4a27" stroke-width="2" opacity="0.55"/>
      <line x1="438" y1="150" x2="438" y2="630" stroke="#7d4a27" stroke-width="2" opacity="0.55"/>
      <path d="M388 112 Q421 58 454 112 Z" fill="url(#sandstone)"/>
      <circle cx="421" cy="68" r="8" fill="url(#goldGrad)"/>

      <!-- Top Rajbari Arch Header -->
      <path d="M18 112 L462 112 L440 48 L40 48 Z" fill="url(#sandstone)"/>
      <path d="M90 132 Q240 60 390 132 L390 175 Q240 112 90 175 Z" fill="#5c0d1a" stroke="url(#goldGrad)" stroke-width="4"/>

      <!-- Welcome Plaque -->
      <rect x="148" y="72" width="184" height="44" rx="22" fill="#430812" stroke="url(#goldGrad)" stroke-width="3"/>
      <text x="240" y="101" text-anchor="middle" fill="#f7e3a8" font-family="Georgia, serif" font-size="22" font-weight="bold" letter-spacing="2">WELCOME</text>

      <!-- Marigold Toran Garland -->
      <g>
        <path d="M88 148 Q164 205 240 156 Q316 205 392 148" fill="none" stroke="#2f6b2c" stroke-width="8" stroke-linecap="round"/>
        ${[
          [98,155],[118,168],[138,176],[160,180],[182,178],[204,172],[226,162],
          [254,162],[276,172],[298,178],[320,180],[342,176],[362,168],[382,155]
        ]
          .map(
            ([cx, cy], idx) =>
              `<circle cx="${cx}" cy="${cy}" r="${idx % 2 === 0 ? 10 : 8}" fill="${idx % 3 === 0 ? '#ffb300' : 'url(#toranMarigold)'}" stroke="#7f2900" stroke-width="1"/>`
          )
          .join('')}
        <!-- Hanging jasmine & marigold tassels -->
        <line x1="164" y1="184" x2="164" y2="216" stroke="#fbf4e4" stroke-width="3" stroke-dasharray="4 3"/>
        <circle cx="164" cy="222" r="7" fill="#ff9800"/>
        <line x1="240" y1="160" x2="240" y2="200" stroke="#fbf4e4" stroke-width="3" stroke-dasharray="4 3"/>
        <circle cx="240" cy="206" r="8" fill="#ffb300"/>
        <line x1="316" y1="184" x2="316" y2="216" stroke="#fbf4e4" stroke-width="3" stroke-dasharray="4 3"/>
        <circle cx="316" cy="222" r="7" fill="#ff9800"/>
      </g>
    </svg>`
  },

  doorLeft: {
    width: 155,
    height: 470,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 155 470">
      <defs>
        <linearGradient id="doorVelvet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7a1223"/>
          <stop offset="60%" stop-color="#520a16"/>
          <stop offset="100%" stop-color="#35050d"/>
        </linearGradient>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fae6ad"/>
          <stop offset="50%" stop-color="#e2bf74"/>
          <stop offset="100%" stop-color="#9e7022"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="155" height="470" fill="url(#doorVelvet)" stroke="url(#brass)" stroke-width="6"/>
      <!-- Carved panels -->
      <rect x="16" y="22" width="122" height="125" rx="8" fill="#460812" stroke="url(#brass)" stroke-width="2.5"/>
      <path d="M30 130 Q77 45 124 130 Z" fill="none" stroke="url(#brass)" stroke-width="2"/>
      <circle cx="77" cy="96" r="16" fill="none" stroke="url(#brass)" stroke-width="2"/>
      <circle cx="77" cy="96" r="6" fill="url(#brass)"/>

      <rect x="16" y="168" width="122" height="145" rx="8" fill="#460812" stroke="url(#brass)" stroke-width="2.5"/>
      <circle cx="77" cy="240" r="34" fill="none" stroke="url(#brass)" stroke-width="2.5"/>
      <circle cx="77" cy="240" r="18" fill="none" stroke="url(#brass)" stroke-width="1.5"/>
      <path d="M77 206 L84 233 L111 240 L84 247 L77 274 L70 247 L43 240 L70 233 Z" fill="url(#brass)" opacity="0.85"/>

      <rect x="16" y="332" width="122" height="116" rx="8" fill="#460812" stroke="url(#brass)" stroke-width="2.5"/>
      <rect x="32" y="348" width="90" height="84" rx="4" fill="none" stroke="url(#brass)" stroke-width="1.5"/>

      <!-- Brass studs & handle ring -->
      <circle cx="136" cy="236" r="11" fill="none" stroke="url(#brass)" stroke-width="3.5"/>
      <circle cx="136" cy="224" r="5" fill="url(#brass)"/>
      ${[30, 80, 130, 190, 290, 350, 420]
        .map((y) => `<circle cx="12" cy="${y}" r="3.5" fill="url(#brass)"/>`)
        .join('')}
    </svg>`
  },

  doorRight: {
    width: 155,
    height: 470,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 155 470">
      <defs>
        <linearGradient id="doorVelvetR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7a1223"/>
          <stop offset="60%" stop-color="#520a16"/>
          <stop offset="100%" stop-color="#35050d"/>
        </linearGradient>
        <linearGradient id="brassR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fae6ad"/>
          <stop offset="50%" stop-color="#e2bf74"/>
          <stop offset="100%" stop-color="#9e7022"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="155" height="470" fill="url(#doorVelvetR)" stroke="url(#brassR)" stroke-width="6"/>
      <rect x="17" y="22" width="122" height="125" rx="8" fill="#460812" stroke="url(#brassR)" stroke-width="2.5"/>
      <path d="M31 130 Q78 45 125 130 Z" fill="none" stroke="url(#brassR)" stroke-width="2"/>
      <circle cx="78" cy="96" r="16" fill="none" stroke="url(#brassR)" stroke-width="2"/>
      <circle cx="78" cy="96" r="6" fill="url(#brassR)"/>

      <rect x="17" y="168" width="122" height="145" rx="8" fill="#460812" stroke="url(#brassR)" stroke-width="2.5"/>
      <circle cx="78" cy="240" r="34" fill="none" stroke="url(#brassR)" stroke-width="2.5"/>
      <circle cx="78" cy="240" r="18" fill="none" stroke="url(#brassR)" stroke-width="1.5"/>
      <path d="M78 206 L85 233 L112 240 L85 247 L78 274 L71 247 L44 240 L71 233 Z" fill="url(#brassR)" opacity="0.85"/>

      <rect x="17" y="332" width="122" height="116" rx="8" fill="#460812" stroke="url(#brassR)" stroke-width="2.5"/>
      <rect x="33" y="348" width="90" height="84" rx="4" fill="none" stroke="url(#brassR)" stroke-width="1.5"/>

      <circle cx="19" cy="236" r="11" fill="none" stroke="url(#brassR)" stroke-width="3.5"/>
      <circle cx="19" cy="224" r="5" fill="url(#brassR)"/>
      ${[30, 80, 130, 190, 290, 350, 420]
        .map((y) => `<circle cx="143" cy="${y}" r="3.5" fill="url(#brassR)"/>`)
        .join('')}
    </svg>`
  },

  rajbariHero: {
    width: 600,
    height: 330,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 330">
      <defs>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#190512"/>
          <stop offset="55%" stop-color="#3b0917"/>
          <stop offset="100%" stop-color="#5c0d1a"/>
        </linearGradient>
        <linearGradient id="palaceWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f3dfc1"/>
          <stop offset="65%" stop-color="#d8b68a"/>
          <stop offset="100%" stop-color="#b48957"/>
        </linearGradient>
        <linearGradient id="domeGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fbe9b2"/>
          <stop offset="55%" stop-color="#e2bf74"/>
          <stop offset="100%" stop-color="#a27423"/>
        </linearGradient>
        <linearGradient id="winGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffe79a"/>
          <stop offset="100%" stop-color="#e89a2c"/>
        </linearGradient>
      </defs>

      <!-- Sky -->
      <rect width="600" height="330" fill="url(#nightSky)"/>
      <!-- Crescent Moon -->
      <path d="M510 38 A18 18 0 1 0 532 62 A14 14 0 1 1 510 38 Z" fill="#fae29c" opacity="0.9"/>

      <!-- Left & Right Palace Wings -->
      <rect x="44" y="138" width="512" height="145" fill="url(#palaceWall)" stroke="#8e6238" stroke-width="2"/>
      <!-- Roof Cornice & Balustrade -->
      <rect x="38" y="130" width="524" height="10" fill="#e9cfab" stroke="#8e6238" stroke-width="1.5"/>
      <rect x="60" y="118" width="480" height="12" fill="#cfa678"/>

      <!-- Side Chhatris / Domes -->
      <path d="M68 118 Q95 76 122 118 Z" fill="url(#domeGold)"/>
      <line x1="95" y1="76" x2="95" y2="62" stroke="#e2bf74" stroke-width="2.5"/>
      <circle cx="95" cy="61" r="3" fill="#ffeaa7"/>

      <path d="M478 118 Q505 76 532 118 Z" fill="url(#domeGold)"/>
      <line x1="505" y1="76" x2="505" y2="62" stroke="#e2bf74" stroke-width="2.5"/>
      <circle cx="505" cy="61" r="3" fill="#ffeaa7"/>

      <!-- Central Clock Pediment & Grand Dome -->
      <path d="M225 118 Q300 32 375 118 Z" fill="url(#domeGold)" stroke="#8c5f23" stroke-width="2"/>
      <line x1="300" y1="54" x2="300" y2="30" stroke="#fae29c" stroke-width="3"/>
      <circle cx="300" cy="28" r="4.5" fill="#fff0b8"/>
      <!-- Clock Pediment Triangle -->
      <polygon points="196,130 300,78 404,130" fill="#ebd1ad" stroke="#8e6238" stroke-width="2"/>
      <circle cx="300" cy="110" r="14" fill="#fff7e2" stroke="#9e6d2b" stroke-width="2.5"/>
      <line x1="300" y1="110" x2="300" y2="101" stroke="#421017" stroke-width="2"/>
      <line x1="300" y1="110" x2="307" y2="113" stroke="#421017" stroke-width="1.6"/>

      <!-- Classical Columns -->
      ${[76, 136, 198, 250, 350, 402, 464, 524]
        .map(
          (x) => `
        <rect x="${x - 8}" y="140" width="16" height="143" fill="#f7ebd6" stroke="#a67c52" stroke-width="1"/>
        <rect x="${x - 11}" y="140" width="22" height="7" fill="#e2bf74"/>
        <rect x="${x - 11}" y="276" width="22" height="7" fill="#b48957"/>
      `
        )
        .join('')}

      <!-- Green-Shuttered Colonial Windows (khorkhori) -->
      ${[96, 156, 424, 484]
        .map(
          (x) => `
        <g>
          <path d="M${x} 182 Q${x + 15} 162 ${x + 30} 182 L${x + 30} 236 L${x} 236 Z" fill="url(#winGlow)" stroke="#7c522c" stroke-width="1.5"/>
          <!-- Open green khorkhori shutters -->
          <rect x="${x - 9}" y="182" width="9" height="54" fill="#1e5631" stroke="#0f341b" stroke-width="1"/>
          <rect x="${x + 30}" y="182" width="9" height="54" fill="#1e5631" stroke="#0f341b" stroke-width="1"/>
          <line x1="${x - 7}" y1="194" x2="${x - 2}" y2="194" stroke="#3c8754" stroke-width="1"/>
          <line x1="${x - 7}" y1="208" x2="${x - 2}" y2="208" stroke="#3c8754" stroke-width="1"/>
          <line x1="${x - 7}" y1="222" x2="${x - 2}" y2="222" stroke="#3c8754" stroke-width="1"/>
          <line x1="${x + 32}" y1="194" x2="${x + 37}" y2="194" stroke="#3c8754" stroke-width="1"/>
          <line x1="${x + 32}" y1="208" x2="${x + 37}" y2="208" stroke="#3c8754" stroke-width="1"/>
          <line x1="${x + 32}" y1="222" x2="${x + 37}" y2="222" stroke="#3c8754" stroke-width="1"/>
        </g>
      `
        )
        .join('')}

      <!-- Central Grand Entrance Arch -->
      <path d="M265 283 L265 198 Q300 156 335 198 L335 283 Z" fill="#430914" stroke="#e2bf74" stroke-width="3"/>
      <path d="M273 283 L273 203 Q300 168 327 203 L327 283 Z" fill="url(#winGlow)" opacity="0.88"/>

      <!-- Courtyard Floor with White Alpona -->
      <polygon points="0,283 600,283 600,330 0,330" fill="#460a14"/>
      <ellipse cx="300" cy="306" rx="145" ry="18" fill="none" stroke="#fbf4e4" stroke-width="1.6" stroke-dasharray="6 4" opacity="0.85"/>
      <ellipse cx="300" cy="306" rx="95" ry="11" fill="none" stroke="#e2bf74" stroke-width="1.4" opacity="0.9"/>
      <circle cx="300" cy="306" r="14" fill="none" stroke="#fbf4e4" stroke-width="1.5"/>

      <!-- Flanking Banana Plants (Kolagach) -->
      <g>
        <rect x="242" y="232" width="7" height="54" fill="#4d7c2c"/>
        <path d="M245 236 Q210 212 200 232 Q226 244 245 240 Z" fill="#2e6b27"/>
        <path d="M245 236 Q220 198 240 192 Q252 214 247 238 Z" fill="#3c8233"/>
        <path d="M246 238 Q266 210 274 228 Q260 242 246 240 Z" fill="#285e22"/>
      </g>
      <g>
        <rect x="351" y="232" width="7" height="54" fill="#4d7c2c"/>
        <path d="M354 236 Q389 212 399 232 Q373 244 354 240 Z" fill="#2e6b27"/>
        <path d="M354 236 Q379 198 359 192 Q347 214 352 238 Z" fill="#3c8233"/>
        <path d="M353 238 Q333 210 325 228 Q339 242 353 240 Z" fill="#285e22"/>
      </g>

      <!-- Twin Mangal Ghat (auspicious pots with mango leaves & coconut) -->
      ${[260, 340]
        .map(
          (gx) => `
        <g>
          <ellipse cx="${gx}" cy="281" rx="9" ry="10" fill="#c7642a" stroke="#f3d999" stroke-width="1"/>
          <path d="M${gx - 7} 272 Q${gx - 12} 264 ${gx - 4} 266" fill="#2e6b27"/>
          <path d="M${gx + 7} 272 Q${gx + 12} 264 ${gx + 4} 266" fill="#2e6b27"/>
          <circle cx="${gx}" cy="268" r="5" fill="#6d4323"/>
          <path d="M${gx - 3} 281 L${gx + 3} 281 M${gx} 278 L${gx} 284" stroke="#f7e3a8" stroke-width="1.2"/>
        </g>
      `
        )
        .join('')}
    </svg>`
  },

  ganeshMedallion: {
    width: 120,
    height: 120,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <radialGradient id="medGold" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stop-color="#fff0b8"/>
          <stop offset="60%" stop-color="#e2bf74"/>
          <stop offset="100%" stop-color="#9e6d21"/>
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="54" fill="#460812" stroke="url(#medGold)" stroke-width="4"/>
      <circle cx="60" cy="60" r="46" fill="none" stroke="url(#medGold)" stroke-width="1.5" stroke-dasharray="4 3"/>
      <!-- Crown -->
      <path d="M47 36 L60 19 L73 36 Z" fill="url(#medGold)"/>
      <circle cx="60" cy="17" r="3" fill="#fff0b8"/>
      <!-- Ears -->
      <path d="M43 40 Q25 42 29 60 Q36 64 44 56 Z" fill="url(#medGold)"/>
      <path d="M77 40 Q95 42 91 60 Q84 64 76 56 Z" fill="url(#medGold)"/>
      <!-- Head & curved trunk -->
      <circle cx="60" cy="48" r="16" fill="url(#medGold)"/>
      <path d="M56 54 Q55 72 68 74 Q74 74 72 67" fill="none" stroke="url(#medGold)" stroke-width="7" stroke-linecap="round"/>
      <!-- Tilak & Body -->
      <line x1="60" y1="38" x2="60" y2="44" stroke="#8e1120" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M38 88 Q60 66 82 88 Q68 97 52 97 Z" fill="url(#medGold)"/>
      <!-- Lotus base -->
      <path d="M34 94 Q60 106 86 94 Q60 100 34 94 Z" fill="#e86f7c"/>
    </svg>`
  },

  shankhaLeft: {
    width: 72,
    height: 44,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 44">
      <defs>
        <linearGradient id="ivoryShankh" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffdf8"/>
          <stop offset="65%" stop-color="#f2e2c4"/>
          <stop offset="100%" stop-color="#c9ab7c"/>
        </linearGradient>
      </defs>
      <path d="M8 24 Q20 7 44 10 Q60 12 66 22 Q58 34 40 35 Q18 36 8 24 Z" fill="url(#ivoryShankh)" stroke="#e2bf74" stroke-width="1.6"/>
      <path d="M24 13 Q29 22 24 33 M35 11 Q41 22 35 34 M47 13 Q52 22 47 32" fill="none" stroke="#c59c5b" stroke-width="1.4"/>
      <circle cx="14" cy="24" r="3" fill="#e2bf74"/>
    </svg>`
  },

  shankhaRight: {
    width: 72,
    height: 44,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 44">
      <defs>
        <linearGradient id="ivoryShankhR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fffdf8"/>
          <stop offset="65%" stop-color="#f2e2c4"/>
          <stop offset="100%" stop-color="#c9ab7c"/>
        </linearGradient>
      </defs>
      <path d="M64 24 Q52 7 28 10 Q12 12 6 22 Q14 34 32 35 Q54 36 64 24 Z" fill="url(#ivoryShankhR)" stroke="#e2bf74" stroke-width="1.6"/>
      <path d="M48 13 Q43 22 48 33 M37 11 Q31 22 37 34 M25 13 Q20 22 25 32" fill="none" stroke="#c59c5b" stroke-width="1.4"/>
      <circle cx="58" cy="24" r="3" fill="#e2bf74"/>
    </svg>`
  },

  laalPaarStrip: {
    width: 360,
    height: 28,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 28">
      <rect width="360" height="28" fill="#fbf2df"/>
      <rect y="0" width="360" height="4" fill="#9e1326"/>
      <rect y="24" width="360" height="4" fill="#9e1326"/>
      <rect y="6" width="360" height="2" fill="#e2bf74"/>
      <rect y="20" width="360" height="2" fill="#e2bf74"/>
      ${Array.from({ length: 18 }, (_, i) => {
        const x = i * 20 + 10;
        return `
          <polygon points="${x},8 ${x + 7},14 ${x},20 ${x - 7},14" fill="#9e1326"/>
          <circle cx="${x}" cy="14" r="2" fill="#e2bf74"/>
        `;
      }).join('')}
    </svg>`
  },

  thakurDalan: {
    width: 560,
    height: 440,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 440">
      <defs>
        <linearGradient id="dalanWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4e0b16"/>
          <stop offset="70%" stop-color="#6c1120"/>
          <stop offset="100%" stop-color="#3a070f"/>
        </linearGradient>
        <radialGradient id="dalanGlow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stop-color="#ffdfa0" stop-opacity="0.34"/>
          <stop offset="65%" stop-color="#8b1729" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#3a070f" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="560" height="440" fill="url(#dalanWall)"/>
      <rect width="560" height="440" fill="url(#dalanGlow)"/>

      <!-- Cusped Multi-Foil Bengali Arch Pillars -->
      <rect x="22" y="40" width="34" height="360" fill="#e7cfa8" stroke="#9e6e35" stroke-width="2"/>
      <rect x="504" y="40" width="34" height="360" fill="#e7cfa8" stroke="#9e6e35" stroke-width="2"/>
      <rect x="14" y="380" width="532" height="60" fill="#32060d"/>
      <!-- Marble courtyard floor -->
      <polygon points="34,380 526,380 560,440 0,440" fill="#f3e4c9" opacity="0.22"/>
      <!-- Central cusped arch -->
      <path d="M56 145 Q86 92 126 112 Q165 70 212 96 Q256 54 280 54 Q304 54 348 96 Q395 70 434 112 Q474 92 504 145 L504 38 L56 38 Z" fill="#dfc193" stroke="#e2bf74" stroke-width="3"/>
      <path d="M56 145 Q86 92 126 112 Q165 70 212 96 Q256 54 280 54 Q304 54 348 96 Q395 70 434 112 Q474 92 504 145" fill="none" stroke="#7d1222" stroke-width="4"/>

      <!-- Brass Deepams (Lamps) -->
      ${[86, 474]
        .map(
          (lx) => `
        <g>
          <rect x="${lx - 3}" y="270" width="6" height="106" fill="#e2bf74"/>
          <ellipse cx="${lx}" cy="378" rx="16" ry="5" fill="#c99a42"/>
          <path d="M${lx - 14} 270 L${lx + 14} 270 L${lx + 8} 280 L${lx - 8} 280 Z" fill="#f7e3a8"/>
          <path d="M${lx} 252 Q${lx + 6} 262 ${lx} 269 Q${lx - 6} 262 ${lx} 252 Z" fill="#ffbe3b"/>
        </g>
      `
        )
        .join('')}
    </svg>`
  },

  filigreeCorner: {
    width: 150,
    height: 150,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
      <defs>
        <linearGradient id="filGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7e3a8"/>
          <stop offset="100%" stop-color="#b4832c"/>
        </linearGradient>
      </defs>
      <!-- Gold Filigree Swirls -->
      <path d="M10 140 Q15 65 88 22" fill="none" stroke="url(#filGold)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M10 140 Q72 135 130 90" fill="none" stroke="url(#filGold)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M22 126 Q35 90 66 84 Q48 112 22 126 Z" fill="none" stroke="url(#filGold)" stroke-width="1.8"/>
      <!-- Rajanigandha (Tuberose) buds & blooms -->
      <path d="M36 122 Q54 78 96 44" fill="none" stroke="#4a8046" stroke-width="2.4"/>
      ${[
        [54, 96, 7],
        [68, 78, 8],
        [82, 60, 7],
        [96, 44, 5]
      ]
        .map(
          ([x, y, r]) => `
        <g>
          <circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf6" stroke="#e2bf74" stroke-width="1"/>
          <circle cx="${x}" cy="${y}" r="${r * 0.35}" fill="#f3d27a"/>
        </g>
      `
        )
        .join('')}
    </svg>`
  },

  toporMukut: {
    width: 240,
    height: 120,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120">
      <!-- Groom's Sholar Topor (Left) -->
      <g transform="translate(22, 10)">
        <path d="M44 8 L58 68 L30 68 Z" fill="#fffdf6" stroke="#e2bf74" stroke-width="2"/>
        <ellipse cx="44" cy="72" rx="34" ry="12" fill="#fbf4e4" stroke="#e2bf74" stroke-width="2"/>
        <path d="M12 72 Q44 58 76 72" fill="none" stroke="#c82337" stroke-width="2"/>
        <circle cx="44" cy="8" r="5" fill="#e2bf74"/>
        <path d="M32 45 L56 45 M36 32 L52 32" stroke="#e2bf74" stroke-width="1.5"/>
      </g>
      <!-- Bride's Mukut (Right) -->
      <g transform="translate(130, 18)">
        <path d="M14 68 Q45 14 76 68" fill="#fffdf6" stroke="#e2bf74" stroke-width="2.5"/>
        <path d="M22 66 Q45 30 68 66 Z" fill="#fbf2df" stroke="#d4a64a" stroke-width="1.5"/>
        <circle cx="45" cy="24" r="5" fill="#e2bf74"/>
        <circle cx="26" cy="40" r="3" fill="#c82337"/>
        <circle cx="64" cy="40" r="3" fill="#c82337"/>
        <path d="M12 68 Q45 78 78 68" fill="none" stroke="#e2bf74" stroke-width="3"/>
      </g>
    </svg>`
  },

  alponaLoader: {
    width: 160,
    height: 160,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
      <circle cx="80" cy="80" r="70" fill="none" stroke="#e2bf74" stroke-width="2" stroke-dasharray="6 5"/>
      <circle cx="80" cy="80" r="52" fill="none" stroke="#fbf4e4" stroke-width="1.5"/>
      ${Array.from({ length: 12 }, (_, i) => {
        const angle = i * 30;
        return `<path d="M80 14 Q90 36 80 48 Q70 36 80 14 Z" fill="#e2bf74" opacity="0.88" transform="rotate(${angle} 80 80)"/>`;
      }).join('')}
      <circle cx="80" cy="80" r="14" fill="#5c0d1a" stroke="#e2bf74" stroke-width="2.5"/>
      <circle cx="80" cy="80" r="5" fill="#fff3c4"/>
    </svg>`
  }
};
