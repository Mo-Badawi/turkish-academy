/**
 * Hand-built SVG scenes for the B1–C2 destinations (viewBox 400×200, same style as Scenes.tsx).
 */
import type { ReactNode } from "react";

function Frame({ id, from, to, children }: { id: string; from: string; to: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill={`url(#${id})`} />
      {children}
    </svg>
  );
}

const Sea = ({ y = 150, c1 = "#3f8fb5", c2 = "#2f7aa0" }: { y?: number; c1?: string; c2?: string }) => (
  <>
    <path d={`M0 ${y}h400v${200 - y}H0z`} fill={c1} />
    <path d={`M0 ${y + 12}c40 5 80-5 120 0s80 5 120 0 80-5 120 0 40 3 40 3v${188 - y}H0z`} fill={c2} />
  </>
);

/* ── B1 · Black Sea ── */

export function Trabzon() {
  return (
    <Frame id="sky-trb" from="#d9e7e4" to="#f1f5ef">
      <path d="M0 120L60 60l50 40 60-70 70 60 60-40 100 70v80H0z" fill="#4f8a5b" />
      <path d="M0 150l80-50 70 40 80-60 90 60 80-30v90H0z" fill="#3c7348" />
      {/* Monastery on the cliff */}
      <path d="M196 70h40v40h-40z" fill="#9b8a75" />
      <path d="M186 110h60v14h-60z" fill="#7d6b57" />
      {[200, 212, 224].map((x) => (
        <rect key={x} x={x} y="80" width="7" height="10" fill="#efe6d2" />
      ))}
      <path d="M196 70l20-12 20 12z" fill="#6b5a48" />
      {/* Fog bands */}
      <path d="M0 96c60-10 120 6 200-2s140-10 200 0v14c-60-8-120 4-200 4S60 104 0 110z" fill="#fff" opacity=".7" />
      <path d="M0 136c80-8 150 8 230 0s120-6 170 2v12c-70-6-110 4-180 4S70 142 0 148z" fill="#fff" opacity=".55" />
      <path d="M0 176h400v24H0z" fill="#2f5e3a" />
    </Frame>
  );
}

export function Rize() {
  return (
    <Frame id="sky-rze" from="#cfe8f2" to="#eef7ea">
      <path d="M0 90l70-30 90 30 80-40 90 30 70-20v140H0z" fill="#6aa86a" />
      {/* Tea terraces */}
      {[100, 116, 132, 148, 164, 180].map((y, i) => (
        <path key={y} d={`M0 ${y}c60-${8 + i} 120 ${6} 200 0s140-${6} 200 ${2}`} stroke="#2f6b3a" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="10 6" />
      ))}
      {/* Wooden house */}
      <rect x="300" y="64" width="44" height="30" fill="#a8764a" />
      <path d="M294 66l28-18 28 18z" fill="#7a4e2d" />
      <rect x="312" y="74" width="9" height="9" fill="#fdf3dc" />
      {/* Tea glass */}
      <path d="M40 40h22l-3 10 3 10-2 12H42l-2-12 3-10z" fill="#c0392b" opacity=".85" />
      <path d="M36 72h30v4H36z" fill="#e8d7b5" />
    </Frame>
  );
}

export function Amasra() {
  return (
    <Frame id="sky-ams" from="#cde4f5" to="#f6efe2">
      <Sea y={128} />
      {/* Peninsula and castle walls */}
      <path d="M40 128c20-40 120-46 170-30 20 8 26 20 30 30z" fill="#8bab6b" />
      <path d="M70 100h110v28H70z" fill="#b9a88e" />
      {[70, 90, 110, 130, 150, 170].map((x) => (
        <rect key={x} x={x} y="94" width="10" height="8" fill="#b9a88e" />
      ))}
      <rect x="120" y="80" width="22" height="22" fill="#a99678" />
      {/* Bridge to the island */}
      <path d="M236 128c10-14 30-14 40 0" stroke="#d6c7ad" strokeWidth="6" fill="none" />
      <path d="M276 128c10-30 80-34 100 0z" fill="#7fa060" />
      {/* Boats */}
      <path d="M60 160h40l-6 8H66z" fill="#e8553f" />
      <path d="M80 160v-16l12 14" fill="#fff" />
      <path d="M300 172h36l-5 7h-26z" fill="#2c6e9e" />
    </Frame>
  );
}

