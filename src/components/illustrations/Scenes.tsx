/**
 * Hand-built SVG scenes for each destination on the learning map.
 * They use currentColor-free fixed palettes with a dark-mode overlay so they read well in both themes.
 */
import clsx from "clsx";
import type { Unit } from "@/content/types";
import { Aksehir, Amasra, Canakkale, Edirne, Galata, Gaziantep, Hatay, Kars, Konya, Mardin, Mersin, Rize, Sinop, Topkapi, Trabzon, Urfa } from "./ScenesB";

function Sky({ id, from, to }: { id: string; from: string; to: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={from} />
        <stop offset="1" stopColor={to} />
      </linearGradient>
    </defs>
  );
}

function Istanbul() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <Sky id="sky-ist" from="#ffd9a8" to="#f7a582" />
      <rect width="400" height="200" fill="url(#sky-ist)" />
      <circle cx="320" cy="62" r="26" fill="#fff3d6" opacity=".9" />
      {/* Mosque silhouette */}
      <g fill="#7a3b4f">
        <rect x="98" y="58" width="6" height="92" />
        <path d="M95 60l6-22 6 22z" />
        <rect x="246" y="58" width="6" height="92" />
        <path d="M243 60l6-22 6 22z" />
        <rect x="70" y="80" width="5" height="70" />
        <path d="M68 82l4.5-18 4.5 18z" />
        <rect x="276" y="80" width="5" height="70" />
        <path d="M274 82l4.5-18 4.5 18z" />
        <path d="M120 150v-30a55 55 0 01110 0v30z" />
        <path d="M110 150v-18a22 22 0 0144 0v18zM196 150v-18a22 22 0 0144 0v18z" />
        <rect x="172" y="58" width="6" height="12" />
        <circle cx="175" cy="56" r="3" />
      </g>
      {/* Galata-style tower */}
      <g fill="#8d4a5d">
        <rect x="335" y="98" width="20" height="60" />
        <path d="M331 100l14-24 14 24z" />
      </g>
      <path d="M0 150h400v50H0z" fill="#3f7f99" />
      <path d="M0 158c40 6 80-6 120 0s80 6 120 0 80-6 120 0 40 4 40 4v40H0z" fill="#2f6b85" />
      <path d="M150 168l30-12 30 12z" fill="#fff" opacity=".85" />
      <path d="M160 170h40l-5 6h-30z" fill="#e65c4f" />
    </svg>
  );
}

function Cappadocia() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <Sky id="sky-cap" from="#c9e4f7" to="#fde1c4" />
      <rect width="400" height="200" fill="url(#sky-cap)" />
      {[
        [70, 50, "#e65c4f"],
        [180, 30, "#f2b33d"],
        [300, 58, "#0c8a9a"],
        [250, 22, "#8a5cd6"],
      ].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="0" rx="16" ry="19" fill={c as string} />
          <path d="M-16 0h32" stroke="#fff" strokeOpacity=".5" />
          <path d="M-6 18l3 9h6l3-9" fill="none" stroke="#6b4a2a" strokeWidth="1.2" />
          <rect x="-4" y="27" width="8" height="6" rx="1" fill="#8b5a2b" />
        </g>
      ))}
      <g fill="#d9a37a">
        <path d="M20 200v-70c0-18 26-18 26 0v70z" />
        <path d="M70 200v-95c0-20 30-20 30 0v95z" />
        <path d="M130 200v-60c0-16 22-16 22 0v60z" />
        <path d="M290 200v-85c0-18 28-18 28 0v85z" />
        <path d="M340 200v-62c0-15 22-15 22 0v62z" />
      </g>
      <g fill="#a76f4e">
        <ellipse cx="33" cy="128" rx="17" ry="9" />
        <ellipse cx="85" cy="103" rx="20" ry="10" />
        <ellipse cx="304" cy="113" rx="19" ry="9" />
      </g>
      <path d="M0 170c60-20 120 10 200-5s130 5 200-5v40H0z" fill="#c58b63" />
      <path d="M0 185c80-10 160 8 240-2s120 4 160 0v17H0z" fill="#ad7552" />
    </svg>
  );
}

