// Richly detailed SVG artwork definitions (Part B: Festivity Scenes, Story Fallbacks, Jalsaghar, Map, Closing)

export const SVG_CATALOG_B = {
  scrollGaneshHeader: {
    width: 320,
    height: 92,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 92">
      <path d="M18 46 Q80 14 134 46" fill="none" stroke="#35682d" stroke-width="3"/>
      <path d="M186 46 Q240 14 302 46" fill="none" stroke="#35682d" stroke-width="3"/>
      ${[38, 66, 94, 226, 254, 282]
        .map(
          (x, i) =>
            `<circle cx="${x}" cy="${i % 2 === 0 ? 31 : 27}" r="7" fill="${i % 2 === 0 ? '#ff9800' : '#ffd54f'}" stroke="#a13d00" stroke-width="1"/>`
        )
        .join('')}
      <!-- Central Ganesh motif -->
      <circle cx="160" cy="46" r="28" fill="#6b101e" stroke="#e2bf74" stroke-width="2.5"/>
      <path d="M153 33 L160 22 L167 33 Z" fill="#f7e3a8"/>
      <circle cx="160" cy="43" r="9" fill="#f7e3a8"/>
      <path d="M158 47 Q157 57 165 58" fill="none" stroke="#f7e3a8" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M148 63 Q160 52 172 63 Z" fill="#e2bf74"/>
    </svg>`
  },

  sceneMehendi: {
    width: 400,
    height: 190,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 190">
      <defs>
        <linearGradient id="mehBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#133b27"/>
          <stop offset="100%" stop-color="#2a6041"/>
        </linearGradient>
      </defs>
      <rect width="400" height="190" fill="url(#mehBg)"/>
      <!-- Garden Rajbari Arch -->
      <path d="M40 190 L40 66 Q200 12 360 66 L360 190 Z" fill="#1e4b34" stroke="#e2bf74" stroke-width="3"/>
      <!-- Marigold drapes -->
      <path d="M42 74 Q120 116 200 72 Q280 116 358 74" fill="none" stroke="#ff9800" stroke-width="9" stroke-dasharray="2 10" stroke-linecap="round"/>
      <path d="M42 74 Q120 116 200 72 Q280 116 358 74" fill="none" stroke="#ffd54f" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round"/>
      <!-- Velvet Cushions (Takia) -->
      <rect x="92" y="136" width="216" height="36" rx="14" fill="#701122" stroke="#e2bf74" stroke-width="2"/>
      <ellipse cx="110" cy="144" rx="22" ry="12" fill="#9c1b30" stroke="#e2bf74" stroke-width="1.5"/>
      <ellipse cx="290" cy="144" rx="22" ry="12" fill="#9c1b30" stroke="#e2bf74" stroke-width="1.5"/>
      <!-- Henna paisley motif -->
      <path d="M200 94 Q218 112 200 128 Q182 112 200 94 Z" fill="none" stroke="#e2bf74" stroke-width="2"/>
      <circle cx="200" cy="112" r="4" fill="#e2bf74"/>
    </svg>`
  },

  sceneSangeet: {
    width: 400,
    height: 190,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 190">
      <defs>
        <linearGradient id="sangBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c071b"/>
          <stop offset="100%" stop-color="#5c0d1a"/>
        </linearGradient>
      </defs>
      <rect width="400" height="190" fill="url(#sangBg)"/>
      <!-- Stage spotlights -->
      <polygon points="90,0 165,190 45,190" fill="#ffd97d" opacity="0.14"/>
      <polygon points="310,0 355,190 235,190" fill="#ffd97d" opacity="0.14"/>
      <!-- Jalsaghar Arches -->
      <path d="M28 190 L28 50 Q114 20 200 56 Q286 20 372 50 L372 190" fill="none" stroke="#e2bf74" stroke-width="3"/>
      <!-- Sitar & Tabla silhouettes -->
      <ellipse cx="145" cy="148" rx="22" ry="18" fill="#b87635" stroke="#f7e3a8" stroke-width="1.5"/>
      <line x1="145" y1="130" x2="178" y2="72" stroke="#f7e3a8" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="235" cy="154" rx="18" ry="14" fill="#c98942" stroke="#f7e3a8" stroke-width="1.5"/>
      <ellipse cx="272" cy="158" rx="15" ry="12" fill="#8b4d22" stroke="#f7e3a8" stroke-width="1.5"/>
    </svg>`
  },

  sceneHalud: {
    width: 400,
    height: 190,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 190">
      <defs>
        <linearGradient id="halBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f6c445"/>
          <stop offset="65%" stop-color="#e89a25"/>
          <stop offset="100%" stop-color="#b44f12"/>
        </linearGradient>
      </defs>
      <rect width="400" height="190" fill="url(#halBg)"/>
      <!-- Morning Sun -->
      <circle cx="200" cy="68" r="38" fill="#fff3b0" opacity="0.72"/>
      <!-- Courtyard Pillars -->
      <rect x="24" y="24" width="24" height="166" fill="#f7e3bd" stroke="#9e6224" stroke-width="1.5"/>
      <rect x="352" y="24" width="24" height="166" fill="#f7e3bd" stroke="#9e6224" stroke-width="1.5"/>
      <!-- Yellow & White Dhoti/Saree Canopy -->
      <path d="M48 28 Q124 72 200 32 Q276 72 352 28 L352 0 L48 0 Z" fill="#fff7d6" opacity="0.88"/>
      <!-- Brass Haldi Bowl & Kolshi -->
      <ellipse cx="200" cy="152" rx="44" ry="15" fill="#e2bf74" stroke="#7c4711" stroke-width="2"/>
      <ellipse cx="200" cy="147" rx="32" ry="8" fill="#f59e0b"/>
      <circle cx="122" cy="146" r="18" fill="#c7642a" stroke="#f7e3a8" stroke-width="1.5"/>
      <circle cx="278" cy="146" r="18" fill="#c7642a" stroke="#f7e3a8" stroke-width="1.5"/>
    </svg>`
  },

  sceneBiye: {
    width: 400,
    height: 190,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 190">
      <defs>
        <linearGradient id="biyeBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22040b"/>
          <stop offset="100%" stop-color="#5c0d1a"/>
        </linearGradient>
      </defs>
      <rect width="400" height="190" fill="url(#biyeBg)"/>
      <!-- Chadnatola Mandap Canopy -->
      <polygon points="60,40 340,40 370,64 30,64" fill="#9c1428" stroke="#e2bf74" stroke-width="2.5"/>
      <rect x="64" y="64" width="12" height="126" fill="#2e6b27"/>
      <rect x="324" y="64" width="12" height="126" fill="#2e6b27"/>
      <!-- Hanging Jasmine Strings -->
      ${[96, 136, 176, 224, 264, 304]
        .map(
          (x) =>
            `<line x1="${x}" y1="64" x2="${x}" y2="108" stroke="#fffdf4" stroke-width="2.2" stroke-dasharray="3 3"/><circle cx="${x}" cy="112" r="4" fill="#ff9800"/>`
        )
        .join('')}
      <!-- Sacred Fire (Homagni) -->
      <rect x="166" y="156" width="68" height="20" fill="#a84321" stroke="#e2bf74" stroke-width="1.5"/>
      <path d="M200 112 Q220 136 206 156 L194 156 Q180 136 200 112 Z" fill="#ff9800"/>
      <path d="M200 126 Q210 140 203 156 L197 156 Q190 140 200 126 Z" fill="#ffe066"/>
    </svg>`
  },

  sceneBoubhat: {
    width: 400,
    height: 190,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 190">
      <defs>
        <linearGradient id="bouBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3c0b1b"/>
          <stop offset="100%" stop-color="#6b1a30"/>
        </linearGradient>
      </defs>
      <rect width="400" height="190" fill="url(#bouBg)"/>
      <!-- Grand Banquet Arches -->
      <path d="M20 190 L20 70 Q110 26 200 70 Q290 26 380 70 L380 190" fill="none" stroke="#e2bf74" stroke-width="3"/>
      <!-- Chandelier -->
      <line x1="200" y1="0" x2="200" y2="28" stroke="#e2bf74" stroke-width="2"/>
      <path d="M162 46 Q200 28 238 46 Q200 68 162 46 Z" fill="#fae29c" opacity="0.88"/>
      <!-- Rose Garlands & Table -->
      <rect x="78" y="148" width="244" height="32" rx="6" fill="#fbf2df" stroke="#e2bf74" stroke-width="2"/>
      <circle cx="150" cy="144" r="10" fill="#d95b72"/>
      <circle cx="200" cy="142" r="12" fill="#e2bf74"/>
      <circle cx="250" cy="144" r="10" fill="#d95b72"/>
    </svg>`
  },

  storyScene1: {
    width: 360,
    height: 440,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 440">
      <defs>
        <linearGradient id="st1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c0918"/>
          <stop offset="100%" stop-color="#6d1327"/>
        </linearGradient>
      </defs>
      <rect width="360" height="440" fill="url(#st1)"/>
      <circle cx="180" cy="165" r="95" fill="#f7d58b" opacity="0.22"/>
      <path d="M50 380 Q180 280 310 380 L310 440 L50 440 Z" fill="#3a0710"/>
      <!-- Two silhouettes under crescent moon -->
      <path d="M250 72 A22 22 0 1 0 274 96 A16 16 0 1 1 250 72 Z" fill="#fae29c"/>
      <circle cx="146" cy="215" r="22" fill="#f3c9a4"/>
      <path d="M120 355 Q146 244 172 355 Z" fill="#fbf0d9"/>
      <circle cx="212" cy="224" r="20" fill="#f5cfb0"/>
      <path d="M186 355 Q212 252 240 355 Z" fill="#b3172c"/>
      <text x="180" y="405" text-anchor="middle" fill="#e2bf74" font-family="Georgia, serif" font-size="16">Surajit &amp; Susmita</text>
    </svg>`
  },

  storyScene2: {
    width: 360,
    height: 440,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 440">
      <defs>
        <linearGradient id="st2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3c0b1a"/>
          <stop offset="100%" stop-color="#7a1b2f"/>
        </linearGradient>
      </defs>
      <rect width="360" height="440" fill="url(#st2)"/>
      <circle cx="180" cy="195" r="105" fill="#ffd99a" opacity="0.18"/>
      <!-- Twin Clay Tea Cups (Bhaar) & Rose -->
      <path d="M118 250 L152 250 L146 292 L124 292 Z" fill="#b45a33" stroke="#e2bf74" stroke-width="2"/>
      <path d="M208 250 L242 250 L236 292 L214 292 Z" fill="#b45a33" stroke="#e2bf74" stroke-width="2"/>
      <path d="M180 185 Q196 156 180 142 Q164 156 180 185 Z" fill="#d93852"/>
      <line x1="180" y1="185" x2="180" y2="235" stroke="#4f8b45" stroke-width="3"/>
      <text x="180" y="388" text-anchor="middle" fill="#f7e3a8" font-family="Georgia, serif" font-size="16">Tea &amp; Conversations</text>
    </svg>`
  },

  storyScene3: {
    width: 360,
    height: 440,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 440">
      <rect width="360" height="440" fill="#460916"/>
      <circle cx="180" cy="200" r="110" fill="none" stroke="#e2bf74" stroke-width="2" stroke-dasharray="6 4"/>
      <circle cx="180" cy="200" r="82" fill="#5e1020" stroke="#f7e3a8" stroke-width="2"/>
      <!-- Interlocking Gold Rings & Lotus -->
      <circle cx="162" cy="195" r="32" fill="none" stroke="#f7e3a8" stroke-width="6"/>
      <circle cx="198" cy="195" r="32" fill="none" stroke="#e2bf74" stroke-width="6"/>
      <path d="M180 130 Q196 154 180 172 Q164 154 180 130 Z" fill="#f38ba0"/>
      <text x="180" y="388" text-anchor="middle" fill="#f7e3a8" font-family="Georgia, serif" font-size="16">Blessings &amp; Bond</text>
    </svg>`
  },

  storyScene4: {
    width: 360,
    height: 440,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 440">
      <rect width="360" height="440" fill="#320610"/>
      <!-- Illuminated Rajbari Courtyard -->
      <path d="M40 280 Q180 140 320 280" fill="none" stroke="#e2bf74" stroke-width="3"/>
      <circle cx="180" cy="180" r="46" fill="#ffcf70" opacity="0.25"/>
      <path d="M150 260 Q180 210 210 260" fill="none" stroke="#ff9800" stroke-width="4"/>
      <circle cx="152" cy="210" r="20" fill="#f7e3a8" opacity="0.88"/>
      <circle cx="208" cy="215" r="18" fill="#e2bf74" opacity="0.88"/>
      <text x="180" y="388" text-anchor="middle" fill="#f7e3a8" font-family="Georgia, serif" font-size="16">Forever Together</text>
    </svg>`
  },

  jalsagharBackdrop: {
    width: 520,
    height: 460,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 460">
      <defs>
        <linearGradient id="jalWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2b0610"/>
          <stop offset="60%" stop-color="#5c0d1a"/>
          <stop offset="100%" stop-color="#360610"/>
        </linearGradient>
      </defs>
      <rect width="520" height="460" fill="url(#jalWall)"/>
      <!-- Stained glass & gold arches -->
      <path d="M26 420 L26 90 Q140 24 260 90 Q380 24 494 90 L494 420" fill="none" stroke="#e2bf74" stroke-width="3"/>
      <rect x="18" y="80" width="24" height="345" fill="#d4b180" stroke="#8b5e2d" stroke-width="1.5"/>
      <rect x="478" y="80" width="24" height="345" fill="#d4b180" stroke="#8b5e2d" stroke-width="1.5"/>
      <!-- Marble dance floor -->
      <polygon points="18,380 502,380 520,460 0,460" fill="#f5e7cb" opacity="0.16"/>
      <!-- Wall sconces -->
      <circle cx="80" cy="180" r="14" fill="#ffd980" opacity="0.45"/>
      <circle cx="440" cy="180" r="14" fill="#ffd980" opacity="0.45"/>
    </svg>`
  },

  parchmentMap: {
    width: 520,
    height: 360,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 360">
      <defs>
        <radialGradient id="parchBg" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stop-color="#fbf0d5"/>
          <stop offset="70%" stop-color="#ecd5a6"/>
          <stop offset="100%" stop-color="#cfa96f"/>
        </radialGradient>
      </defs>
      <rect x="6" y="6" width="508" height="348" rx="18" fill="url(#parchBg)" stroke="#9e6d2c" stroke-width="4"/>
      <rect x="16" y="16" width="488" height="328" rx="12" fill="none" stroke="#7c4f1d" stroke-width="1.5" stroke-dasharray="6 4"/>

      <!-- Decorative River / Canal (Banka Nadi / Damodar style) -->
      <path d="M16 285 Q140 245 260 285 Q385 322 504 265" fill="none" stroke="#8eb3b8" stroke-width="18" opacity="0.65"/>
      <path d="M16 285 Q140 245 260 285 Q385 322 504 265" fill="none" stroke="#5c8a91" stroke-width="2" stroke-dasharray="8 6"/>

      <!-- Burdwan Roads -->
      <path d="M35 82 L475 82" stroke="#b98a52" stroke-width="8" opacity="0.55"/>
      <path d="M130 30 L130 330" stroke="#b98a52" stroke-width="7" opacity="0.55"/>
      <path d="M360 30 L360 330" stroke="#b98a52" stroke-width="6" opacity="0.45"/>

      <!-- Map Labels in English -->
      <text x="64" y="68" fill="#5e3413" font-family="sans-serif" font-size="13" font-weight="700">Burdwan Station</text>
      <circle cx="96" cy="82" r="6" fill="#6b101e"/>
      <text x="172" y="176" fill="#6a3e1a" font-family="sans-serif" font-size="12" font-weight="600">G.T. Road</text>
      <text x="385" y="218" fill="#5e3413" font-family="sans-serif" font-size="13" font-weight="700">Alamganj</text>

      <!-- Compass Rose -->
      <g transform="translate(454, 64)">
        <circle cx="0" cy="0" r="24" fill="none" stroke="#7c4f1d" stroke-width="1.4"/>
        <polygon points="0,-22 5,-4 0,-8 -5,-4" fill="#8c1625"/>
        <polygon points="0,22 5,4 0,8 -5,4" fill="#7c4f1d"/>
        <polygon points="-22,0 -4,-5 -8,0 -4,5" fill="#7c4f1d"/>
        <polygon points="22,0 4,-5 8,0 4,5" fill="#7c4f1d"/>
        <text x="0" y="-27" text-anchor="middle" fill="#6b101e" font-size="10" font-weight="bold">N</text>
      </g>
    </svg>`
  },

  closingRajbari: {
    width: 560,
    height: 260,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 260">
      <defs>
        <linearGradient id="closeSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#19040d"/>
          <stop offset="100%" stop-color="#5c0d1a"/>
        </linearGradient>
      </defs>
      <rect width="560" height="260" fill="url(#closeSky)"/>
      <!-- Palace Silhouette with Golden Lit Windows -->
      <rect x="65" y="128" width="430" height="106" fill="#2c060e" stroke="#e2bf74" stroke-width="2"/>
      <path d="M210 128 Q280 56 350 128 Z" fill="#460a15" stroke="#e2bf74" stroke-width="2"/>
      <path d="M84 128 Q114 88 144 128 Z" fill="#460a15" stroke="#e2bf74" stroke-width="2"/>
      <path d="M416 128 Q446 88 476 128 Z" fill="#460a15" stroke="#e2bf74" stroke-width="2"/>
      <line x1="280" y1="74" x2="280" y2="50" stroke="#e2bf74" stroke-width="2.5"/>
      <circle cx="280" cy="48" r="4" fill="#ffe799"/>
      ${[96, 136, 176, 360, 400, 440]
        .map(
          (wx) =>
            `<path d="M${wx} 158 Q${wx + 12} 142 ${wx + 24} 158 L${wx + 24} 196 L${wx} 196 Z" fill="#ffcf6e" opacity="0.88"/>`
        )
        .join('')}
      <path d="M254 234 L254 166 Q280 136 306 166 L306 234 Z" fill="#ffd885"/>
      <rect x="0" y="234" width="560" height="26" fill="#3a0710"/>
    </svg>`
  },

  jhumar: {
    width: 84,
    height: 150,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 150">
      <line x1="42" y1="0" x2="42" y2="28" stroke="#e2bf74" stroke-width="2.5"/>
      <path d="M20 42 Q42 20 64 42 L56 54 L28 54 Z" fill="#e2bf74"/>
      <path d="M12 68 Q42 46 72 68 L60 88 L24 88 Z" fill="#fff3cf" opacity="0.88" stroke="#e2bf74" stroke-width="2"/>
      <line x1="26" y1="88" x2="26" y2="118" stroke="#f7e3a8" stroke-width="1.5"/>
      <line x1="42" y1="88" x2="42" y2="132" stroke="#f7e3a8" stroke-width="1.5"/>
      <line x1="58" y1="88" x2="58" y2="118" stroke="#f7e3a8" stroke-width="1.5"/>
      <circle cx="26" cy="122" r="4" fill="#ffe69c"/>
      <circle cx="42" cy="138" r="5" fill="#fff4c4"/>
      <circle cx="58" cy="122" r="4" fill="#ffe69c"/>
    </svg>`
  }
};