export function Sinop() {
  return (
    <Frame id="sky-snp" from="#bcd9ee" to="#f4ead8">
      <Sea y={120} c1="#3a7fae" c2="#2c6b97" />
      <path d="M0 140c80-24 200-30 300-18 40 6 70 14 100 18v60H0z" fill="#9cb77a" />
      {/* Lighthouse */}
      <path d="M318 56h18l6 70h-30z" fill="#f4f4f2" />
      <path d="M314 80h26v8h-26zM312 104h30v8h-30z" fill="#d9483b" />
      <rect x="316" y="44" width="22" height="12" fill="#f6d25a" />
      <path d="M312 44l15-10 15 10z" fill="#2b2b2b" />
      <path d="M338 50l60-14v28z" fill="#f6d25a" opacity=".35" />
      {/* Bicycle */}
      <g stroke="#2b2b2b" strokeWidth="3" fill="none">
        <circle cx="90" cy="158" r="10" />
        <circle cx="124" cy="158" r="10" />
        <path d="M90 158l14-16h16l4 16M104 142l-4-6M120 142l-2-6" />
      </g>
    </Frame>
  );
}

/* ── B2 · South & Southeast ── */

export function Gaziantep() {
  return (
    <Frame id="sky-gzt" from="#f6dfb6" to="#fbf1e0">
      <path d="M90 140c20-60 200-60 220 0z" fill="#c9a874" />
      {/* Castle */}
      <path d="M140 92h120v48H140z" fill="#a8865a" />
      {[140, 162, 184, 206, 228, 250].map((x) => (
        <rect key={x} x={x} y="84" width="12" height="10" fill="#a8865a" />
      ))}
      <path d="M190 112h20v28h-20z" fill="#5e4428" />
      {/* Pistachio trees */}
      {[30, 70, 330, 370].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="142" width="6" height="16" fill="#6b4a2f" />
          <circle cx={x} cy="136" r="14" fill="#7aa64e" />
          <circle cx={x - 5} cy="132" r="2" fill="#c45d7b" />
          <circle cx={x + 5} cy="138" r="2" fill="#c45d7b" />
        </g>
      ))}
      <path d="M0 158h400v42H0z" fill="#d8b98a" />
      {/* Copper pot */}
      <path d="M180 168c0-10 40-10 40 0v12c0 8-40 8-40 0z" fill="#c8733a" />
    </Frame>
  );
}

export function Hatay() {
  return (
    <Frame id="sky-hty" from="#d8ebe6" to="#f7efdf">
      <path d="M0 110l90-50 80 30 90-40 140 60v90H0z" fill="#8aa88d" />
      {/* Old town roofs */}
      {[20, 70, 120, 170, 220, 270, 320].map((x, i) => (
        <g key={x}>
          <rect x={x} y={120 - (i % 2) * 6} width="44" height="36" fill={i % 2 ? "#efe2c8" : "#e6d4b2"} />
          <path d={`M${x - 3} ${122 - (i % 2) * 6}l25-12 25 12z`} fill="#b35a3c" />
        </g>
      ))}
      {/* Mosaic band */}
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={i} x={i * 20} y="164" width="20" height="20" fill={["#c9573b", "#e5c07b", "#3e7c74", "#f3ead7"][i % 4]} />
      ))}
      <path d="M0 184h400v16H0z" fill="#6c8f5a" />
      {/* Olive branch */}
      <path d="M340 40c20 6 34 20 40 36" stroke="#5c7a3a" strokeWidth="3" fill="none" />
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx={348 + i * 8} cy={46 + i * 8} rx="7" ry="3" fill="#7d9b4b" transform={`rotate(35 ${348 + i * 8} ${46 + i * 8})`} />
      ))}
    </Frame>
  );
}