function Ankara() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <Sky id="sky-ank" from="#d7ecff" to="#f4f0ff" />
      <rect width="400" height="200" fill="url(#sky-ank)" />
      <path d="M0 140c50-30 100-25 160-10s120-20 240 0v70H0z" fill="#b7c7a6" />
      {/* Tower */}
      <g fill="#5a6b8c">
        <rect x="282" y="40" width="10" height="120" />
        <ellipse cx="287" cy="42" rx="16" ry="9" />
        <rect x="285" y="16" width="4" height="20" />
      </g>
      {/* Colonnaded monument */}
      <g fill="#e8e2d3" stroke="#b9ae95" strokeWidth="1">
        <rect x="70" y="118" width="150" height="10" />
        <rect x="64" y="150" width="162" height="10" />
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={76 + i * 14.5} y="128" width="7" height="22" />
        ))}
        <path d="M62 118h166l-10-10H72z" />
      </g>
      <g fill="#8fa3c4">
        <rect x="10" y="120" width="30" height="45" />
        <rect x="44" y="132" width="20" height="33" />
        <rect x="235" y="118" width="26" height="47" />
        <rect x="320" y="110" width="34" height="55" />
        <rect x="360" y="128" width="30" height="37" />
      </g>
      <path d="M0 165h400v35H0z" fill="#8da67a" />
    </svg>
  );
}

function Izmir() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <Sky id="sky-izm" from="#ffc7a1" to="#ffe8c2" />
      <rect width="400" height="200" fill="url(#sky-izm)" />
      <circle cx="90" cy="118" r="34" fill="#ffb067" />
      <path d="M0 120h400v80H0z" fill="#3b8db0" />
      <path d="M0 130c30 4 60-4 90 0s60 4 90 0 60-4 90 0 60 4 90 0 40-4 40-4" stroke="#ffd7a6" strokeWidth="2" fill="none" opacity=".7" />
      {/* Clock tower */}
      <g>
        <rect x="236" y="70" width="28" height="90" fill="#f1e1c6" stroke="#b79b72" />
        <circle cx="250" cy="92" r="8" fill="#fff" stroke="#7a5a3a" />
        <path d="M250 92v-5M250 92h4" stroke="#7a5a3a" strokeWidth="1.5" />
        <rect x="232" y="64" width="36" height="8" fill="#d9bb8f" />
        <path d="M240 64v-10a10 10 0 0120 0v10z" fill="#c97b4f" />
        <rect x="222" y="158" width="56" height="8" fill="#d9bb8f" />
      </g>
      {/* Palms */}
      <g stroke="#5b3f2a" strokeWidth="4" fill="none">
        <path d="M320 168c4-30 2-50-6-70" />
      </g>
      <g fill="#3f8a4f">
        <path d="M314 98c-18-8-34-2-40 6 14-6 26-4 40-6zM314 98c16-12 32-10 40-2-14-2-26 0-40 2zM314 98c-6-14-2-26 8-32-4 12-4 22-8 32z" />
      </g>
      {/* Sailboat */}
      <path d="M120 160l26-44v44z" fill="#fff" />
      <path d="M150 160l18-28v28z" fill="#fff" opacity=".85" />
      <path d="M112 162h64l-8 10h-48z" fill="#e65c4f" />
      <path d="M0 176h400v24H0z" fill="#e8d4b0" />
    </svg>
  );
}

function Bursa() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <Sky id="sky-bur" from="#cfe6f5" to="#eef6e8" />
      <rect width="400" height="200" fill="url(#sky-bur)" />
      {/* Uludağ with snow */}
      <path d="M0 120l70-52 40 22 70-62 80 60 50-30 90 62v80H0z" fill="#8fa9b8" />
      <path d="M150 58l30-30 30 22-14-4-10 10-12-8-12 14z M262 92l28-18 26 18-12-2-8 6-10-6z" fill="#fff" />
      <path d="M0 140c60-20 120-10 180-18s140-14 220 4v74H0z" fill="#6aa86a" />
      {/* Green Mosque (Yeşil Cami) */}
      <g>
        <rect x="132" y="112" width="120" height="48" fill="#e9e2cf" />
        <path d="M150 112a24 24 0 0148 0z" fill="#2f8f6e" />
        <path d="M200 112a22 22 0 0144 0z" fill="#2f8f6e" />
        <rect x="258" y="70" width="8" height="90" fill="#e9e2cf" />
        <path d="M255 72l7-22 7 22z" fill="#2f8f6e" />
        <path d="M180 160v-22a12 12 0 0124 0v22z" fill="#2f6b5a" />
        {[146, 222, 236].map((x) => (
          <rect key={x} x={x} y="126" width="8" height="14" rx="4" fill="#2f6b5a" />
        ))}
      </g>
      {/* Cypress & chestnut trees */}
      {[40, 66, 330, 356].map((x, i) => (
        <path key={x} d={`M${x} 166c-8-20-6-44 0-64 6 20 8 44 0 64z`} fill={i % 2 ? "#2d6b47" : "#3b7d52"} />
      ))}
      <path d="M0 166h400v34H0z" fill="#4f8f55" />
    </svg>
  );
}

function Safranbolu() {
  const house = (x: number, y: number, w: number, roof: string) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height="34" fill="#fbf4e4" />
      <rect x={x - 4} y={y - 4} width={w + 8} height="18" fill="#fbf4e4" />
      <path d={`M${x - 8} ${y - 4}l${w / 2 + 8} -16 ${w / 2 + 8} 16z`} fill={roof} />
      <path d={`M${x} ${y + 14}h${w}M${x + w / 2} ${y - 4}v38`} stroke="#6b4a2f" strokeWidth="2" />
      {[0.2, 0.6].map((f) => (
        <rect key={f} x={x - 2 + w * f} y={y + 1} width={w * 0.18} height="9" fill="#6b4a2f" />
      ))}
      <rect x={x + w * 0.4} y={y + 20} width={w * 0.2} height="14" fill="#6b4a2f" />
    </g>
  );
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <Sky id="sky-saf" from="#fbe3c0" to="#f8f1e2" />
      <rect width="400" height="200" fill="url(#sky-saf)" />
      <path d="M0 110c80-40 160-50 240-30s120 10 160-6v126H0z" fill="#b9c98f" />
      <path d="M0 150c100-30 200-24 400-10v60H0z" fill="#93ad6a" />
      {house(40, 96, 46, "#b8513c")}
      {house(118, 84, 52, "#a8452f")}
      {house(206, 92, 44, "#c25d42")}
      {house(282, 102, 50, "#b8513c")}
      {house(88, 136, 48, "#c25d42")}
      {house(250, 140, 52, "#a8452f")}
      {/* minaret of Köprülü Mehmet Paşa mosque */}
      <rect x="352" y="70" width="6" height="80" fill="#efe6d2" />
      <path d="M349 72l6-20 6 20z" fill="#7d6a58" />
      <path d="M0 184h400v16H0z" fill="#7f6a52" />
    </svg>
  );
}

function Antalya() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <Sky id="sky-ant" from="#9fd8f2" to="#e6f7fb" />
      <rect width="400" height="200" fill="url(#sky-ant)" />
      <circle cx="80" cy="44" r="18" fill="#fff6c9" />
      {/* Taurus mountains */}
      <path d="M140 118l60-60 40 30 50-50 110 80z" fill="#7d93a8" />
      <path d="M190 68l10-10 12 10-8-2zM282 40l8-12 14 14-10-2z" fill="#fff" />
      <path d="M0 118h400v82H0z" fill="#1fb3c2" />
      <path d="M0 132c50 6 100-6 150 0s100 6 150 0 100-6 100-6v74H0z" fill="#109aac" />
      {/* Cliffs with old town */}
      <path d="M0 116l30-26h70l20 26v84H0z" fill="#d8b98a" />
      {[14, 34, 54, 74].map((x, i) => (
        <rect key={x} x={x} y={74 + (i % 2) * 6} width="16" height="18" fill={i % 2 ? "#f3e2c2" : "#fbf1dc"} />
      ))}
      <rect x="92" y="62" width="12" height="32" fill="#c9a26f" />
      {/* Sailboat */}
      <path d="M262 150v-36l24 32z" fill="#fff" />
      <path d="M248 152h44l-8 8h-28z" fill="#e65c4f" />
      {/* Palm */}
      <path d="M372 200c2-30 0-50-6-70" stroke="#7a5a35" strokeWidth="5" fill="none" />
      <path d="M366 130c-20-6-30 2-34 10 12-8 22-6 34-10zM366 130c18-10 30-4 34 4-12-6-22-4-34-4zM366 130c-6-16-2-26 6-30-4 10-6 18-6 30z" fill="#2f8f4e" />
      <path d="M0 184c80-6 160 4 240-2s120-4 160 0v18H0z" fill="#f2e1b6" />
    </svg>
  );
}