export function Urfa() {
  return (
    <Frame id="sky-urf" from="#f7d9a6" to="#fbeed6">
      {/* Castle hill with two columns */}
      <path d="M220 110c20-40 120-46 160 0z" fill="#c79d62" />
      <rect x="282" y="46" width="10" height="44" fill="#d9b680" />
      <rect x="306" y="46" width="10" height="44" fill="#d9b680" />
      {/* Arcade */}
      <path d="M20 80h200v50H20z" fill="#e4c48e" />
      {[30, 70, 110, 150, 190].map((x) => (
        <path key={x} d={`M${x} 130v-26a14 14 0 0 1 28 0v26z`} fill="#9b6c3c" />
      ))}
      {/* Balıklıgöl pool with fish */}
      <path d="M0 140h400v60H0z" fill="#4f9e9c" />
      {[60, 120, 200, 280, 340].map((x, i) => (
        <path key={x} d={`M${x} ${160 + (i % 2) * 14}c6-6 14-6 18 0-4 6-12 6-18 0zm18 0l6-4v8z`} fill="#e9a15a" />
      ))}
    </Frame>
  );
}

export function Mersin() {
  return (
    <Frame id="sky-mrs" from="#bfe1f3" to="#fbf2df">
      <Sea y={124} c1="#2f9bbf" c2="#2585aa" />
      {/* Maiden's castle in the sea */}
      <path d="M250 140h70v20h-70z" fill="#cdb894" />
      <rect x="262" y="118" width="46" height="24" fill="#d8c4a0" />
      {[262, 276, 290, 304].map((x) => (
        <rect key={x} x={x} y="112" width="8" height="7" fill="#d8c4a0" />
      ))}
      {/* Citrus trees on the shore */}
      <path d="M0 150c60-12 140-10 200 6v44H0z" fill="#e8d3a2" />
      {[40, 100, 160].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="138" width="6" height="16" fill="#6b4a2f" />
          <circle cx={x} cy="128" r="16" fill="#4f8a3c" />
          {[-8, 0, 7].map((d, i) => (
            <circle key={d} cx={x + d} cy={124 + i * 4} r="3" fill="#f39c2b" />
          ))}
        </g>
      ))}
    </Frame>
  );
}

/* ── C1 · Heartland & frontiers ── */