function Eskisehir() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <Sky id="sky-esk" from="#e6dcf7" to="#fbeede" />
      <rect width="400" height="200" fill="url(#sky-esk)" />
      {/* Colourful Odunpazarı houses */}
      {[
        [10, "#f2b33d"],
        [62, "#e57f62"],
        [114, "#7fb7d9"],
        [166, "#9fcf8b"],
        [218, "#f0a7b8"],
        [270, "#f2d36b"],
        [322, "#8fc3c0"],
      ].map(([x, c]) => (
        <g key={x as number}>
          <rect x={x as number} y="70" width="48" height="62" fill={c as string} />
          <path d={`M${(x as number) - 4} 72l28-16 28 16z`} fill="#8a4b3a" />
          <rect x={(x as number) + 8} y="82" width="10" height="12" fill="#fff" opacity=".85" />
          <rect x={(x as number) + 30} y="82" width="10" height="12" fill="#fff" opacity=".85" />
          <rect x={(x as number) + 18} y="108" width="12" height="24" fill="#6b4a2f" />
        </g>
      ))}
      <path d="M0 132h400v8H0z" fill="#b7a58f" />
      {/* Tram */}
      <g>
        <rect x="236" y="112" width="96" height="22" rx="6" fill="#e64b4b" />
        {[244, 262, 280, 298, 316].map((x) => (
          <rect key={x} x={x} y="116" width="12" height="8" rx="2" fill="#dff1fb" />
        ))}
        <path d="M284 112l-10-12h24" stroke="#555" strokeWidth="2" fill="none" />
      </g>
      {/* Porsuk river with a gondola */}
      <path d="M0 140h400v60H0z" fill="#4a9cc0" />
      <path d="M0 152c40 4 80-4 120 0s80 4 120 0 80-4 120 0 40 2 40 2v46H0z" fill="#3b88ab" />
      <path d="M90 166h70l-10 8h-50z" fill="#2b2b2b" />
      <path d="M96 166c0-8 4-14 4-14M156 166c0-8-4-14-4-14" stroke="#2b2b2b" strokeWidth="3" fill="none" />
      <path d="M128 166v-22" stroke="#2b2b2b" strokeWidth="2" />
      {/* Bridge */}
      <path d="M250 150c20-24 80-24 100 0" stroke="#d8cbb6" strokeWidth="8" fill="none" />
    </svg>
  );
}

const SCENES: Record<Unit["scene"], () => React.JSX.Element> = {
  istanbul: Istanbul, cappadocia: Cappadocia, ankara: Ankara, izmir: Izmir, bursa: Bursa, village: Safranbolu, coast: Antalya, eskisehir: Eskisehir,
  trabzon: Trabzon, rize: Rize, amasra: Amasra, sinop: Sinop,
  gaziantep: Gaziantep, hatay: Hatay, urfa: Urfa, mersin: Mersin,
  konya: Konya, mardin: Mardin, edirne: Edirne, canakkale: Canakkale,
  topkapi: Topkapi, aksehir: Aksehir, kars: Kars, galata: Galata,
};

export function Scene({ scene, className, locked }: { scene: Unit["scene"]; className?: string; locked?: boolean }) {
  const S = SCENES[scene];
  return (
    <div className={clsx("relative overflow-hidden", className)}>
      <S />
      <div className={clsx("pointer-events-none absolute inset-0 transition", locked ? "bg-bg/60 backdrop-grayscale" : "bg-transparent dark:bg-black/20")} />
    </div>
  );
}

const SCENARIO_BG: Record<string, string> = {
  cafe: "from-[#f6d6b8] to-[#e9b48c]",
  restaurant: "from-[#f8d7c3] to-[#e99b7d]",
  market: "from-[#d7efc6] to-[#a9d78b]",
  street: "from-[#d2e6f7] to-[#a7c7e8]",
  metro: "from-[#dcd7f7] to-[#b3a9ea]",
  hotel: "from-[#f3e6c6] to-[#dcc28a]",
  pharmacy: "from-[#d3f0ea] to-[#93d3c5]",
  otogar: "from-[#fbe3a8] to-[#e7b75a]",
  shop: "from-[#f7d3e2] to-[#e39ab9]",
  home: "from-[#e2ecd2] to-[#b9cf95]",
  clinic: "from-[#dbeefa] to-[#9fcbe9]",
  office: "from-[#e3e6ee] to-[#b7bfd2]",
  bank: "from-[#e6efe0] to-[#b5cda1]",
  police: "from-[#dfe6f5] to-[#a9b9de]",
  interview: "from-[#efe3f6] to-[#c9a9de]",
  news: "from-[#f3e3d3] to-[#d9b08a]",
  meeting: "from-[#e1eef1] to-[#a3c9d1]",
  conference: "from-[#ece4d6] to-[#cdb48c]",
  court: "from-[#efe8dc] to-[#c8b48f]",
  radio: "from-[#f6e1d1] to-[#e4a88a]",
  teahouse: "from-[#f2dcc2] to-[#d9a476]",
};

export function ScenarioScene({ scene, emoji, className }: { scene: string; emoji: string; className?: string }) {
  return (
    <div className={clsx("relative grid place-items-center overflow-hidden bg-gradient-to-br", SCENARIO_BG[scene] ?? "from-brand-soft to-surface-2", className)}>
      <div className="pattern-iznik absolute inset-0 opacity-60" />
      <span className="relative text-6xl drop-shadow-sm">{emoji}</span>
      <div className="absolute inset-0 dark:bg-black/25" />
    </div>
  );
}