export function Konya() {
  return (
    <Frame id="sky-kny" from="#e7e2f3" to="#f6efe0">
      <path d="M0 150h400v50H0z" fill="#d9c7a0" />
      <path d="M100 150V96h140v54z" fill="#efe6d4" />
      <path d="M120 96c0-24 100-24 100 0z" fill="#d8ccb3" />
      {/* Green conical dome */}
      <path d="M262 150V92h28v58z" fill="#3fa38f" />
      <path d="M258 92l18-46 18 46z" fill="#2f8f7c" />
      <path d="M262 110h28M262 124h28" stroke="#2a7c6b" strokeWidth="2" />
      {/* Whirling dervish */}
      <g transform="translate(60 112)">
        <path d="M0 0l-22 38h44z" fill="#fbfaf6" stroke="#cfc6b2" />
        <rect x="-4" y="-22" width="8" height="18" rx="4" fill="#8a5a3a" />
        <circle cx="0" cy="-6" r="6" fill="#f0d2b0" />
        <path d="M-6 6l-14-10M6 6l14-14" stroke="#fbfaf6" strokeWidth="4" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

export function Mardin() {
  return (
    <Frame id="sky-mrd" from="#f5d7a8" to="#fbeed9">
      <path d="M0 160h400v40H0z" fill="#d8bf8e" />
      <path d="M40 160L200 40l160 120z" fill="#cfa96d" />
      {/* Terraced stone houses */}
      {[
        [170, 60], [140, 82], [200, 80], [110, 104], [160, 104], [220, 104], [80, 126], [130, 126], [190, 126], [250, 126],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="36" height="20" fill="#e8c88f" />
          <path d={`M${x + 8} ${y + 20}v-9a5 5 0 0 1 10 0v9z`} fill="#8e6a3c" />
          <rect x={x + 23} y={y + 5} width="6" height="7" fill="#8e6a3c" />
        </g>
      ))}
      <rect x="284" y="70" width="10" height="56" fill="#e2bf84" />
      <path d="M280 70l9-12 9 12z" fill="#b88b4f" />
    </Frame>
  );
}

export function Edirne() {
  return (
    <Frame id="sky-edr" from="#dfe6f5" to="#f7f1e4">
      <path d="M0 160h400v40H0z" fill="#a9c08a" />
      {/* Selimiye: dome + four minarets */}
      <path d="M120 160v-50h160v50z" fill="#e9e2d2" />
      <path d="M140 110c0-50 120-50 120 0z" fill="#9aa7b8" />
      <path d="M196 62h8v-10h-8z" fill="#c9a43a" />
      {[104, 124, 276, 296].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="40" width="8" height="120" fill="#efe9db" />
          <path d={`M${x - 4} 40l4-22 4 22z`} fill="#8e9bb0" />
          <rect x={x - 6} y="80" width="12" height="3" fill="#cfc6b2" />
        </g>
      ))}
      <path d="M0 170c80-8 160 6 240 0s120-6 160 0v30H0z" fill="#8fb06c" />
    </Frame>
  );
}

export function Canakkale() {
  return (
    <Frame id="sky-cnk" from="#cfe3f3" to="#f5eedf">
      <Sea y={118} c1="#3577a6" c2="#2b6592" />
      <path d="M0 118c60-20 120-24 170-10v12H0z" fill="#9cb27a" />
      <path d="M260 118c40-18 100-20 140-8v8z" fill="#8aa46c" />
      {/* Wooden horse */}
      <g transform="translate(40 66)">
        <rect x="0" y="16" width="60" height="22" fill="#a8743f" />
        <rect x="46" y="-10" width="16" height="30" fill="#a8743f" />
        <rect x="54" y="-16" width="20" height="12" fill="#a8743f" />
        {[4, 18, 38, 52].map((x) => (
          <rect key={x} x={x} y="38" width="6" height="14" fill="#8a5d30" />
        ))}
        <path d="M0 54h64" stroke="#6b4a2f" strokeWidth="3" />
      </g>
      {/* Ferry */}
      <path d="M220 150h90l-8 12h-74z" fill="#f3f1ea" />
      <rect x="240" y="138" width="44" height="12" fill="#e5e1d6" />
      <rect x="262" y="128" width="8" height="10" fill="#c0392b" />
    </Frame>
  );
}

/* ── C2 · All of Türkiye ── */

export function Topkapi() {
  return (
    <Frame id="sky-tpk" from="#dbe4f6" to="#f6efe2">
      <path d="M0 160h400v40H0z" fill="#9fbf87" />
      {/* Gate of Salutation */}
      <path d="M130 160V96h140v64z" fill="#efe8d8" />
      <path d="M186 160v-36a14 14 0 0 1 28 0v36z" fill="#5a4a3a" />
      {[120, 262].map((x) => (
        <g key={x}>
          <rect x={x} y="70" width="18" height="90" fill="#e8e0cc" />
          <path d={`M${x - 2} 70l11-32 11 32z`} fill="#5d6b7d" />
        </g>
      ))}
      {[140, 160, 220, 240].map((x) => (
        <rect key={x} x={x} y="108" width="10" height="14" fill="#7d8ea6" />
      ))}
      {/* Cypresses */}
      {[40, 70, 330, 360].map((x) => (
        <path key={x} d={`M${x} 160c-10-30-8-70 0-90 8 20 10 60 0 90z`} fill="#2f5e3c" />
      ))}
    </Frame>
  );
}

export function Aksehir() {
  return (
    <Frame id="sky-aks" from="#f1e5c9" to="#faf4e6">
      <path d="M0 120c80-20 160-16 240-4s120 8 160 4v80H0z" fill="#c8b57c" />
      <path d="M0 150h400v50H0z" fill="#b89f62" />
      {/* A man riding a donkey backwards */}
      <g transform="translate(170 104)">
        <rect x="0" y="14" width="50" height="18" rx="8" fill="#8f8a84" />
        <rect x="40" y="0" width="12" height="22" rx="4" fill="#8f8a84" />
        <path d="M44 0l-2-10M50 0l2-10" stroke="#8f8a84" strokeWidth="4" strokeLinecap="round" />
        {[4, 14, 32, 42].map((x) => (
          <rect key={x} x={x} y="30" width="5" height="16" fill="#77716b" />
        ))}
        <path d="M14 14c0-16 18-16 18 0z" fill="#3f6e9e" />
        <circle cx="23" cy="-4" r="7" fill="#f0d2b0" />
        <path d="M14 -8c0-12 18-12 18 0z" fill="#fbfaf6" />
        <path d="M16 0l14 0" stroke="#8a6a4a" strokeWidth="5" />
      </g>
      {/* Lake */}
      <path d="M260 130c40-10 120-10 140-2v14c-40 6-100 6-140-2z" fill="#7fb4cf" />
    </Frame>
  );
}

export function Kars() {
  return (
    <Frame id="sky-krs" from="#dfe7ef" to="#f7f8fa">
      <path d="M0 110l80-40 90 30 100-50 130 60v90H0z" fill="#e9edf2" />
      <path d="M0 150h400v50H0z" fill="#f5f7fa" />
      {/* Ani ruins: an arch and a cathedral */}
      <path d="M60 150v-46h60v46h-14v-26a16 16 0 0 0-32 0v26z" fill="#b27a55" />
      <path d="M250 150V92h70v58z" fill="#a8704b" />
      <path d="M268 92c0-22 34-22 34 0z" fill="#93603e" />
      <path d="M278 150v-24a7 7 0 0 1 14 0v24z" fill="#5c3b26" />
      {/* Snowflakes */}
      {[[30, 30], [150, 50], [210, 24], [340, 40], [380, 80], [110, 90]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#fff" stroke="#c9d5e2" />
      ))}
    </Frame>
  );
}

export function Galata() {
  return (
    <Frame id="sky-glt" from="#f3d3b8" to="#f7e9dc">
      <Sea y={140} c1="#4f86a8" c2="#3f7495" />
      {/* Hill with houses */}
      <path d="M0 140c60-50 220-60 300-20 40 20 60 20 100 20z" fill="#c9a98a" />
      {[30, 70, 230, 270, 310].map((x, i) => (
        <rect key={x} x={x} y={118 - (i % 2) * 8} width="30" height="22" fill={["#e7c7a4", "#d9b28f", "#efd6b8"][i % 3]} />
      ))}
      {/* Galata Tower */}
      <rect x="150" y="56" width="40" height="84" fill="#d8cbb6" />
      <rect x="146" y="68" width="48" height="6" fill="#bfae94" />
      <path d="M146 56l24-36 24 36z" fill="#5d6b7d" />
      {[158, 176].map((x) => (
        <rect key={x} x={x} y="84" width="8" height="14" fill="#7d6b57" />
      ))}
      {/* Seagulls & ferry */}
      <path d="M60 50q8-8 16 0q8-8 16 0M300 36q6-6 12 0q6-6 12 0" stroke="#5d6b7d" strokeWidth="2" fill="none" />
      <path d="M260 166h70l-6 10h-58z" fill="#f4f1ea" />
      <rect x="276" y="156" width="36" height="10" fill="#e6e1d5" />
    </Frame>
  );
}
