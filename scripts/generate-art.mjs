// Original vector artwork for The First Line portfolio.
// Every illustration in public/assets/art is generated from this file.
// Run: npm run art
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, "../public/assets/art");
mkdirSync(OUT, { recursive: true });

const C = {
  navy: "#070716",
  ink: "#0d0a24",
  deep: "#160d3d",
  violet: "#5b2bff",
  violet2: "#8b5cff",
  magenta: "#ff2e93",
  pink: "#ff6fbe",
  blush: "#ffb3dd",
  orange: "#ff8a4c",
  coral: "#ff5e5b",
  yellow: "#ffd166",
  cyan: "#3fd9ff",
  teal: "#12b5b0",
  cream: "#fff4e8",
  brown: "#8a4f32",
  brownDark: "#5b301c",
  brownLight: "#b8734c",
};

function write(name, svg) {
  const clean = svg.replace(/\n\s*/g, "\n").trim();
  writeFileSync(resolve(OUT, name), clean + "\n", "utf8");
}

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function grad(id, stops, type = "linear", extra = "") {
  const tag = type === "radial" ? "radialGradient" : "linearGradient";
  return `<${tag} id="${id}" ${extra}>${stops
    .map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`)
    .join("")}</${tag}>`;
}

function dots(id, color = "#fff", size = 10, r = 1.5, opacity = 0.35) {
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse"><circle cx="${size * 0.25}" cy="${size * 0.25}" r="${r}" fill="${color}" opacity="${opacity}"/></pattern>`;
}

function stripes(id, color = "#fff", size = 10, width = 3, opacity = 0.18, angle = 45) {
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})"><rect width="${width}" height="${size}" fill="${color}" opacity="${opacity}"/></pattern>`;
}

/** Stylised support specialist bust — original character, flat vector screenprint style. */
function operator({
  x = 0,
  y = 0,
  s = 1,
  uid = "op",
  bodyA = "#22195a",
  bodyB = "#0e0a28",
  rim = C.pink,
  rimB = C.cyan,
  skinA = "#a9683f",
  skinB = "#6a3a22",
  hair = "#140f21",
  rotate = 0,
  headset = true,
}) {
  return `<defs>
    ${grad(`${uid}-skin`, [[0, skinA], [1, skinB]], "linear", 'x1="0" y1="0" x2="0.7" y2="1"')}
    ${grad(`${uid}-body`, [[0, bodyA], [1, bodyB]], "linear", 'x1="0" y1="0" x2="0.4" y2="1"')}
  </defs>
  <g transform="translate(${x} ${y}) rotate(${rotate}) scale(${s})">
    <!-- torso -->
    <path d="M-114 196 C-110 142 -76 118 -36 105 L36 105 C76 118 110 142 114 196 L120 280 L-120 280 Z" fill="url(#${uid}-body)"/>
    <path d="M-108 192 C-104 150 -74 124 -38 110" fill="none" stroke="${rim}" stroke-width="5.5" stroke-linecap="round" opacity=".9"/>
    <path d="M108 192 C104 152 80 128 44 111" fill="none" stroke="${rimB}" stroke-width="4.5" stroke-linecap="round" opacity=".72"/>
    <!-- shoulder seam -->
    <path d="M-94 196 C-64 166 -42 154 -30 150" fill="none" stroke="#fff" stroke-width="2" opacity=".12"/>
    <path d="M94 196 C64 166 42 154 30 150" fill="none" stroke="#fff" stroke-width="2" opacity=".12"/>
    <!-- shirt collar and lanyard -->
    <path d="M-38 106 L0 154 L38 106" fill="none" stroke="${C.cream}" stroke-width="8" stroke-linejoin="round" opacity=".85"/>
    <path d="M-26 112 L0 146 L26 112" fill="none" stroke="${bodyB}" stroke-width="4" stroke-linejoin="round" opacity=".6"/>
    <rect x="-7" y="150" width="14" height="66" rx="4" fill="${rim}"/>
    <rect x="-21" y="202" width="42" height="50" rx="8" fill="${C.cream}"/>
    <path d="M-8 219 L9 228 L-8 237 Z" fill="${bodyB}"/>
    <rect x="-12" y="243" width="24" height="3" rx="1.5" fill="${bodyB}" opacity=".5"/>
    <!-- neck -->
    <path d="M-21 68 L21 68 L25 108 L0 124 L-25 108 Z" fill="url(#${uid}-skin)"/>
    <path d="M-21 68 L21 68 L23 86 C8 98 -8 98 -23 86 Z" fill="#2b150c" opacity=".4"/>
    <!-- head -->
    <ellipse cx="-44" cy="20" rx="9" ry="13" fill="${skinB}"/>
    <ellipse cx="44" cy="20" rx="9" ry="13" fill="${skinB}"/>
    <ellipse cx="0" cy="18" rx="43" ry="51" fill="url(#${uid}-skin)"/>
    <!-- cheek shading and highlight -->
    <path d="M-43 22 C-37 45 -23 61 -2 67 C-25 67 -40 50 -43 22 Z" fill="#3c1d10" opacity=".38"/>
    <path d="M16 0 C30 8 34 26 30 40" fill="none" stroke="${C.cream}" stroke-width="5" opacity=".16" stroke-linecap="round"/>
    <!-- hair -->
    <path d="M-44 10 C-49 -26 -27 -52 1 -52 C28 -52 49 -30 44 10 C37 -6 26 -16 12 -19 C-10 -24 -31 -11 -44 10 Z" fill="${hair}"/>
    <path d="M-24 -36 C-10 -44 10 -44 24 -34" fill="none" stroke="${rimB}" stroke-width="3" opacity=".35" stroke-linecap="round"/>
    <!-- beard -->
    <path d="M-40 30 C-35 59 -19 70 0 70 C19 70 35 59 40 30 C33 47 25 52 14 54 C8 55 4 51 0 51 C-4 51 -8 55 -14 54 C-25 52 -33 47 -40 30 Z" fill="${hair}"/>
    <path d="M-30 46 C-20 58 20 58 30 46" fill="none" stroke="${rim}" stroke-width="2" opacity=".3" stroke-linecap="round"/>
    <!-- glasses -->
    <rect x="-32" y="6" width="28" height="21" rx="7" fill="#0b0817"/>
    <rect x="4" y="6" width="28" height="21" rx="7" fill="#0b0817"/>
    <path d="M-4 15 L4 15" stroke="#0b0817" stroke-width="5"/>
    <path d="M-37 11 L-45 8" stroke="#0b0817" stroke-width="4" stroke-linecap="round"/>
    <path d="M37 11 L45 8" stroke="#0b0817" stroke-width="4" stroke-linecap="round"/>
    <path d="M-28 11 L-18 11" stroke="${rim}" stroke-width="3" stroke-linecap="round" opacity=".85"/>
    <path d="M8 11 L18 11" stroke="${rimB}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <!-- nose and smile -->
    <path d="M0 28 L-4 41 L4 43" fill="none" stroke="#3c1d10" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
    <path d="M-11 52 Q0 60 13 51" fill="none" stroke="#24100c" stroke-width="3.5" stroke-linecap="round"/>
    <!-- headset -->
    ${headset ? `<path d="M-48 14 C-47 -52 47 -52 48 14" fill="none" stroke="#17112c" stroke-width="12" stroke-linecap="round"/>
    <path d="M-48 10 C-47 -50 47 -50 48 10" fill="none" stroke="${rim}" stroke-width="3.2" stroke-linecap="round" opacity=".9"/>
    <rect x="-60" y="3" width="21" height="40" rx="10" fill="#17112c"/>
    <rect x="-56" y="9" width="5" height="28" rx="2.5" fill="${rim}" opacity=".9"/>
    <rect x="39" y="3" width="21" height="40" rx="10" fill="#17112c"/>
    <rect x="51" y="9" width="5" height="28" rx="2.5" fill="${rimB}" opacity=".9"/>
    <path d="M50 37 C54 65 32 80 13 78" fill="none" stroke="#17112c" stroke-width="7.5" stroke-linecap="round"/>
    <circle cx="9" cy="78" r="9" fill="#17112c"/>
    <circle cx="8" cy="77" r="4" fill="${rim}"/>` : ""}
  </g>`;
}

function skyline({ x = 0, base = 240, width = 400, minH = 40, maxH = 130, color = "#1a1040", win = C.yellow, seed = 5, opacity = 1, winOpacity = 0.8, gap = 2 }) {
  let out = "";
  let xx = x;
  const r = rng(seed);
  while (xx < x + width) {
    const bw = 20 + r() * 20;
    const bh = minH + r() * (maxH - minH);
    const top = base - bh;
    out += `<rect x="${xx.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${(bh + 4).toFixed(1)}" fill="${color}"/>`;
    if (r() > 0.55) {
      out += `<rect x="${(xx + bw * 0.42).toFixed(1)}" y="${(top - 12).toFixed(1)}" width="${(bw * 0.16).toFixed(1)}" height="14" fill="${color}"/>`;
    }
    if (r() > 0.72) {
      out += `<rect x="${(xx + bw * 0.2).toFixed(1)}" y="${(top - 6).toFixed(1)}" width="${(bw * 0.6).toFixed(1)}" height="7" fill="${color}"/>`;
    }
    const cols = Math.max(1, Math.floor(bw / 9));
    const rows = Math.max(1, Math.floor(bh / 14));
    for (let c = 0; c < cols; c++) {
      for (let rr = 0; rr < rows; rr++) {
        if (r() > 0.52) {
          out += `<rect x="${(xx + 4 + c * ((bw - 8) / cols)).toFixed(1)}" y="${(top + 6 + rr * 12).toFixed(1)}" width="3.2" height="5" fill="${r() > 0.82 ? C.pink : win}" opacity="${(0.35 + r() * 0.55 * winOpacity).toFixed(2)}"/>`;
        }
      }
    }
    xx += bw + gap + r() * 5;
  }
  return `<g opacity="${opacity}">${out}</g>`;
}

function palm(x, baseY, s = 1, color = "#130a2d", lean = 0, accent = null) {
  const fronds = [-165, -122, -80, -38, 4, 46, 90, 134, 178];
  return `<g transform="translate(${x} ${baseY}) rotate(${lean}) scale(${s})">
    <path d="M0 0 C-7 -46 -1 -98 16 -142" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"/>
    <path d="M-2 0 C-9 -46 -3 -98 14 -142" fill="none" stroke="${accent || C.blush}" stroke-width="2.5" stroke-linecap="round" opacity=".35"/>
    <g transform="translate(16 -142)">
      ${fronds
        .map(
          (a, i) =>
            `<path transform="rotate(${a})" d="M0 0 C28 -36 76 -44 116 -22 C80 -23 53 -11 29 7 C18 1 8 0 0 0 Z" fill="${color}" ${i === 0 || i === 8 ? `opacity=".85"` : ""}/>`
        )
        .join("")}
    </g>
  </g>`;
}

function sun(cx, cy, r, uid, c1 = "#ffe27a", c2 = "#ff5fa2", stripe = "#3b1565", count = 5) {
  const rects = [];
  for (let i = 0; i < count; i++) {
    const y = cy + r * 0.02 + i * (r * 0.19);
    const h = r * (0.035 + i * 0.022);
    rects.push(`<rect x="${cx - r - 4}" y="${y.toFixed(1)}" width="${2 * r + 8}" height="${h.toFixed(1)}" fill="#000"/>`);
  }
  return `<defs>
    ${grad(uid, [[0, c1], [0.55, "#ffb15e"], [1, c2]])}
    <mask id="${uid}-m"><rect x="${cx - r - 6}" y="${cy - r - 6}" width="${2 * r + 12}" height="${2 * r + 12}" fill="#fff"/>${rects.join("")}</mask>
  </defs>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${uid})" mask="url(#${uid}-m)"/>`;
}

function stars({ count = 34, w = 400, h = 220, seed = 7, color = C.cream, maxY = 220 }) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = r() * w;
    const y = r() * Math.min(h, maxY);
    const rr = 0.7 + r() * 1.8;
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" fill="${color}" opacity="${(0.3 + r() * 0.65).toFixed(2)}"/>`;
  }
  return out;
}

function sparkles(items, color = C.cream) {
  return items
    .map(
      ([x, y, s = 1, c = color, o = 1]) =>
        `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -12 C1.5 -4 4 -1.5 12 0 C4 1.5 1.5 4 0 12 C-1.5 4 -4 1.5 -12 0 C-4 -1.5 -1.5 -4 0 -12 Z" fill="${c}" opacity="${o}"/>`
    )
    .join("");
}

function birds(items, color = "#140b2e") {
  return items
    .map(
      ([x, y, s = 1]) =>
        `<path transform="translate(${x} ${y}) scale(${s})" d="M-14 0 Q-6 -9 0 -1 Q6 -9 14 0" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`
    )
    .join("");
}

function check(x, y, s = 1, color = C.navy, sw = 8) {
  return `<path transform="translate(${x} ${y}) scale(${s})" d="M-18 0 L-5 14 L20 -14" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function ticket(x, y, w, h, rot, fill, ink, uid, accent = C.orange) {
  const notch = 11;
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="${fill}"/>
    <circle cx="${-w / 2}" cy="0" r="${notch}" fill="${ink}"/>
    <circle cx="${w / 2}" cy="0" r="${notch}" fill="${ink}"/>
    <line x1="${-w / 2 + 76}" y1="${-h / 2 + 10}" x2="${-w / 2 + 76}" y2="${h / 2 - 10}" stroke="${ink}" stroke-width="3" stroke-dasharray="5 7" opacity=".45"/>
    <circle cx="${-w / 2 + 38}" cy="0" r="24" fill="${accent}"/>
    ${check(-w / 2 + 38, 0, 0.85, ink, 7)}
    <rect x="${-w / 2 + 96}" y="-24" width="${w - 130}" height="12" rx="6" fill="${ink}" opacity=".9"/>
    <rect x="${-w / 2 + 96}" y="-2" width="${w - 170}" height="7" rx="3.5" fill="${ink}" opacity=".35"/>
    <rect x="${-w / 2 + 96}" y="16" width="${w - 190}" height="7" rx="3.5" fill="${ink}" opacity=".35"/>
    <rect x="${-w / 2 + 96}" y="36" width="${Math.max(20, w - 260)}" height="7" rx="3.5" fill="${ink}" opacity=".25"/>
  </g>`;
}

function headsetIcon(x, y, s, color = C.cream, accent = C.pink, sw = 9) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-62 8 C-62 -74 62 -74 62 8" stroke="${color}" stroke-width="${sw}"/>
    <rect x="-76" y="-2" width="28" height="52" rx="13" fill="${accent}" stroke="${color}" stroke-width="${sw - 3}"/>
    <rect x="48" y="-2" width="28" height="52" rx="13" fill="${accent}" stroke="${color}" stroke-width="${sw - 3}"/>
    <path d="M62 46 C62 78 38 92 12 90" stroke="${color}" stroke-width="${sw}"/>
    <circle cx="6" cy="90" r="10" fill="${color}" stroke="none"/>
  </g>`;
}

const tileOpen = (extra = "", x = 0, y = 0, w = 400, h = 300, uid = "t") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${extra}</svg>`;

/* ------------------------------------------------------------------ */
/* HERO MOSAIC — twelve original poster tiles (400 x 300 each)         */
/* ------------------------------------------------------------------ */

function tile01() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#ff2e93"], [0.5, "#b12de0"], [1, "#3b1790"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("halo", [[0, C.yellow], [0.6, C.orange], [1, "#ff4f8b"]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cream, 9, 1.5, 0.25)}
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  <circle cx="200" cy="132" r="132" fill="url(#halo)"/>
  <circle cx="200" cy="132" r="148" fill="none" stroke="${C.cream}" stroke-width="2" stroke-dasharray="3 9" opacity=".55"/>
  <rect width="400" height="300" fill="url(#dots)" opacity=".5"/>
  ${skyline({ base: 300, width: 400, minH: 34, maxH: 92, color: "#2a0e5e", win: C.yellow, seed: 11, winOpacity: 0.6 })}
  ${operator({ x: 200, y: 86, s: 0.92, uid: "op1", bodyA: "#2c2b82", bodyB: "#101033", rim: C.yellow, rimB: C.cyan })}
  <path d="M0 300 L0 260 C110 230 200 244 400 282 L400 300 Z" fill="#160a3c" opacity=".8"/>
  ${sparkles([[44, 54, 0.9, C.cream, 0.9], [356, 84, 0.7, C.yellow, 0.9], [330, 40, 0.45, C.cream, 0.7], [66, 190, 0.5, C.cream, 0.6]])}
  `);
}

function tile02() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#ffb347"], [0.45, "#ff5e7a"], [1, "#7a2ce0"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${dots("dots", C.cream, 10, 1.6, 0.3)}
    <g id="burst"></g>
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  ${Array.from({ length: 24 }, (_, i) => `<path d="M200 150 L${200 + Math.cos((i / 24) * Math.PI * 2) * 320} ${150 + Math.sin((i / 24) * Math.PI * 2) * 320} L${200 + Math.cos(((i + 0.45) / 24) * Math.PI * 2) * 320} ${150 + Math.sin(((i + 0.45) / 24) * Math.PI * 2) * 320} Z" fill="${C.cream}" opacity=".14"/>`).join("")}
  <rect width="400" height="300" fill="url(#dots)" opacity=".35"/>
  ${ticket(196, 146, 292, 118, 9, "#31135f", C.pink, "t1", "#5c2bd6")}
  ${ticket(192, 158, 292, 126, -7, C.cream, "#190d3f", "t2", C.orange)}
  <circle cx="332" cy="68" r="54" fill="${C.yellow}"/>
  <circle cx="332" cy="68" r="42" fill="none" stroke="${C.navy}" stroke-width="3" stroke-dasharray="4 8"/>
  ${check(332, 68, 1.25, C.navy, 9)}
  ${sparkles([[64, 54, 0.8, C.cream, 0.9], [54, 232, 0.55, C.yellow, 0.9], [366, 248, 0.7, C.cream, 0.8]])}
  `);
}

function tile03() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#0e8fb8"], [0.5, "#4736d8"], [1, "#7a1fb5"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${dots("dots", C.cyan, 9, 1.5, 0.28)}
    ${grad("glow", [[0, C.cyan, 0.55], [1, C.cyan, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  <circle cx="155" cy="150" r="190" fill="url(#glow)"/>
  <rect width="400" height="300" fill="url(#dots)" opacity=".55"/>
  ${[58, 92, 128, 166].map((r, i) => `<circle cx="155" cy="150" r="${r}" fill="none" stroke="${i % 2 ? C.pink : C.cream}" stroke-width="${i === 0 ? 5 : 2.5}" opacity="${(0.75 - i * 0.14).toFixed(2)}" ${i > 1 ? 'stroke-dasharray="10 10"' : ""}/>`).join("")}
  <g transform="translate(160 150) rotate(-22)">
    <path d="M-70 -22 C-78 -62 -42 -74 -20 -42 L25 24 L70 -42 C92 -74 128 -62 120 -22 L92 24 C82 44 58 44 38 26 L25 12 L12 26 C-8 44 -32 44 -42 24 Z" fill="${C.navy}" transform="translate(-25 0)"/>
    <path d="M-95 -22 C-103 -62 -67 -74 -45 -42 L0 24 L45 -42 C67 -74 103 -62 95 -22 L67 24 C57 44 33 44 13 26 L0 12 L-13 26 C-33 44 -57 44 -67 24 Z" fill="${C.navy}" stroke="${C.pink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-76 -32 C-66 -48 -55 -45 -42 -30" fill="none" stroke="${C.cyan}" stroke-width="5" stroke-linecap="round"/>
  </g>
  ${sparkles([[315, 64, 0.9, C.yellow, 1], [338, 212, 0.65, C.cream, 0.9], [60, 54, 0.6, C.cream, 0.8], [300, 250, 0.5, C.pink, 0.9]])}
  <path d="M300 96 C330 72 356 70 380 84" fill="none" stroke="${C.yellow}" stroke-width="5" stroke-linecap="round"/>
  <path d="M312 116 C336 98 356 98 374 108" fill="none" stroke="${C.yellow}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  `);
}

function tile04() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#1a0c4a"], [0.55, "#3c1b95"], [1, "#0e78a8"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("screen", [[0, "#0a0922"], [1, "#17113d"]] )}
    ${dots("dots", C.cyan, 10, 1.4, 0.22)}
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  <rect width="400" height="300" fill="url(#dots)" opacity=".55"/>
  <g opacity=".22" stroke="${C.cyan}" stroke-width="1.5">
    ${Array.from({ length: 9 }, (_, i) => `<line x1="200" y1="210" x2="${-160 + i * 90}" y2="300"/>`).join("")}
    ${[226, 250, 280].map((y) => `<line x1="0" y1="${y}" x2="400" y2="${y}"/>`).join("")}
  </g>
  <rect x="70" y="64" width="260" height="162" rx="16" fill="#0d0a22" stroke="${C.cyan}" stroke-width="5"/>
  <rect x="84" y="78" width="232" height="120" rx="8" fill="url(#screen)"/>
  <rect x="82" y="212" width="236" height="8" fill="#0d0a22"/>
  <rect x="180" y="228" width="40" height="26" fill="#0d0a22"/>
  <rect x="140" y="252" width="120" height="10" rx="5" fill="#0d0a22"/>
  <path d="M108 108 L126 120 L108 132" fill="none" stroke="${C.cyan}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="136" y="126" width="38" height="7" rx="3.5" fill="${C.cyan}"/>
  <rect x="108" y="152" width="82" height="7" rx="3.5" fill="${C.pink}"/>
  <rect x="108" y="168" width="122" height="7" rx="3.5" fill="${C.yellow}" opacity=".9"/>
  <rect x="238" y="152" width="58" height="7" rx="3.5" fill="${C.cream}" opacity=".5"/>
  <rect x="238" y="168" width="38" height="7" rx="3.5" fill="${C.cream}" opacity=".35"/>
  <circle cx="298" cy="102" r="7" fill="${C.pink}"/>
  <circle cx="278" cy="102" r="7" fill="${C.yellow}" opacity=".75"/>
  <circle cx="258" cy="102" r="7" fill="${C.cyan}" opacity=".6"/>
  <circle cx="316" cy="224" r="34" fill="${C.pink}"/>
  ${check(316, 224, 1.0, C.navy, 8)}
  ${sparkles([[44, 58, 0.7, C.yellow, 0.95], [356, 70, 0.55, C.cream, 0.8], [48, 240, 0.45, C.cyan, 0.8]])}
  `);
}

function tile05() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#3a147e"], [0.45, "#d5249a"], [1, "#ff8a3d"]], "linear", 'x1="0" y1="0" x2="0.9" y2="1"')}
    ${dots("dots", C.cream, 10, 1.5, 0.28)}
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  ${sun(200, 168, 108, "sun5", "#ffe27a", "#ff4f8b", "#5c1b7e", 5)}
  <rect width="400" height="300" fill="url(#dots)" opacity=".28"/>
  ${birds([[-100, 72, 0.8], [270, 58, 0.65], [320, 96, 0.5]])}
  ${skyline({ x: -10, base: 300, width: 230, minH: 28, maxH: 86, color: "#2b0d55", win: C.yellow, seed: 21, winOpacity: 0.75 })}
  ${skyline({ x: 205, base: 300, width: 220, minH: 24, maxH: 78, color: "#240b4a", win: C.yellow, seed: 22, winOpacity: 0.7 })}
  ${palm(66, 300, 1.28, "#16072f")}
  ${palm(350, 300, 0.92, "#16072f", 7)}
  <path d="M0 300 L0 280 C90 266 300 270 400 286 L400 300 Z" fill="#12052a"/>
  ${sparkles([[318, 52, 0.7, C.cream, 0.9], [48, 44, 0.5, C.yellow, 0.9]])}
  `);
}

function tile06() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#2a0d5e"], [0.45, "#9a1f9c"], [1, "#ff6a6a"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${dots("dots", C.cream, 9, 1.3, 0.2)}
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  ${sun(288, 150, 78, "sun6", "#ffe08a", "#ff4f8b", "#5a166d", 4)}
  <path d="M0 72 C70 42 140 42 210 66 C270 84 340 82 400 60 L400 0 L0 0 Z" fill="#ff8a6b" opacity=".25"/>
  <path d="M0 100 C90 76 180 86 260 104 C320 116 360 114 400 104 L400 300 L0 300 Z" fill="#6f1c86" opacity=".35"/>
  ${skyline({ x: 0, base: 300, width: 400, minH: 40, maxH: 120, color: "#33105f", win: C.yellow, seed: 31, winOpacity: 0.7 })}
  ${skyline({ x: -10, base: 300, width: 420, minH: 22, maxH: 64, color: "#1c0a3e", win: C.pink, seed: 32, winOpacity: 0.85 })}
  <path d="M0 300 L0 274 C120 254 280 260 400 282 L400 300 Z" fill="#11062a"/>
  <rect width="400" height="300" fill="url(#dots)" opacity=".25"/>
  `);
}

function tile07() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#080721"], [0.5, "#17115a"], [1, "#4c1c93"]], "linear", 'x1="0" y1="0" x2="0.8" y2="1"')}
    ${grad("moon", [[0, "#fff4c2"], [1, "#ffb36b"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${dots("dots", C.cyan, 10, 1.4, 0.18)}
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  ${stars({ count: 46, w: 400, h: 190, seed: 51 })}
  <circle cx="292" cy="82" r="46" fill="url(#moon)"/>
  <circle cx="276" cy="70" r="46" fill="#0c0a2a" opacity=".88"/>
  <circle cx="292" cy="82" r="58" fill="none" stroke="${C.pink}" stroke-width="1.5" opacity=".35"/>
  <path d="M0 160 C80 146 160 150 240 162 C310 172 360 170 400 162 L400 190 C320 196 240 186 160 178 C90 172 40 174 0 180 Z" fill="${C.violet}" opacity=".28"/>
  <rect width="400" height="300" fill="url(#dots)" opacity=".35"/>
  ${skyline({ x: 0, base: 300, width: 400, minH: 46, maxH: 126, color: "#120c3d", win: C.cyan, seed: 41, winOpacity: 0.85 })}
  ${skyline({ x: -12, base: 300, width: 430, minH: 24, maxH: 72, color: "#0a0724", win: C.pink, seed: 42, winOpacity: 0.95 })}
  <rect y="278" width="400" height="22" fill="#07061a"/>
  <path d="M0 278 L400 278" stroke="${C.cyan}" stroke-width="2" opacity=".25"/>
  ${sparkles([[70, 80, 0.75, C.cream, 0.9], [140, 42, 0.45, C.cyan, 0.8], [356, 160, 0.5, C.pink, 0.7]])}
  `);
}

function tile08() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#0ab5c9"], [0.45, "#3f56ff"], [1, "#7a1db5"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("ring", [[0, C.pink, 0.75], [1, C.violet, 0]] , "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cream, 10, 1.5, 0.25)}
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  <circle cx="200" cy="144" r="150" fill="url(#ring)"/>
  <circle cx="200" cy="144" r="118" fill="none" stroke="${C.cream}" stroke-width="2" opacity=".35" stroke-dasharray="4 10"/>
  <circle cx="200" cy="144" r="94" fill="#140c3e" opacity=".55"/>
  <rect width="400" height="300" fill="url(#dots)" opacity=".28"/>
  ${headsetIcon(200, 142, 1.38, C.cream, C.pink, 11)}
  <circle cx="82" cy="70" r="22" fill="${C.yellow}"/>
  <path d="M72 70 H92 M82 60 V80" stroke="${C.navy}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="324" cy="222" r="18" fill="${C.pink}"/>
  <path d="M316 222 L322 228 L333 216" fill="none" stroke="${C.navy}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  ${sparkles([[326, 64, 0.7, C.yellow, 0.95], [52, 218, 0.55, C.cream, 0.85]])}
  `);
}

function tile09() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#3d1791"], [0.5, "#c4249a"], [1, "#ff7d46"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${dots("dots", C.cream, 10, 1.5, 0.25)}
    ${grad("screen9", [[0, "#0b0923"], [1, "#1c1650"]] )}
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  <circle cx="86" cy="66" r="86" fill="${C.yellow}" opacity=".22"/>
  <rect width="400" height="300" fill="url(#dots)" opacity=".3"/>
  <g transform="translate(58 78)">
    <rect width="112" height="46" rx="18" fill="${C.cream}"/>
    <path d="M18 46 L10 62 L36 46 Z" fill="${C.cream}"/>
    <circle cx="34" cy="23" r="5" fill="${C.magenta}"/>
    <circle cx="56" cy="23" r="5" fill="${C.magenta}"/>
    <circle cx="78" cy="23" r="5" fill="${C.magenta}"/>
  </g>
  <g transform="translate(236 196)">
    <rect width="138" height="48" rx="18" fill="${C.cyan}"/>
    <path d="M120 48 L128 64 L102 48 Z" fill="${C.cyan}"/>
    <rect x="20" y="16" width="64" height="7" rx="3.5" fill="${C.navy}" opacity=".8"/>
    <rect x="20" y="29" width="94" height="6" rx="3" fill="${C.navy}" opacity=".45"/>
  </g>
  ${operator({ x: 200, y: 92, s: 0.82, uid: "op9", bodyA: "#1c2a6b", bodyB: "#0b0d2c", rim: C.yellow, rimB: C.cyan })}
  <rect x="0" y="274" width="400" height="26" fill="#1a0b3e" opacity=".85"/>
  <rect x="282" y="242" width="54" height="36" rx="6" fill="${C.cream}"/>
  <path d="M310 242 L328 260 M296 246 C300 252 306 256 312 258" fill="none" stroke="${C.navy}" stroke-width="3.5" stroke-linecap="round"/>
  <rect x="80" y="252" width="56" height="12" rx="6" fill="#0b0720" opacity=".65"/>
  <rect x="94" y="264" width="28" height="8" rx="4" fill="#0b0720" opacity=".5"/>
  `);
}

function tile10() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#2b0c5f"], [0.4, "#a11f9e"], [0.75, "#ff6a5d"], [1, "#ffb347"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("road", [[0, "#2d1257"], [1, "#0d0820"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${dots("dots", C.cream, 10, 1.3, 0.2)}
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22094f"/><stop offset="1" stop-color="#0c061f"/></linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  ${sun(200, 132, 86, "sun10", "#ffe27a", "#ff4d7a", "#7c1e7e", 5)}
  ${skyline({ x: 0, base: 208, width: 400, minH: 18, maxH: 58, color: "#3c0f5d", win: C.yellow, seed: 61, winOpacity: 0.65 })}
  <path d="M0 206 L400 206 L400 300 L0 300 Z" fill="url(#road)"/>
  <path d="M170 206 L230 206 L392 300 L8 300 Z" fill="url(#fade)"/>
  <path d="M197 210 L203 210 L210 300 L190 300 Z" fill="${C.yellow}" opacity=".9"/>
  ${[222, 242, 270, 300].map((y, i) => `<rect x="${199 - i * 1.6}" y="${y}" width="${4 + i * 2.2}" height="${6 + i * 2.2}" fill="${C.cream}" opacity=".85"/>`).join("")}
  ${palm(44, 236, 0.92, "#16082f")}
  ${palm(360, 238, 1.06, "#16082f", -6)}
  <g transform="translate(200 246)">
    <ellipse cx="0" cy="18" rx="66" ry="8" fill="#060414" opacity=".55"/>
    <path d="M-54 10 L-46 -8 C-38 -18 -22 -18 -12 -24 C-2 -38 26 -42 40 -28 L52 -10 L66 -4 C76 0 76 12 70 16 L-52 16 Z" fill="#0b0820"/>
    <path d="M-8 -26 C2 -36 24 -38 36 -26 L44 -12 L-18 -12 Z" fill="${C.cyan}" opacity=".85"/>
    <path d="M-40 -8 L-14 -10" stroke="${C.pink}" stroke-width="4" stroke-linecap="round"/>
    <rect x="52" y="0" width="18" height="7" rx="3.5" fill="${C.yellow}"/>
    <rect x="-68" y="4" width="16" height="7" rx="3.5" fill="${C.pink}"/>
    <circle cx="-36" cy="17" r="11" fill="#060414"/><circle cx="-36" cy="17" r="5" fill="${C.pink}" opacity=".8"/>
    <circle cx="42" cy="17" r="11" fill="#060414"/><circle cx="42" cy="17" r="5" fill="${C.pink}" opacity=".8"/>
  </g>
  ${birds([[-60, 72, 0.7], [310, 62, 0.6], [282, 88, 0.42]])}
  `);
}

function tile11() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#141049"], [0.5, "#3b1a8c"], [1, "#7a1f93"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${dots("dots", C.cream, 10, 1.4, 0.22)}
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  ${stars({ count: 24, w: 400, h: 260, seed: 77, maxY: 260 })}
  <rect width="400" height="300" fill="url(#dots)" opacity=".45"/>
  <g transform="rotate(-5 200 150)">
    <rect x="54" y="46" width="192" height="76" rx="24" fill="${C.pink}"/>
    <path d="M76 120 L70 142 L102 120 Z" fill="${C.pink}"/>
    <rect x="82" y="68" width="118" height="9" rx="4.5" fill="${C.navy}" opacity=".82"/>
    <rect x="82" y="88" width="78" height="8" rx="4" fill="${C.navy}" opacity=".45"/>
    <circle cx="216" cy="92" r="16" fill="${C.yellow}"/>
    ${check(216, 92, 0.5, C.navy, 8)}
  </g>
  <g transform="rotate(4 200 150)">
    <rect x="160" y="146" width="188" height="82" rx="24" fill="${C.cream}"/>
    <path d="M304 226 L322 248 L286 226 Z" fill="${C.cream}"/>
    <rect x="184" y="168" width="112" height="9" rx="4.5" fill="${C.navy}" opacity=".85"/>
    <rect x="184" y="190" width="136" height="8" rx="4" fill="${C.navy}" opacity=".4"/>
    <rect x="184" y="207" width="72" height="8" rx="4" fill="${C.navy}" opacity=".3"/>
  </g>
  <g transform="rotate(-2 200 150)">
    <rect x="88" y="218" width="154" height="58" rx="22" fill="${C.cyan}"/>
    <path d="M110 274 L102 292 L132 274 Z" fill="${C.cyan}"/>
    <circle cx="122" cy="247" r="5" fill="${C.navy}"/><circle cx="144" cy="247" r="5" fill="${C.navy}"/><circle cx="166" cy="247" r="5" fill="${C.navy}"/>
  </g>
  ${sparkles([[346, 64, 0.8, C.yellow, 0.95], [46, 204, 0.6, C.cream, 0.8]])}
  `);
}

function tile12() {
  return tileOpen(`
  <defs>
    ${grad("bg", [[0, "#0b0a2d"], [0.5, "#37217f"], [1, "#c32a8d"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("glow", [[0, C.yellow, 0.85], [1, C.pink, 0.05]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cream, 10, 1.4, 0.2)}
  </defs>
  <rect width="400" height="300" fill="url(#bg)"/>
  ${stars({ count: 30, w: 400, h: 150, seed: 91 })}
  <circle cx="200" cy="150" r="138" fill="url(#glow)"/>
  ${sun(200, 158, 84, "sun12", "#ffe27a", "#ff4f8b", "#5a1976", 5)}
  ${skyline({ x: 0, base: 258, width: 400, minH: 26, maxH: 78, color: "#170c42", win: C.cyan, seed: 44, winOpacity: 0.8 })}
  <rect y="246" width="400" height="54" fill="#0c0724"/>
  <g opacity=".95">
    <path d="M-10 204 C30 186 70 190 82 220 L84 300 L-10 300 Z" fill="${C.pink}" opacity=".75"/>
    <path d="M410 204 C370 186 330 190 318 220 L316 300 L410 300 Z" fill="${C.pink}" opacity=".75"/>
    <path d="M-10 204 C30 186 70 190 82 220" fill="none" stroke="${C.yellow}" stroke-width="4"/>
    <path d="M410 204 C370 186 330 190 318 220" fill="none" stroke="${C.cyan}" stroke-width="4"/>
    <path d="M126 300 L132 236 C136 208 264 208 268 236 L274 300 Z" fill="#0c0724"/>
    <path d="M142 236 C150 214 250 214 258 236" fill="none" stroke="${C.pink}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="200" cy="172" r="46" fill="#0c0724"/>
    <path d="M164 158 C168 128 232 128 236 158" fill="none" stroke="${C.cyan}" stroke-width="5" stroke-linecap="round"/>
    <path d="M158 166 C158 122 242 122 242 166" fill="none" stroke="${C.yellow}" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>
    <rect x="146" y="158" width="16" height="30" rx="8" fill="${C.yellow}"/>
    <rect x="238" y="158" width="16" height="30" rx="8" fill="${C.cyan}"/>
    <path d="M242 186 C244 204 228 212 216 212" fill="none" stroke="${C.yellow}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="214" cy="212" r="6" fill="${C.pink}"/>
  </g>
  <path d="M0 300 L0 284 L400 284 L400 300 Z" fill="#07051a"/>
  <path d="M0 284 L400 284" stroke="${C.pink}" stroke-width="2" opacity=".4"/>
  ${sparkles([[64, 64, 0.75, C.cream, 0.9], [332, 52, 0.55, C.yellow, 0.9], [354, 126, 0.4, C.cream, 0.7]])}
  `);
}

const tiles = [tile01, tile02, tile03, tile04, tile05, tile06, tile07, tile08, tile09, tile10, tile11, tile12];
tiles.forEach((fn, i) => write(`tile-${String(i + 1).padStart(2, "0")}.svg`, fn()));

/* ------------------------------------------------------------------ */
/* LARGE SCENES                                                        */
/* ------------------------------------------------------------------ */

function rock(x, y, s = 1, fill = "#241159", light = "#ff7a8a", dark = "#0f0828") {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-60 0 L30 -176 L172 -298 L350 -352 L530 -306 L662 -204 L730 0 Z" fill="${fill}"/>
    <path d="M172 -298 L350 -352 L530 -306 L470 -190 L286 -160 L118 -100 Z" fill="${light}" opacity=".2"/>
    <path d="M350 -352 L530 -306 L662 -204 L600 -120 L470 -150 L420 -250 Z" fill="${dark}" opacity=".45"/>
    <path d="M-20 -6 L66 -140 L110 -96 L38 -10 Z" fill="${dark}" opacity=".28"/>
  </g>`;
}

function mosque(x, baseY, s = 1, uid = "mq") {
  return `<defs>${grad(`${uid}-gold`, [[0, "#ffe89a"], [0.5, "#ffc04d"], [1, "#ff8a3d"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}</defs>
  <g transform="translate(${x} ${baseY}) scale(${s})">
    <rect x="-82" y="-60" width="164" height="62" fill="#2b145b"/>
    <rect x="-92" y="-66" width="184" height="10" rx="4" fill="#3c1c75"/>
    <path d="M-48 -66 C-48 -120 48 -120 48 -66 Z" fill="url(#${uid}-gold)"/>
    <rect x="-54" y="-72" width="108" height="10" rx="5" fill="#ffe3a0"/>
    <path d="M0 -118 L0 -156" stroke="${C.yellow}" stroke-width="5"/>
    <circle cx="0" cy="-160" r="7" fill="${C.yellow}"/>
    <path d="M-9 -167 A9 9 0 1 1 9 -167" fill="none" stroke="${C.yellow}" stroke-width="4" stroke-linecap="round"/>
    ${[-104, 90].map((mx) => `<g transform="translate(${mx} 0)">
      <rect x="0" y="-166" width="14" height="168" fill="#341768"/>
      <rect x="-5" y="-134" width="24" height="8" rx="4" fill="${C.yellow}"/>
      <rect x="-5" y="-96" width="24" height="6" rx="3" fill="#ffd166" opacity=".6"/>
      <path d="M0 -166 L7 -190 L14 -166 Z" fill="${C.yellow}"/>
    </g>`).join("")}
    <path d="M-20 2 L-20 -26 C-20 -43 20 -43 20 -26 L20 2 Z" fill="#ffb85c"/>
    <path d="M-20 2 L-20 -26 C-20 -35 -10 -40 0 -40 L0 2 Z" fill="#ffe3a0" opacity=".45"/>
    ${[-60, 52].map((wx) => `<path d="M${wx} 2 L${wx} -16 C${wx} -27 ${wx + 16} -27 ${wx + 16} -16 L${wx + 16} 2 Z" fill="#ffb85c" opacity=".7"/>`).join("")}
  </g>`;
}

function car(x, y, s = 1, rot = 0, accent = C.cyan) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <ellipse cx="0" cy="22" rx="80" ry="9" fill="#05030f" opacity=".55"/>
    <path d="M-64 12 L-54 -10 C-45 -22 -26 -22 -14 -29 C-2 -45 32 -48 48 -32 L62 -12 L78 -5 C90 0 90 14 82 18 L-62 18 Z" fill="#0b0820"/>
    <path d="M-10 -31 C2 -43 28 -45 42 -31 L52 -14 L-22 -14 Z" fill="${accent}" opacity=".9"/>
    <path d="M-48 -9 L-17 -12" stroke="${C.pink}" stroke-width="5" stroke-linecap="round"/>
    <rect x="70" y="-4" width="18" height="8" rx="4" fill="${C.yellow}"/>
    <rect x="-82" y="1" width="18" height="8" rx="4" fill="${C.pink}"/>
    <rect x="-64" y="14" width="146" height="6" rx="3" fill="${C.pink}" opacity=".4"/>
    <circle cx="-42" cy="20" r="13" fill="#060414"/><circle cx="-42" cy="20" r="6" fill="${C.pink}" opacity=".85"/>
    <circle cx="52" cy="20" r="13" fill="#060414"/><circle cx="52" cy="20" r="6" fill="${C.pink}" opacity=".85"/>
  </g>`;
}

function showcase() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" preserveAspectRatio="xMidYMid slice">
  <defs>
    ${grad("sky", [[0, "#0e0a35"], [0.28, "#3c187c"], [0.52, "#9a218f"], [0.72, "#f04478"], [0.86, "#ff8a5a"], [0.96, "#ffc76b"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("rockf", [[0, "#3a1b79"], [0.55, "#241159"], [1, "#160b3d"]], "linear", 'x1="0" y1="0" x2="0.4" y2="1"')}
    ${grad("ground", [[0, "#23104f"], [0.4, "#110a2c"], [1, "#070515"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("haze", [[0, "#ff8a5a", 0], [0.5, "#ff8a5a", 0.38], [1, "#ff8a5a", 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${grad("vig", [[0.55, "#05030f", 0], [1, "#05030f", 0.82]], "radial", 'cx=".5" cy=".46" r=".72"')}
    ${grad("topfade", [[0, "#070515", 0.82], [1, "#070515", 0]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("opglow", [[0, C.pink, 0.38], [0.55, C.violet, 0.18], [1, C.violet, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cream, 11, 1.5, 0.2)}
    ${dots("dotsb", C.navy, 12, 2, 0.28)}
  </defs>
  <rect width="1600" height="900" fill="url(#sky)"/>
  ${stars({ count: 64, w: 1600, h: 360, seed: 101 })}
  ${sun(1040, 520, 236, "suns", "#fff0a0", "#ff5d7a", "#6b1c76", 7)}
  <ellipse cx="1040" cy="600" rx="640" ry="160" fill="url(#haze)"/>
  <!-- high clouds -->
  <g opacity=".5">
    <path d="M0 300 C160 262 320 276 480 300 C620 320 720 306 860 286 C1000 266 1120 286 1240 300 L1240 330 C1080 342 920 350 760 340 C520 326 260 352 0 330 Z" fill="#ff9ab5"/>
    <path d="M520 212 C650 190 760 194 900 216 C1020 234 1110 222 1220 204 L1220 226 C1100 250 980 252 860 240 C740 228 640 236 520 238 Z" fill="#ff8fb0" opacity=".55"/>
  </g>
  ${birds([[-80, 170, 1.6], [230, 120, 1.1], [430, 206, 1.3], [910, 118, 1.0], [700, 92, 0.8]], "#160b3a")}
  ${rock(-40, 690, 0.9, "url(#rockf)")}
  <!-- far skyline -->
  ${skyline({ x: 360, base: 690, width: 900, minH: 70, maxH: 210, color: "#2c125e", win: C.yellow, seed: 111, winOpacity: 0.75 })}
  ${mosque(800, 690, 1.08, "mq1")}
  <!-- mid skyline -->
  ${skyline({ x: 760, base: 706, width: 870, minH: 48, maxH: 170, color: "#1c0c45", win: C.pink, seed: 112, winOpacity: 0.9 })}
  <!-- waterfront / ground -->
  <rect y="690" width="1600" height="210" fill="url(#ground)"/>
  <g opacity=".55">
    <rect x="820" y="712" width="390" height="5" rx="2.5" fill="${C.pink}"/>
    <rect x="880" y="728" width="260" height="4" rx="2" fill="${C.yellow}"/>
    <rect x="760" y="746" width="470" height="4" rx="2" fill="${C.pink}" opacity=".65"/>
    <rect x="900" y="764" width="220" height="3" rx="1.5" fill="${C.cyan}"/>
    <rect x="700" y="788" width="540" height="3" rx="1.5" fill="${C.pink}" opacity=".4"/>
  </g>
  <path d="M0 752 L1600 728 L1600 900 L0 900 Z" fill="#0a0620" opacity=".72"/>
  <path d="M0 752 L1600 728" stroke="${C.pink}" stroke-width="2" opacity=".25"/>
  <!-- palms -->
  ${palm(72, 890, 2.15, "#0f0727", 4)}
  ${palm(470, 745, 1.05, "#13092e", -2)}
  ${palm(1548, 895, 2.0, "#0f0727", -5)}
  <!-- yellow sports car -->
  <g transform="translate(305 758)">
    <ellipse cx="0" cy="122" rx="210" ry="18" fill="#05030f" opacity=".6"/>
    <path d="M-150 100 L-122 52 C-96 26 -58 26 -26 10 C4 -26 82 -40 128 -4 L158 44 L202 58 C228 68 226 100 208 106 L-150 106 Z" fill="#ffcf4a"/>
    <path d="M-122 52 C-96 26 -58 26 -26 10 C4 -26 82 -40 128 -4 L158 44 L-100 56 Z" fill="#ff8a2a" opacity=".55"/>
    <path d="M-26 10 C0 -20 58 -30 96 -6 L118 30 L-58 36 Z" fill="#141034"/>
    <path d="M-6 -12 C10 -22 26 -25 40 -24 L32 -2 L-14 2 Z" fill="${C.cyan}" opacity=".45"/>
    <path d="M70 -22 C86 -16 96 -6 102 6 L74 8 Z" fill="${C.pink}" opacity=".55"/>
    <path d="M-118 64 L-36 60" stroke="#0f0a26" stroke-width="8" stroke-linecap="round"/>
    <path d="M-150 100 L208 106 L208 120 L-150 120 Z" fill="#0c0822"/>
    <rect x="198" y="64" width="28" height="14" rx="7" fill="${C.cream}"/>
    <rect x="-156" y="78" width="26" height="12" rx="6" fill="${C.pink}"/>
    <circle cx="-88" cy="112" r="35" fill="#090619"/><circle cx="-88" cy="112" r="18" fill="${C.pink}" opacity=".9"/><circle cx="-88" cy="112" r="8" fill="#090619"/>
    <circle cx="118" cy="114" r="35" fill="#090619"/><circle cx="118" cy="114" r="18" fill="${C.pink}" opacity=".9"/><circle cx="118" cy="114" r="8" fill="#090619"/>
    <path d="M-120 62 C-50 48 48 48 150 60" fill="none" stroke="#fff4e8" stroke-width="3" opacity=".35"/>
  </g>
  <!-- rim glow + operator -->
  <circle cx="1230" cy="390" r="390" fill="url(#opglow)"/>
  ${operator({ x: 1234, y: 268, s: 3.12, uid: "ops", bodyA: "#261b63", bodyB: "#0d0929", rim: C.pink, rimB: C.cyan })}
  <!-- screenprint decorations -->
  <rect x="0" y="0" width="1600" height="900" fill="url(#dots)" opacity=".22"/>
  <path d="M60 860 C150 800 250 760 380 730 L380 900 L0 900 L0 860 Z" fill="url(#dotsb)" opacity=".6"/>
  <rect width="1600" height="190" fill="url(#topfade)"/>
  <rect width="1600" height="900" fill="url(#vig)"/>
  ${sparkles([[92, 120, 1.5, C.cream, 0.9], [520, 80, 1.1, C.yellow, 0.9], [1436, 100, 1.2, C.pink, 0.9], [1480, 600, 0.9, C.yellow, 0.8]])}
  </svg>`;
}

function aboutBg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" preserveAspectRatio="xMidYMid slice">
  <defs>
    ${grad("sky", [[0, "#080724"], [0.34, "#261366"], [0.6, "#7c208f"], [0.78, "#e33b7c"], [0.92, "#ff8a5a"], [1, "#ffc66a"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("ground", [[0, "#1f0d47"], [0.45, "#0e0828"], [1, "#060412"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("rockf", [[0, "#41308c"], [0.5, "#241159"], [1, "#120a33"]], "linear", 'x1="0" y1="0" x2="0.4" y2="1"')}
    ${grad("haze", [[0, "#ff8a5a", 0], [0.5, "#ff8a5a", 0.42], [1, "#ff8a5a", 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${grad("vig", [[0.5, "#05030f", 0], [1, "#05030f", 0.8]], "radial", 'cx=".5" cy=".46" r=".75"')}
    ${grad("leftfade", [[0, "#070515", 0.9], [1, "#070515", 0]], "linear", 'x1="0" y1="0" x2="1" y2="0"')}
    ${dots("dots", C.cream, 11, 1.4, 0.16)}
  </defs>
  <rect width="1600" height="900" fill="url(#sky)"/>
  ${stars({ count: 70, w: 1600, h: 380, seed: 201 })}
  ${sun(1100, 520, 238, "suna", "#fff0a0", "#ff5d7a", "#701d78", 7)}
  <ellipse cx="1100" cy="600" rx="650" ry="170" fill="url(#haze)"/>
  <g opacity=".45">
    <path d="M0 320 C190 280 360 300 540 318 C700 334 820 320 980 296 C1120 276 1280 300 1400 318 L1400 348 C1200 362 1000 360 800 350 C540 338 280 360 0 348 Z" fill="#ff9ab5"/>
    <path d="M860 220 C980 198 1080 204 1200 224 C1300 240 1380 232 1460 214 L1460 236 C1340 258 1220 262 1100 250 C1000 240 920 242 860 244 Z" fill="#ff8fb0" opacity=".55"/>
  </g>
  ${birds([[-20, 180, 1.5], [340, 132, 1.1], [640, 212, 1.2], [980, 110, 1.0]], "#160b3a")}
  ${rock(60, 710, 1.01, "url(#rockf)")}
  ${skyline({ x: 420, base: 712, width: 1050, minH: 80, maxH: 240, color: "#291258", win: C.yellow, seed: 211, winOpacity: 0.75 })}
  ${mosque(1030, 700, 1.12, "mqa")}
  ${skyline({ x: 820, base: 726, width: 820, minH: 50, maxH: 178, color: "#190b40", win: C.pink, seed: 212, winOpacity: 0.9 })}
  <rect y="712" width="1600" height="188" fill="url(#ground)"/>
  <g opacity=".5">
    <rect x="880" y="736" width="430" height="5" rx="2.5" fill="${C.pink}"/>
    <rect x="960" y="754" width="280" height="4" rx="2" fill="${C.yellow}"/>
    <rect x="820" y="776" width="500" height="4" rx="2" fill="${C.pink}" opacity=".6"/>
    <rect x="1000" y="800" width="230" height="3" rx="1.5" fill="${C.cyan}"/>
    <rect x="1140" y="828" width="360" height="3" rx="1.5" fill="${C.pink}" opacity=".4"/>
  </g>
  <path d="M0 790 L1600 762 L1600 900 L0 900 Z" fill="#08051a" opacity=".75"/>
  ${palm(64, 900, 2.15, "#0f0727", 4)}
  ${palm(1520, 900, 2.05, "#0f0727", -5)}
  ${palm(640, 760, 0.95, "#110829", -2)}
  <rect width="1600" height="900" fill="url(#dots)" opacity=".18"/>
  <rect width="1600" height="900" fill="url(#vig)"/>
  <rect width="950" height="900" fill="url(#leftfade)"/>
  ${sparkles([[120, 120, 1.3, C.cream, 0.85], [500, 82, 1.0, C.yellow, 0.85], [1480, 120, 1.1, C.pink, 0.85], [1464, 640, 0.8, C.yellow, 0.8]])}
  </svg>`;
}

function aboutCard() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <defs>
    ${grad("wall", [[0, "#1a1048"], [0.55, "#120b32"], [1, "#0b0822"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("win", [[0, "#1a0c52"], [0.45, "#8c2190"], [0.78, "#ff5f7a"], [1, "#ffb35c"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("desk", [[0, "#22134f"], [1, "#0b0720"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("lamp", [[0, C.yellow, 0.55], [1, C.yellow, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${grad("scr", [[0, "#0b0926"], [1, "#181244"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${dots("dots", C.cream, 10, 1.4, 0.14)}
    ${grad("vig", [[0.55, "#05030f", 0], [1, "#05030f", 0.65]], "radial", 'cx=".5" cy=".46" r=".75"')}
  </defs>
  <rect width="1200" height="675" fill="url(#wall)"/>
  <g opacity=".25" stroke="${C.violet2}" stroke-width="1.5">
    ${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 150}" y1="0" x2="${i * 150}" y2="540"/>`).join("")}
    ${Array.from({ length: 4 }, (_, i) => `<line x1="0" y1="${i * 140}" x2="1200" y2="${i * 140}"/>`).join("")}
  </g>
  <!-- window -->
  <rect x="738" y="52" width="408" height="392" rx="22" fill="#0a0820"/>
  <rect x="752" y="66" width="380" height="364" rx="14" fill="url(#win)"/>
  <clipPath id="winclip"><rect x="752" y="66" width="380" height="364" rx="14"/></clipPath>
  <g clip-path="url(#winclip)">
    ${stars({ count: 26, w: 1140, h: 170, seed: 301, maxY: 170 })}
    ${sun(1030, 310, 112, "sunac", "#fff0a0", "#ff5d7a", "#6b1c76", 5)}
    ${skyline({ x: 740, base: 440, width: 410, minH: 46, maxH: 150, color: "#1c0c45", win: C.pink, seed: 302, winOpacity: 0.9 })}
    <rect x="752" y="404" width="380" height="28" fill="#0c0824"/>
  </g>
  <rect x="738" y="52" width="408" height="392" rx="22" fill="none" stroke="${C.violet2}" stroke-width="4" opacity=".5"/>
  <line x1="942" y1="66" x2="942" y2="430" stroke="#0a0820" stroke-width="10"/>
  <line x1="752" y1="248" x2="1132" y2="248" stroke="#0a0820" stroke-width="8"/>
  <!-- wall headset poster -->
  <g transform="translate(250 128)">
    <rect x="-112" y="-86" width="224" height="172" rx="18" fill="#17103e" stroke="${C.pink}" stroke-width="3" opacity=".95"/>
    ${headsetIcon(0, -8, 0.86, C.cream, C.pink, 10)}
    <rect x="-64" y="56" width="128" height="8" rx="4" fill="${C.cream}" opacity=".55"/>
    <rect x="-42" y="70" width="84" height="6" rx="3" fill="${C.cream}" opacity=".28"/>
  </g>
  <!-- desk -->
  <rect y="530" width="1200" height="145" fill="url(#desk)"/>
  <rect y="526" width="1200" height="12" fill="#3a227c"/>
  <rect y="526" width="1200" height="4" fill="${C.pink}" opacity=".55"/>
  <!-- monitor left -->
  <g transform="translate(186 208)">
    <rect x="0" y="0" width="430" height="288" rx="20" fill="#0a0820" stroke="${C.cyan}" stroke-width="5"/>
    <rect x="14" y="14" width="402" height="240" rx="11" fill="url(#scr)"/>
    <rect x="34" y="34" width="150" height="14" rx="7" fill="${C.cream}" opacity=".85"/>
    <rect x="34" y="58" width="92" height="8" rx="4" fill="${C.pink}" opacity=".8"/>
    <circle cx="376" cy="46" r="10" fill="${C.cyan}"/>
    <circle cx="346" cy="46" r="10" fill="${C.pink}"/>
    ${[0, 1, 2, 3].map((i) => `<g transform="translate(34 ${92 + i * 38})">
      <rect width="232" height="28" rx="9" fill="${i === 0 ? "#2b1c66" : "#181144"}"/>
      <circle cx="16" cy="14" r="6" fill="${i < 3 ? C.cyan : C.yellow}"/>
      <rect x="30" y="10" width="${100 + i * 18}" height="7" rx="3.5" fill="${C.cream}" opacity=".7"/>
      <rect x="196" y="9" width="22" height="10" rx="5" fill="${i < 2 ? C.cyan : i === 2 ? C.yellow : C.pink}" opacity=".9"/>
    </g>`).join("")}
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${292 + i * 20}" y="${196 - [36, 62, 48, 88, 72][i]}" width="12" height="${[36, 62, 48, 88, 72][i]}" rx="5" fill="${[C.pink, C.cyan, C.yellow, C.pink, C.cyan][i]}" opacity=".9"/>`).join("")}
    <rect x="290" y="198" width="110" height="3" fill="${C.cream}" opacity=".4"/>
    <rect x="190" y="288" width="50" height="38" fill="#0a0820"/>
    <rect x="140" y="324" width="150" height="12" rx="6" fill="#0a0820"/>
  </g>
  <!-- desk lamp -->
  <g transform="translate(700 392)">
    <ellipse cx="0" cy="50" rx="160" ry="100" fill="url(#lamp)"/>
    <rect x="-8" y="46" width="16" height="88" rx="8" fill="#2b1b63"/>
    <ellipse cx="0" cy="136" rx="46" ry="10" fill="#1a1044"/>
    <path d="M-46 -12 L0 -68 L48 -12 Z" fill="${C.yellow}"/>
    <path d="M-46 -12 L48 -12 L34 6 L-32 6 Z" fill="#ffb347"/>
    <circle cx="0" cy="-34" r="18" fill="${C.cream}" opacity=".8"/>
  </g>
  <!-- operator -->
  ${operator({ x: 862, y: 128, s: 2.12, uid: "opac", bodyA: "#1c2b78", bodyB: "#0b0d2f", rim: C.pink, rimB: C.cyan })}
  <!-- mug + plant + keyboard on desk -->
  <g transform="translate(120 562)">
    <rect x="0" y="0" width="96" height="52" rx="8" fill="#2b1b63"/>
    <rect x="12" y="10" width="72" height="12" rx="4" fill="${C.cream}" opacity=".22"/>
    <rect x="12" y="28" width="72" height="12" rx="4" fill="${C.cream}" opacity=".22"/>
    <rect x="18" y="54" width="60" height="30" rx="7" fill="${C.cream}"/>
    <path d="M78 62 C98 62 98 78 78 78" fill="none" stroke="${C.cream}" stroke-width="7"/>
  </g>
  <g transform="translate(1100 552)">
    <rect x="-48" y="54" width="96" height="12" rx="6" fill="#1b1047"/>
    <rect x="-40" y="28" width="80" height="28" rx="7" fill="#2b1b63"/>
    <path d="M0 28 C-40 -30 -18 -68 0 -98 C18 -68 40 -30 0 28 Z" fill="${C.teal}"/>
    <path d="M0 28 C-22 -18 -10 -44 0 -62 C10 -44 22 -18 0 28 Z" fill="${C.cyan}" opacity=".6"/>
    <path d="M0 28 C-54 -12 -52 -44 -38 -56 C-24 -44 -12 -10 0 28 Z" fill="${C.pink}" opacity=".75"/>
    <path d="M0 28 C54 -12 52 -44 38 -56 C24 -44 12 -10 0 28 Z" fill="${C.teal}"/>
  </g>
  <rect width="1200" height="675" fill="url(#dots)" opacity=".3"/>
  <rect width="1200" height="675" fill="url(#vig)"/>
  </svg>`;
}

write("showcase.svg", showcase());
write("about-bg.svg", aboutBg());
write("about-card.svg", aboutCard());

/* ------------------------------------------------------------------ */
/* WIDE FEATURE CARDS (1200 x 800)                                     */
/* ------------------------------------------------------------------ */

function wideOpen() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" preserveAspectRatio="xMidYMid slice">
  <defs>
    ${grad("sky", [[0, "#200d54"], [0.3, "#7c1e8c"], [0.55, "#e33b7c"], [0.78, "#ff7b58"], [1, "#ffc266"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("ground", [[0, "#25104f"], [1, "#0a0620"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("glow", [[0, C.yellow, 0.5], [1, C.yellow, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${grad("vig", [[0.5, "#05030f", 0], [1, "#05030f", 0.78]], "radial", 'cx=".5" cy=".46" r=".75"')}
    ${dots("dots", C.cream, 11, 1.5, 0.16)}
  </defs>
  <rect width="1200" height="800" fill="url(#sky)"/>
  ${stars({ count: 42, w: 1200, h: 280, seed: 401 })}
  ${Array.from({ length: 18 }, (_, i) => `<path d="M900 340 L${900 + Math.cos((i / 18) * Math.PI * 2) * 620} ${340 + Math.sin((i / 18) * Math.PI * 2) * 620} L${900 + Math.cos(((i + 0.5) / 18) * Math.PI * 2) * 620} ${340 + Math.sin(((i + 0.5) / 18) * Math.PI * 2) * 620} Z" fill="${C.cream}" opacity=".07"/>`).join("")}
  <circle cx="900" cy="330" r="310" fill="url(#glow)"/>
  ${sun(900, 330, 186, "sunwo", "#fff2a6", "#ff5d7a", "#7a1e7e", 6)}
  <g opacity=".42">
    <path d="M0 270 C150 240 290 246 450 270 C590 290 700 282 840 260 C960 242 1060 252 1180 268 L1180 292 C1030 310 880 314 720 304 C520 292 300 312 0 300 Z" fill="#ffb0c7"/>
    <path d="M520 198 C650 176 760 180 880 200 C960 214 1040 208 1120 196 L1120 214 C1000 238 880 238 760 226 C660 218 590 222 520 224 Z" fill="#ff9fb9" opacity=".6"/>
  </g>
  ${birds([[-10, 150, 1.4], [300, 104, 1.0], [500, 190, 1.2], [760, 96, 0.8]], "#1a0b3c")}
  ${skyline({ x: -10, base: 650, width: 760, minH: 40, maxH: 150, color: "#2c125c", win: C.yellow, seed: 411, winOpacity: 0.7 })}
  ${skyline({ x: 500, base: 664, width: 710, minH: 34, maxH: 130, color: "#1a0b40", win: C.pink, seed: 412, winOpacity: 0.85 })}
  <rect y="652" width="1200" height="148" fill="url(#ground)"/>
  <g opacity=".5">
    <rect x="560" y="676" width="470" height="4" rx="2" fill="${C.pink}"/>
    <rect x="690" y="694" width="290" height="3" rx="1.5" fill="${C.yellow}"/>
    <rect x="620" y="716" width="370" height="4" rx="2" fill="${C.pink}" opacity=".5"/>
  </g>
  ${palm(70, 800, 1.85, "#12082b", 3)}
  ${palm(1158, 800, 1.72, "#12082b", -5)}
  ${palm(568, 690, 0.82, "#150a30", -2)}
  <!-- operator, right -->
  <circle cx="878" cy="360" r="330" fill="url(#glow)" opacity=".55"/>
  ${operator({ x: 862, y: 146, s: 2.56, uid: "opwo", bodyA: "#0f6d7d", bodyB: "#0a2747", rim: C.yellow, rimB: C.pink })}
  <!-- laptop held low -->
  <g transform="translate(738 648) rotate(-5)">
    <rect x="0" y="0" width="196" height="124" rx="10" fill="#111034" stroke="${C.cream}" stroke-width="4"/>
    <rect x="14" y="14" width="168" height="82" rx="5" fill="#0b0926"/>
    ${check(98, 55, 1.05, C.cyan, 9)}
    <rect x="-18" y="124" width="232" height="14" rx="7" fill="#221a5e"/>
    <path d="M22 132 H174" stroke="#4a3bb0" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  </g>
  <!-- floating check bubbles -->
  <g transform="translate(1044 170)"><circle r="46" fill="${C.pink}"/>${check(0, 0, 1.0, C.navy, 9)}</g>
  <g transform="translate(1098 566) rotate(8)"><rect x="-66" y="-34" width="132" height="68" rx="18" fill="${C.cream}"/><circle cx="-34" cy="0" r="16" fill="${C.orange}"/>${check(-34, 0, 0.5, C.navy, 8)}<rect x="-8" y="-14" width="54" height="8" rx="4" fill="${C.navy}" opacity=".8"/><rect x="-8" y="4" width="38" height="7" rx="3.5" fill="${C.navy}" opacity=".35"/></g>
  <rect width="1200" height="800" fill="url(#dots)" opacity=".25"/>
  <rect width="1200" height="800" fill="url(#vig)"/>
  ${sparkles([[530, 70, 1.2, C.cream, 0.85], [112, 120, 1.0, C.yellow, 0.85], [1436 / 1.3, 610, 0.7, C.pink, 0.8], [730, 120, 0.8, C.yellow, 0.8]])}
  </svg>`;
}

function wideAfterHours() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" preserveAspectRatio="xMidYMid slice">
  <defs>
    ${grad("room", [[0, "#1b1049"], [0.5, "#110b30"], [1, "#090618"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("win", [[0, "#0b0930"], [0.45, "#28146a"], [0.8, "#8e2092"], [1, "#ff6378"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("desk", [[0, "#2a1760"], [1, "#0d0824"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("lamp", [[0, C.cyan, 0.45], [1, C.cyan, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${grad("pinkglow", [[0, C.pink, 0.4], [1, C.pink, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cream, 11, 1.4, 0.14)}
    ${grad("vig", [[0.52, "#05030f", 0], [1, "#05030f", 0.78]], "radial", 'cx=".45" cy=".46" r=".78"')}
  </defs>
  <rect width="1200" height="800" fill="url(#room)"/>
  <g opacity=".3" stroke="${C.violet2}" stroke-width="1.5">
    ${Array.from({ length: 8 }, (_, i) => `<line x1="${i * 172}" y1="0" x2="${i * 172}" y2="560"/>`).join("")}
    ${Array.from({ length: 4 }, (_, i) => `<line x1="0" y1="${i * 140}" x2="1200" y2="${i * 140}"/>`).join("")}
  </g>
  <!-- neon strips -->
  <path d="M0 44 L520 0" stroke="${C.pink}" stroke-width="6" stroke-linecap="round" opacity=".8"/>
  <path d="M0 62 L430 22" stroke="${C.pink}" stroke-width="3" stroke-linecap="round" opacity=".35"/>
  <!-- big window right -->
  <rect x="730" y="72" width="416" height="404" rx="26" fill="#08061c"/>
  <rect x="746" y="88" width="384" height="372" rx="16" fill="url(#win)"/>
  <clipPath id="awin"><rect x="746" y="88" width="384" height="372" rx="16"/></clipPath>
  <g clip-path="url(#awin)">
    ${stars({ count: 44, w: 1150, h: 280, seed: 501, maxY: 300 })}
    <circle cx="1004" cy="192" r="62" fill="#ffe7a8"/>
    <circle cx="978" cy="176" r="62" fill="#190d48" opacity=".9"/>
    ${skyline({ x: 730, base: 462, width: 430, minH: 40, maxH: 150, color: "#130b3a", win: C.cyan, seed: 502, winOpacity: 0.9 })}
    ${skyline({ x: 720, base: 472, width: 450, minH: 20, maxH: 82, color: "#0b0724", win: C.pink, seed: 503, winOpacity: 0.95 })}
    <rect x="746" y="446" width="384" height="20" fill="#090620"/>
    <g opacity=".5">
      <rect x="760" y="474" width="310" height="3" rx="1.5" fill="${C.pink}"/>
      <rect x="820" y="490" width="190" height="3" rx="1.5" fill="${C.cyan}"/>
      <rect x="780" y="506" width="250" height="3" rx="1.5" fill="${C.pink}" opacity=".6"/>
    </g>
  </g>
  <rect x="730" y="72" width="416" height="404" rx="26" fill="none" stroke="${C.violet2}" stroke-width="4" opacity=".55"/>
  <line x1="938" y1="88" x2="938" y2="460" stroke="#08061c" stroke-width="12"/>
  <line x1="746" y1="274" x2="1130" y2="274" stroke="#08061c" stroke-width="10"/>
  <!-- moon reflection + pink glow -->
  <ellipse cx="330" cy="560" rx="420" ry="260" fill="url(#pinkglow)"/>
  <!-- desk -->
  <rect y="590" width="1200" height="210" fill="url(#desk)"/>
  <rect y="586" width="1200" height="12" fill="#3c247f"/>
  <rect y="586" width="1200" height="4" fill="${C.cyan}" opacity=".5"/>
  <!-- operator left -->
  ${operator({ x: 304, y: 206, s: 2.04, uid: "opah", bodyA: "#3a1f86", bodyB: "#120b30", rim: C.cyan, rimB: C.pink })}
  <!-- laptop in front -->
  <g transform="translate(438 586)">
    <path d="M0 0 L28 -118 L208 -118 L240 0 Z" fill="#0d0a25" stroke="${C.cyan}" stroke-width="4"/>
    <path d="M20 -12 L42 -104 L194 -104 L218 -12 Z" fill="#16123f"/>
    ${[0, 1, 2].map((i) => `<rect x="${58 + i * 42}" y="${-92 + i * 16}" width="${96 - i * 14}" height="8" rx="4" fill="${[C.pink, C.cyan, C.cream][i]}" opacity="${0.9 - i * 0.15}"/>`).join("")}
    <rect x="-20" y="0" width="280" height="16" rx="8" fill="#241b5e"/>
  </g>
  <!-- desk lamp -->
  <ellipse cx="684" cy="500" rx="170" ry="130" fill="url(#lamp)" opacity=".7"/>
  <g transform="translate(680 512)">
    <rect x="-7" y="-10" width="14" height="92" rx="7" fill="#2b1b63"/>
    <ellipse cy="84" rx="46" ry="10" fill="#1b1145"/>
    <path d="M-8 -12 L28 -108 L68 -96 L26 -4 Z" fill="#33206f"/>
    <path d="M28 -108 L68 -96 L48 -76 Z" fill="${C.cyan}"/>
    <circle cx="44" cy="-76" r="10" fill="${C.cream}"/>
  </g>
  <!-- mug -->
  <g transform="translate(728 616)">
    <rect width="58" height="64" rx="9" fill="${C.pink}"/>
    <path d="M58 14 C82 14 82 46 58 46" fill="none" stroke="${C.pink}" stroke-width="9"/>
    <path d="M16 20 C12 8 22 4 18 -6 M34 20 C30 8 40 4 36 -6" fill="none" stroke="${C.cream}" stroke-width="4" stroke-linecap="round" opacity=".55"/>
  </g>
  <!-- sound waveform across lower right -->
  <g opacity=".7" transform="translate(860 660)">
    ${Array.from({ length: 26 }, (_, i) => {
      const h = 14 + Math.abs(Math.sin(i * 1.37) * 48) + (i % 5 === 0 ? 28 : 0);
      return `<rect x="${i * 12}" y="${-h / 2}" width="6" height="${h.toFixed(1)}" rx="3" fill="${i % 4 === 0 ? C.yellow : i % 3 === 0 ? C.pink : C.cyan}" opacity="${(0.35 + (i % 4) * 0.15).toFixed(2)}"/>`;
    }).join("")}
  </g>
  <rect width="1200" height="800" fill="url(#dots)" opacity=".22"/>
  <rect width="1200" height="800" fill="url(#vig)"/>
  ${sparkles([[610, 82, 1.0, C.yellow, 0.85], [1136, 76, 0.9, C.pink, 0.85], [682, 190, 0.7, C.cream, 0.7]])}
  </svg>`;
}

function wideCasefile() {
  const cols = [70, 214, 358, 502];
  const cards = [
    [C.pink, C.cream, "#2a1a66", C.cyan, C.yellow],
    [C.cyan, "#2a1a66", C.pink, C.cyan, C.cream],
    [C.yellow, C.pink, C.cyan, "#2a1a66", C.pink],
    [C.cream, C.cyan, C.pink, C.yellow, "#2a1a66"],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" preserveAspectRatio="xMidYMid slice">
  <defs>
    ${grad("wall", [[0, "#1b0f4c"], [0.5, "#120a34"], [1, "#090619"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("glow", [[0, C.pink, 0.38], [0.55, C.violet, 0.18], [1, C.violet, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${grad("glowc", [[0, C.cyan, 0.32], [1, C.cyan, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${grad("desk", [[0, "#251356"], [1, "#0b0720"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${dots("dots", C.cream, 11, 1.4, 0.14)}
    ${grad("vig", [[0.54, "#05030f", 0], [1, "#05030f", 0.78]], "radial", 'cx=".46" cy=".46" r=".78"')}
  </defs>
  <rect width="1200" height="800" fill="url(#wall)"/>
  <circle cx="330" cy="330" r="420" fill="url(#glow)"/>
  <circle cx="920" cy="360" r="390" fill="url(#glowc)"/>
  <g opacity=".25" stroke="${C.violet2}" stroke-width="1.5">
    ${Array.from({ length: 8 }, (_, i) => `<line x1="${i * 172}" y1="0" x2="${i * 172}" y2="600"/>`).join("")}
    ${Array.from({ length: 5 }, (_, i) => `<line x1="0" y1="${i * 140}" x2="1200" y2="${i * 140}"/>`).join("")}
  </g>
  <!-- dashboard header -->
  <rect x="52" y="72" width="592" height="62" rx="16" fill="#181043" stroke="${C.violet2}" stroke-width="2.5" opacity=".95"/>
  <circle cx="86" cy="103" r="10" fill="${C.pink}"/><circle cx="114" cy="103" r="10" fill="${C.yellow}"/><circle cx="142" cy="103" r="10" fill="${C.cyan}"/>
  <rect x="176" y="94" width="132" height="10" rx="5" fill="${C.cream}" opacity=".8"/>
  <rect x="176" y="112" width="84" height="7" rx="3.5" fill="${C.cream}" opacity=".35"/>
  <rect x="500" y="88" width="118" height="30" rx="15" fill="${C.pink}"/>
  <rect x="520" y="99" width="78" height="8" rx="4" fill="${C.navy}" opacity=".75"/>
  <!-- ticket columns -->
  ${cols.map((cx, ci) => `<g transform="translate(${cx} 154)">
    <rect x="0" y="0" width="128" height="40" rx="12" fill="#1f1452"/>
    <circle cx="22" cy="20" r="7" fill="${[C.pink, C.cyan, C.yellow, C.pink][ci]}"/>
    <rect x="38" y="14" width="58" height="8" rx="4" fill="${C.cream}" opacity=".7"/>
    <rect x="102" y="14" width="16" height="8" rx="4" fill="${C.cream}" opacity=".3"/>
    ${cards[ci].map((fill, ri) => {
      const y = 56 + ri * 92;
      const ink = fill === C.cream || fill === C.yellow ? "#1a1044" : "#fff4e8";
      return `<g transform="translate(0 ${y})">
        <rect width="128" height="78" rx="14" fill="${fill}"/>
        <circle cx="22" cy="24" r="10" fill="${ink}" opacity=".9"/>
        ${ri % 2 === 0 ? check(22, 24, 0.38, fill === C.cream || fill === C.yellow ? C.cream : C.navy, 8) : ""}
        <rect x="42" y="16" width="66" height="8" rx="4" fill="${ink}" opacity=".8"/>
        <rect x="42" y="31" width="46" height="6" rx="3" fill="${ink}" opacity=".4"/>
        <rect x="16" y="54" width="72" height="6" rx="3" fill="${ink}" opacity=".33"/>
        <circle cx="106" cy="60" r="7" fill="${ink}" opacity=".3"/>
      </g>`;
    }).join("")}
  </g>`).join("")}
  <!-- connecting lines -->
  <g fill="none" stroke="${C.cyan}" stroke-width="3" stroke-dasharray="7 9" opacity=".55">
    <path d="M620 480 C690 480 700 400 770 400"/>
    <path d="M590 220 C660 220 680 300 740 310"/>
    <path d="M620 600 C710 600 740 620 800 600"/>
  </g>
  <!-- check badge near operator -->
  <g transform="translate(1090 178)">
    <circle r="58" fill="${C.pink}"/>
    <circle r="68" fill="none" stroke="${C.pink}" stroke-width="3" opacity=".45" stroke-dasharray="5 9"/>
    ${check(0, 0, 1.35, C.navy, 10)}
  </g>
  <!-- desk -->
  <rect y="596" width="1200" height="204" fill="url(#desk)"/>
  <rect y="592" width="1200" height="12" fill="#3c247f"/>
  <rect y="592" width="1200" height="4" fill="${C.pink}" opacity=".55"/>
  <!-- operator right -->
  ${operator({ x: 930, y: 174, s: 2.32, uid: "opwc", bodyA: "#5a1b78", bodyB: "#1a0a3a", rim: C.pink, rimB: C.cyan })}
  <!-- keyboard + mug in foreground -->
  <g transform="translate(650 636) rotate(-3)">
    <rect width="236" height="64" rx="14" fill="#1b1148"/>
    ${[0, 1, 2].map((r) => Array.from({ length: 8 }, (_, c) => `<rect x="${16 + c * 26}" y="${13 + r * 15}" width="18" height="9" rx="3" fill="${(r + c) % 5 === 0 ? C.pink : C.cream}" opacity="${(r + c) % 5 === 0 ? 0.8 : 0.25}"/>`).join("")).join("")}
  </g>
  <g transform="translate(1094 626)">
    <rect width="58" height="66" rx="9" fill="${C.cyan}"/>
    <path d="M58 14 C82 14 82 48 58 48" fill="none" stroke="${C.cyan}" stroke-width="9"/>
  </g>
  <rect width="1200" height="800" fill="url(#dots)" opacity=".22"/>
  <rect width="1200" height="800" fill="url(#vig)"/>
  ${sparkles([[660, 86, 1.0, C.yellow, 0.85], [1140, 92, 0.9, C.cyan, 0.85], [690, 720, 0.7, C.pink, 0.8]])}
  </svg>`;
}

function wideOffclock() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" preserveAspectRatio="xMidYMid slice">
  <defs>
    ${grad("bg", [[0, "#2a1158"], [0.4, "#7c1e82"], [0.75, "#e8486c"], [1, "#ffa24f"]], "linear", 'x1="0" y1="0" x2="0.2" y2="1"')}
    ${grad("board", [[0, "#0f1838"], [1, "#131035"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("desk", [[0, "#2a1558"], [1, "#0c0722"]], "linear", 'x1="0" y1="0" x2="0" y2="1"')}
    ${grad("lamp", [[0, C.yellow, 0.5], [1, C.yellow, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cream, 11, 1.4, 0.16)}
    ${grad("vig", [[0.52, "#05030f", 0], [1, "#05030f", 0.8]], "radial", 'cx=".46" cy=".46" r=".78"')}
  </defs>
  <rect width="1200" height="800" fill="url(#bg)"/>
  <g opacity=".42">
    <path d="M0 250 C170 216 320 226 480 250 C620 270 740 260 900 236 C1020 218 1110 226 1200 240 L1200 270 C1040 290 880 292 720 282 C520 270 300 292 0 278 Z" fill="#ffb49a"/>
  </g>
  ${stars({ count: 20, w: 1200, h: 200, seed: 601, maxY: 190 })}
  <!-- workshop board right -->
  <g transform="translate(700 92)">
    <rect width="442" height="392" rx="24" fill="url(#board)" stroke="#5a3bb8" stroke-width="5"/>
    <rect x="18" y="18" width="406" height="356" rx="14" fill="none" stroke="${C.cream}" stroke-width="2" opacity=".14"/>
    <!-- nodes -->
    <g fill="none" stroke="${C.cyan}" stroke-width="4" stroke-dasharray="8 8" opacity=".8">
      <path d="M112 116 C174 116 176 196 238 196"/>
      <path d="M112 286 C174 286 176 210 238 210"/>
      <path d="M300 202 C336 202 340 130 372 130"/>
      <path d="M300 202 C336 202 340 280 372 280"/>
    </g>
    <g>
      <circle cx="92" cy="116" r="44" fill="${C.pink}"/>
      ${headsetIcon(92, 112, 0.42, C.navy, C.cream, 11)}
      <circle cx="92" cy="286" r="44" fill="${C.yellow}"/>
      <path d="M74 286 L88 300 L112 272" fill="none" stroke="${C.navy}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="264" cy="202" r="52" fill="${C.cyan}"/>
      <path d="M244 202 L258 216 L286 186" fill="none" stroke="${C.navy}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="382" cy="130" r="34" fill="#2a1b6a" stroke="${C.cream}" stroke-width="3"/>
      <rect x="366" y="118" width="32" height="24" rx="4" fill="none" stroke="${C.cream}" stroke-width="3"/>
      <line x1="374" y1="130" x2="390" y2="130" stroke="${C.cream}" stroke-width="3"/>
      <circle cx="382" cy="280" r="34" fill="#2a1b6a" stroke="${C.cream}" stroke-width="3"/>
      <path d="M368 282 L379 293 L398 270" fill="none" stroke="${C.cream}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${sparkles([[338, 76, 0.8, C.yellow, 0.9], [56, 202, 0.55, C.cream, 0.8], [396, 204, 0.6, C.pink, 0.9]])}
  </g>
  <!-- desk -->
  <rect y="590" width="1200" height="210" fill="url(#desk)"/>
  <rect y="586" width="1200" height="12" fill="#40247f"/>
  <rect y="586" width="1200" height="4" fill="${C.yellow}" opacity=".55"/>
  <!-- operator left, headset off -->
  <ellipse cx="300" cy="560" rx="360" ry="250" fill="url(#lamp)" opacity=".55"/>
  ${operator({ x: 304, y: 192, s: 2.08, uid: "opof", bodyA: "#b1482a", bodyB: "#4a1838", rim: C.yellow, rimB: C.cyan, headset: false })}
  <!-- open book in front -->
  <g transform="translate(180 600) rotate(-4)">
    <path d="M0 0 C70 -26 142 -24 196 0 L196 124 C142 100 70 100 0 124 Z" fill="${C.cream}"/>
    <path d="M196 0 C250 -24 322 -26 392 0 L392 124 C322 100 250 100 196 124 Z" fill="#ffe8cc"/>
    <path d="M196 0 L196 124" stroke="#d8b99b" stroke-width="5"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M24 ${24 + i * 20} C74 ${10 + i * 20} 120 ${12 + i * 20} 168 ${26 + i * 20}" fill="none" stroke="#2a1b55" stroke-width="5" stroke-linecap="round" opacity="${0.65 - i * 0.12}"/>`).join("")}
    ${[0, 1, 2, 3].map((i) => `<path d="M224 ${26 + i * 20} C272 ${12 + i * 20} 318 ${10 + i * 20} 368 ${24 + i * 20}" fill="none" stroke="#2a1b55" stroke-width="5" stroke-linecap="round" opacity="${0.65 - i * 0.12}"/>`).join("")}
    <path d="M330 104 L330 138 L342 128 L354 138 L354 104 Z" fill="${C.pink}"/>
  </g>
  <!-- desk lamp -->
  <g transform="translate(640 514)">
    <ellipse cx="0" cy="0" rx="150" ry="120" fill="url(#lamp)" opacity=".55"/>
    <rect x="-7" y="-4" width="14" height="84" rx="7" fill="#2b1b63"/>
    <ellipse cy="80" rx="44" ry="10" fill="#1b1145"/>
    <path d="M-8 -6 L24 -98 L64 -86 L26 2 Z" fill="#33206f"/>
    <path d="M24 -98 L64 -86 L46 -68 Z" fill="${C.yellow}"/>
    <circle cx="40" cy="-68" r="10" fill="${C.cream}"/>
  </g>
  <!-- books + mug on desk -->
  <g transform="translate(704 630)">
    <rect x="0" y="42" width="132" height="20" rx="6" fill="${C.pink}"/>
    <rect x="10" y="24" width="116" height="20" rx="6" fill="${C.yellow}"/>
    <rect x="4" y="6" width="124" height="20" rx="6" fill="${C.cyan}"/>
    <rect x="20" y="12" width="50" height="6" rx="3" fill="${C.navy}" opacity=".45"/>
  </g>
  <!-- floating lightbulb -->
  <g transform="translate(1086 86)">
    <circle r="44" fill="${C.yellow}"/>
    <path d="M0 -24 C-20 -24 -26 -2 -12 12 L-8 20 L8 20 L12 12 C26 -2 20 -24 0 -24 Z" fill="${C.navy}"/>
    <rect x="-7" y="21" width="14" height="6" rx="3" fill="${C.navy}"/>
  </g>
  <rect width="1200" height="800" fill="url(#dots)" opacity=".24"/>
  <rect width="1200" height="800" fill="url(#vig)"/>
  ${sparkles([[586, 110, 1.0, C.cream, 0.85], [1164, 180, 0.8, C.pink, 0.85], [82, 130, 0.8, C.yellow, 0.8]])}
  </svg>`;
}

write("wide-open.svg", wideOpen());
write("wide-afterhours.svg", wideAfterHours());
write("wide-casefile.svg", wideCasefile());
write("wide-offclock.svg", wideOffclock());

/* ------------------------------------------------------------------ */
/* CASE FILE CARDS (800 x 600)                                         */
/* ------------------------------------------------------------------ */

function caseHotline() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    ${grad("bg", [[0, "#160b45"], [0.5, "#5a1b9e"], [1, "#d12a86"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("glow", [[0, C.yellow, 0.72], [0.55, C.pink, 0.3], [1, C.pink, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cream, 11, 1.5, 0.18)}
    ${grad("vig", [[0.55, "#05030f", 0], [1, "#05030f", 0.6]], "radial", 'cx=".5" cy=".46" r=".75"')}
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <circle cx="400" cy="290" r="250" fill="url(#glow)"/>
  ${[88, 132, 180, 232, 286, 342].map((r, i) => `<circle cx="400" cy="296" r="${r}" fill="none" stroke="${i % 2 ? C.cream : C.pink}" stroke-width="${i === 0 ? 5 : 2.5}" opacity="${(0.6 - i * 0.08).toFixed(2)}" ${i > 2 ? 'stroke-dasharray="10 12"' : ""}/>`).join("")}
  <rect width="800" height="600" fill="url(#dots)" opacity=".4"/>
  ${stars({ count: 26, w: 800, h: 300, seed: 701 })}
  <!-- phone badge left top -->
  <g transform="translate(102 128)">
    <circle r="54" fill="${C.yellow}"/>
    <g transform="translate(-27 -27) scale(2.25)">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="${C.navy}"/>
    </g>
    <path d="M70 -10 C86 -24 104 -24 118 -12" fill="none" stroke="${C.cream}" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path d="M74 12 C88 0 102 0 112 8" fill="none" stroke="${C.cream}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
  </g>
  <!-- ticket right top -->
  ${ticket(696, 150, 180, 82, 8, C.cream, "#2a1558", "ht", C.orange)}
  <!-- chat right bottom -->
  <g transform="translate(664 414)">
    <rect width="146" height="84" rx="24" fill="${C.cyan}"/>
    <path d="M106 84 L122 108 L84 84 Z" fill="${C.cyan}"/>
    <rect x="26" y="26" width="92" height="9" rx="4.5" fill="${C.navy}" opacity=".8"/>
    <rect x="26" y="46" width="60" height="8" rx="4" fill="${C.navy}" opacity=".4"/>
    <circle cx="114" cy="24" r="13" fill="${C.pink}"/>
  </g>
  <!-- ticket left bottom -->
  <g transform="translate(92 430) rotate(-7)">
    <rect x="-68" y="-46" width="136" height="92" rx="18" fill="${C.pink}"/>
    <circle cx="-34" cy="0" r="22" fill="${C.cream}"/>
    ${check(-34, 0, 0.72, C.navy, 8)}
    <rect x="0" y="-16" width="50" height="10" rx="5" fill="${C.navy}" opacity=".8"/>
    <rect x="0" y="4" width="38" height="7" rx="3.5" fill="${C.navy}" opacity=".4"/>
  </g>
  <!-- desk band -->
  <rect y="512" width="800" height="88" fill="#150a3c" opacity=".82"/>
  <rect y="512" width="800" height="4" fill="${C.pink}" opacity=".45"/>
  <g transform="translate(280 534)">
    <rect width="240" height="40" rx="10" fill="#24135a"/>
    ${Array.from({ length: 10 }, (_, c) => `<rect x="${14 + c * 22}" y="10" width="15" height="8" rx="3" fill="${c % 4 === 0 ? C.pink : C.cream}" opacity="${c % 4 === 0 ? 0.85 : 0.3}"/>`).join("")}
    <rect x="14" y="24" width="150" height="7" rx="3.5" fill="${C.cream}" opacity=".22"/>
  </g>
  ${operator({ x: 400, y: 96, s: 1.6, uid: "oph", bodyA: "#1a2f8a", bodyB: "#0b0d30", rim: C.yellow, rimB: C.cyan })}
  ${sparkles([[60, 260, 0.8, C.yellow, 0.9], [740, 78, 0.7, C.cream, 0.85], [340, 62, 0.55, C.cream, 0.7], [566, 500, 0.6, C.yellow, 0.85]])}
  <rect width="800" height="600" fill="url(#dots)" opacity=".2"/>
  <rect width="800" height="600" fill="url(#vig)"/>
  </svg>`;
}

function caseRollout() {
  const stations = [
    [58, 372, C.cyan, "s1"],
    [305, 392, C.pink, "s2"],
    [552, 372, C.yellow, "s3"],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    ${grad("bg", [[0, "#061e3c"], [0.48, "#1c2a8c"], [1, "#5a1f9a"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("scr", [[0, "#0a0926"], [1, "#17113e"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("glow", [[0, C.cyan, 0.4], [1, C.cyan, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cyan, 11, 1.4, 0.2)}
    ${grad("vig", [[0.55, "#05030f", 0], [1, "#05030f", 0.6]], "radial", 'cx=".5" cy=".46" r=".75"')}
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <circle cx="400" cy="230" r="310" fill="url(#glow)"/>
  <g opacity=".25" stroke="${C.cyan}" stroke-width="1.5">
    ${Array.from({ length: 11 }, (_, i) => `<line x1="400" y1="250" x2="${-250 + i * 130}" y2="600"/>`).join("")}
    ${[330, 380, 440, 510, 590].map((y) => `<line x1="0" y1="${y}" x2="800" y2="${y}"/>`).join("")}
  </g>
  <rect width="800" height="600" fill="url(#dots)" opacity=".35"/>
  <!-- central hub monitor -->
  <g transform="translate(260 62)">
    <rect width="280" height="188" rx="18" fill="#0a0820" stroke="${C.cyan}" stroke-width="5"/>
    <rect x="14" y="14" width="252" height="142" rx="9" fill="url(#scr)"/>
    <rect x="32" y="32" width="104" height="11" rx="5.5" fill="${C.cream}" opacity=".85"/>
    <rect x="32" y="51" width="62" height="7" rx="3.5" fill="${C.pink}" opacity=".85"/>
    <g fill="none" stroke="${C.cyan}" stroke-width="4" stroke-dasharray="6 6" opacity=".85">
      <path d="M72 108 C100 108 100 72 132 72"/>
      <path d="M72 108 C100 108 100 130 132 130"/>
    </g>
    <circle cx="72" cy="108" r="22" fill="${C.yellow}"/>
    <circle cx="152" cy="72" r="18" fill="${C.cyan}"/>${check(152, 72, 0.42, C.navy, 8)}
    <circle cx="152" cy="130" r="18" fill="${C.pink}"/>${check(152, 130, 0.42, C.cream, 8)}
    <rect x="190" y="62" width="58" height="9" rx="4.5" fill="${C.cream}" opacity=".6"/>
    <rect x="190" y="82" width="42" height="8" rx="4" fill="${C.cream}" opacity=".3"/>
    <rect x="190" y="112" width="58" height="10" rx="5" fill="${C.cyan}" opacity=".8"/>
    <circle cx="232" cy="36" r="6" fill="${C.pink}"/><circle cx="214" cy="36" r="6" fill="${C.yellow}"/>
    <rect x="112" y="188" width="56" height="30" fill="#0a0820"/>
    <rect x="74" y="218" width="132" height="12" rx="6" fill="#0a0820"/>
  </g>
  <g transform="translate(586 92)">
    <circle r="46" fill="${C.yellow}"/>
    <circle r="56" fill="none" stroke="${C.yellow}" stroke-width="3" stroke-dasharray="5 8" opacity=".55"/>
    ${check(0, 0, 1.05, C.navy, 9)}
  </g>
  <g transform="translate(118 108)">
    <rect x="-58" y="-44" width="116" height="88" rx="22" fill="${C.pink}"/>
    <rect x="-34" y="-16" width="68" height="9" rx="4.5" fill="${C.navy}" opacity=".8"/>
    <rect x="-34" y="4" width="42" height="8" rx="4" fill="${C.navy}" opacity=".4"/>
    <path d="M-34 44 L-24 28 L-44 28 Z" fill="${C.pink}"/>
  </g>
  <!-- connectors to stations -->
  <g fill="none" stroke="${C.cream}" stroke-width="3.5" stroke-dasharray="7 9" opacity=".55">
    <path d="M320 292 C250 320 170 330 152 372"/>
    <path d="M400 310 L400 392"/>
    <path d="M480 292 C550 320 630 330 648 372"/>
  </g>
  <!-- workstation cards -->
  ${stations.map(([x, y, accent, uid], i) => `<g transform="translate(${x} ${y})">
    <rect width="190" height="${i === 1 ? 166 : 180}" rx="20" fill="#130d3d" stroke="${accent}" stroke-width="3.5"/>
    <rect x="18" y="18" width="154" height="86" rx="10" fill="url(#scr)" stroke="${accent}" stroke-width="2.5"/>
    <rect x="38" y="36" width="62" height="8" rx="4" fill="${C.cream}" opacity=".7"/>
    <rect x="38" y="52" width="92" height="6" rx="3" fill="${C.cream}" opacity=".3"/>
    <rect x="38" y="74" width="48" height="8" rx="4" fill="${accent}"/>
    <circle cx="144" cy="34" r="13" fill="${accent}"/>${check(144, 34, 0.32, C.navy, 9)}
    <rect x="80" y="104" width="30" height="14" fill="#130d3d"/>
    <rect x="62" y="118" width="66" height="8" rx="4" fill="#2a1b6a"/>
    <rect x="18" y="140" width="154" height="8" rx="4" fill="${C.cream}" opacity=".15"/>
    <rect x="18" y="140" width="${[112, 88, 132][i]}" height="8" rx="4" fill="${accent}" opacity=".9"/>
    ${i === 1 ? "" : `<circle cx="26" cy="164" r="5" fill="${accent}"/><rect x="38" y="160" width="64" height="7" rx="3.5" fill="${C.cream}" opacity=".35"/>`}
  </g>`).join("")}
  ${sparkles([[58, 78, 0.75, C.cream, 0.85], [742, 496, 0.65, C.yellow, 0.85], [760, 288, 0.55, C.pink, 0.8]])}
  <rect width="800" height="600" fill="url(#vig)"/>
  </svg>`;
}

function caseEscalation() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    ${grad("bg", [[0, "#130b3a"], [0.5, "#4b1b7c"], [1, "#c92c76"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("glow", [[0, C.yellow, 0.55], [0.5, C.pink, 0.25], [1, C.pink, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cream, 11, 1.4, 0.16)}
    ${grad("vig", [[0.55, "#05030f", 0], [1, "#05030f", 0.62]], "radial", 'cx=".5" cy=".46" r=".75"')}
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <g opacity=".2" stroke="${C.cream}" stroke-width="1.5">
    ${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 64}" y1="0" x2="${i * 64}" y2="600"/>`).join("")}
    ${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${i * 64}" x2="800" y2="${i * 64}"/>`).join("")}
  </g>
  <rect width="800" height="600" fill="url(#dots)" opacity=".32"/>
  ${stars({ count: 24, w: 800, h: 300, seed: 801 })}
  <circle cx="400" cy="310" r="250" fill="url(#glow)"/>
  <circle cx="400" cy="316" r="176" fill="none" stroke="${C.yellow}" stroke-width="4" stroke-dasharray="10 12" opacity=".55"/>
  <circle cx="400" cy="316" r="206" fill="none" stroke="${C.pink}" stroke-width="2.5" opacity=".35"/>
  <!-- routes -->
  <g fill="none" stroke="${C.cream}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 12" opacity=".75">
    <path d="M118 138 C210 160 240 220 300 270"/>
    <path d="M686 122 C600 152 560 220 508 268"/>
    <path d="M122 454 C220 432 250 384 300 346"/>
    <path d="M678 458 C590 438 554 388 504 346"/>
  </g>
  <g fill="${C.yellow}">
    ${[[122, 144], [682, 128], [126, 450], [674, 454]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${C.yellow}" stroke="${C.navy}" stroke-width="4"/>`).join("")}
  </g>
  <!-- top-left location bubble -->
  <g transform="translate(112 126)">
    <path d="M-42 44 L-28 72 L-8 44 Z" fill="${C.pink}"/>
    <rect x="-66" y="-46" width="132" height="92" rx="26" fill="${C.pink}"/>
    <g transform="translate(-26 -18)">
      <path d="M0 0 L44 0 L50 16 L-6 16 Z" fill="${C.navy}"/>
      <rect x="0" y="18" width="44" height="24" fill="${C.cream}"/>
      <rect x="8" y="25" width="10" height="17" fill="${C.navy}" opacity=".65"/>
      <rect x="26" y="25" width="10" height="17" fill="${C.navy}" opacity=".65"/>
      <rect x="-4" y="16" width="12" height="5" fill="${C.pink}"/>
      <rect x="36" y="16" width="10" height="5" fill="${C.pink}"/>
    </g>
  </g>
  <!-- top-right chat bubble -->
  <g transform="translate(688 124)">
    <path d="M34 44 L46 72 L14 44 Z" fill="${C.cyan}"/>
    <rect x="-62" y="-44" width="124" height="88" rx="26" fill="${C.cyan}"/>
    <circle cx="-26" cy="-2" r="7" fill="${C.navy}"/><circle cx="0" cy="-2" r="7" fill="${C.navy}"/><circle cx="26" cy="-2" r="7" fill="${C.navy}"/>
  </g>
  <!-- bottom-left alert bubble -->
  <g transform="translate(122 448)">
    <path d="M-34 -42 L-48 -70 L-12 -42 Z" fill="${C.yellow}"/>
    <rect x="-62" y="-42" width="124" height="84" rx="24" fill="${C.yellow}"/>
    <rect x="-8" y="-26" width="16" height="38" rx="8" fill="${C.navy}"/>
    <circle cx="0" cy="24" r="8" fill="${C.navy}"/>
  </g>
  <!-- bottom-right check bubble -->
  <g transform="translate(678 454)">
    <path d="M-34 -42 L-48 -70 L-12 -42 Z" fill="${C.cream}"/>
    <rect x="-62" y="-42" width="124" height="84" rx="24" fill="${C.cream}"/>
    <circle cx="0" cy="0" r="26" fill="${C.pink}"/>
    ${check(0, 0, 0.8, C.navy, 9)}
  </g>
  <!-- operator hub -->
  <ellipse cx="400" cy="506" rx="190" ry="62" fill="#140a3a" opacity=".9"/>
  ${operator({ x: 400, y: 142, s: 1.42, uid: "ope", bodyA: "#8a2c66", bodyB: "#260e4b", rim: C.yellow, rimB: C.cyan })}
  <!-- badge -->
  <g transform="translate(512 142)">
    <circle r="30" fill="${C.pink}"/>
    <path d="M-12 0 L-3 10 L13 -10" fill="none" stroke="${C.navy}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${sparkles([[60, 290, 0.7, C.yellow, 0.9], [744, 300, 0.6, C.cream, 0.85], [306, 90, 0.55, C.cream, 0.75]])}
  <rect width="800" height="600" fill="url(#vig)"/>
  </svg>`;
}

write("case-hotline.svg", caseHotline());
write("case-rollout.svg", caseRollout());
write("case-escalation.svg", caseEscalation());

/* ------------------------------------------------------------------ */
/* FIELD NOTE COVERS (800 x 500)                                       */
/* ------------------------------------------------------------------ */

function coverPhone() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500" preserveAspectRatio="xMidYMid slice">
  <defs>
    ${grad("bg", [[0, "#260f5c"], [0.5, "#a4219a"], [1, "#ff3fa4"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("glow", [[0, C.yellow, 0.62], [0.55, C.pink, 0.25], [1, C.pink, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cream, 11, 1.5, 0.18)}
    ${grad("vig", [[0.55, "#05030f", 0], [1, "#05030f", 0.55]], "radial", 'cx=".5" cy=".46" r=".75"')}
  </defs>
  <rect width="800" height="500" fill="url(#bg)"/>
  ${stars({ count: 22, w: 800, h: 300, seed: 901, maxY: 300 })}
  <circle cx="420" cy="250" r="260" fill="url(#glow)"/>
  ${[92, 136, 184, 234, 286].map((r, i) => `<circle cx="430" cy="248" r="${r}" fill="none" stroke="${i % 2 ? C.cream : C.pink}" stroke-width="${i === 0 ? 5 : 2.5}" opacity="${(0.62 - i * 0.09).toFixed(2)}" ${i > 1 ? 'stroke-dasharray="10 12"' : ""}/>`).join("")}
  <rect width="800" height="500" fill="url(#dots)" opacity=".38"/>
  <!-- phone badge -->
  <g transform="translate(430 246)">
    <circle r="104" fill="${C.cream}"/>
    <circle r="104" fill="none" stroke="${C.navy}" stroke-width="6" opacity=".12"/>
    <g transform="translate(-50 -50) scale(4.15)">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="${C.navy}"/>
    </g>
    <path d="M84 -66 C112 -84 138 -78 156 -56" fill="none" stroke="${C.yellow}" stroke-width="8" stroke-linecap="round"/>
    <path d="M96 -32 C112 -42 128 -38 138 -24" fill="none" stroke="${C.yellow}" stroke-width="6" stroke-linecap="round" opacity=".7"/>
    <circle cx="96" cy="90" r="26" fill="${C.pink}"/>
    <path d="M84 90 L93 99 L110 80" fill="none" stroke="${C.cream}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <!-- ticket chip left -->
  <g transform="translate(112 128) rotate(-10)">
    <rect x="-58" y="-34" width="116" height="68" rx="16" fill="${C.yellow}"/>
    <circle cx="-24" cy="0" r="15" fill="${C.cream}"/>
    ${check(-24, 0, 0.5, C.navy, 8)}
    <rect x="0" y="-11" width="42" height="8" rx="4" fill="${C.navy}" opacity=".8"/>
    <rect x="0" y="5" width="28" height="6" rx="3" fill="${C.navy}" opacity=".4"/>
  </g>
  <!-- chat chip right bottom -->
  <g transform="translate(636 372) rotate(8)">
    <rect x="-64" y="-36" width="128" height="72" rx="22" fill="${C.cyan}"/>
    <path d="M-32 36 L-44 58 L-12 36 Z" fill="${C.cyan}"/>
    <circle cx="-26" cy="-2" r="7" fill="${C.navy}"/><circle cx="0" cy="-2" r="7" fill="${C.navy}"/><circle cx="26" cy="-2" r="7" fill="${C.navy}"/>
  </g>
  <!-- small sparkles / accents -->
  <g transform="translate(160 392)"><circle r="16" fill="${C.pink}"/><circle r="5" fill="${C.cream}"/></g>
  ${sparkles([[86, 70, 1.1, C.cream, 0.9], [720, 96, 1.0, C.yellow, 0.9], [694, 246, 0.7, C.cream, 0.8], [246, 70, 0.7, C.yellow, 0.85]])}
  <rect width="800" height="500" fill="url(#vig)"/>
  </svg>`;
}

function coverCalm() {
  const bars = Array.from({ length: 42 }, (_, i) => {
    const amp = Math.max(0, 1 - i / 28);
    const base = 150 * amp;
    const h = i > 30 ? 8 : 10 + base * (0.35 + 0.55 * Math.abs(Math.sin(i * 1.27 + 0.4)));
    return { h, x: 62 + i * 16.2, i };
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500" preserveAspectRatio="xMidYMid slice">
  <defs>
    ${grad("bg", [[0, "#061a3d"], [0.48, "#1d2a8e"], [1, "#5b2bff"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("glow", [[0, C.cyan, 0.48], [0.55, C.violet, 0.2], [1, C.violet, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cyan, 11, 1.4, 0.2)}
    ${grad("vig", [[0.55, "#05030f", 0], [1, "#05030f", 0.58]], "radial", 'cx=".5" cy=".46" r=".75"')}
  </defs>
  <rect width="800" height="500" fill="url(#bg)"/>
  ${stars({ count: 18, w: 800, h: 260, seed: 911, maxY: 260 })}
  <circle cx="420" cy="250" r="270" fill="url(#glow)"/>
  <g opacity=".25" stroke="${C.cyan}" stroke-width="1.5">
    ${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="500"/>`).join("")}
    ${Array.from({ length: 6 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="800" y2="${i * 100}"/>`).join("")}
  </g>
  <rect width="800" height="500" fill="url(#dots)" opacity=".35"/>
  <!-- concentric calm rings -->
  <circle cx="650" cy="118" r="74" fill="none" stroke="${C.pink}" stroke-width="3" opacity=".55" stroke-dasharray="9 11"/>
  <circle cx="650" cy="118" r="46" fill="${C.yellow}"/>
  <path d="M632 118 C638 102 656 102 662 118 C656 130 638 130 632 118 Z" fill="none" stroke="${C.navy}" stroke-width="5" stroke-linecap="round" opacity=".35"/>
  <!-- waveform settling into flat line -->
  <g>
    <line x1="42" y1="256" x2="758" y2="256" stroke="${C.cream}" stroke-width="2" opacity=".22"/>
    ${bars.map(({ h, x, i }) => {
      const color = i < 14 ? C.pink : i < 30 ? C.cyan : C.yellow;
      return `<rect x="${x.toFixed(1)}" y="${(256 - h / 2).toFixed(1)}" width="8" height="${h.toFixed(1)}" rx="4" fill="${color}" opacity="${(i > 3 ? 0.92 : 0.55).toFixed(2)}"/>`;
    }).join("")}
  </g>
  <path d="M58 256 C160 256 200 220 286 220 C346 220 372 256 430 256 C520 256 590 256 742 256" fill="none" stroke="${C.cream}" stroke-width="3" opacity=".4" stroke-dasharray="4 10" stroke-linecap="round"/>
  <!-- calm badges -->
  <g transform="translate(118 112) rotate(-8)">
    <rect x="-56" y="-32" width="112" height="64" rx="18" fill="${C.pink}"/>
    <circle cx="-20" cy="0" r="14" fill="${C.cream}"/>${check(-20, 0, 0.46, C.navy, 8)}
    <rect x="4" y="-10" width="38" height="8" rx="4" fill="${C.navy}" opacity=".8"/>
    <rect x="4" y="6" width="24" height="6" rx="3" fill="${C.navy}" opacity=".4"/>
  </g>
  <g transform="translate(696 398) rotate(6)">
    <rect x="-52" y="-30" width="104" height="60" rx="18" fill="${C.cream}"/>
    <circle cx="-18" cy="0" r="12" fill="${C.cyan}"/>
    <rect x="4" y="-9" width="34" height="7" rx="3.5" fill="${C.navy}" opacity=".75"/>
    <rect x="4" y="6" width="22" height="5" rx="2.5" fill="${C.navy}" opacity=".35"/>
  </g>
  ${sparkles([[72, 68, 1.0, C.cream, 0.9], [716, 250, 0.7, C.yellow, 0.85], [226, 356, 0.6, C.cream, 0.7], [486, 92, 0.65, C.cyan, 0.85]])}
  <rect width="800" height="500" fill="url(#vig)"/>
  </svg>`;
}

function coverNote() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500" preserveAspectRatio="xMidYMid slice">
  <defs>
    ${grad("bg", [[0, "#2a0c45"], [0.45, "#c42283"], [0.8, "#ff6a45"], [1, "#ffb347"]], "linear", 'x1="0" y1="0" x2="1" y2="1"')}
    ${grad("glow", [[0, C.yellow, 0.58], [0.55, C.pink, 0.25], [1, C.pink, 0]], "radial", 'cx=".5" cy=".5" r=".5"')}
    ${dots("dots", C.cream, 11, 1.5, 0.18)}
    ${grad("vig", [[0.55, "#05030f", 0], [1, "#05030f", 0.56]], "radial", 'cx=".5" cy=".46" r=".75"')}
  </defs>
  <rect width="800" height="500" fill="url(#bg)"/>
  ${stars({ count: 18, w: 800, h: 280, seed: 921, maxY: 280 })}
  <circle cx="390" cy="250" r="260" fill="url(#glow)"/>
  <g opacity=".24" stroke="${C.cream}" stroke-width="1.5">
    ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 62}" x2="800" y2="${i * 62}"/>`).join("")}
  </g>
  <rect width="800" height="500" fill="url(#dots)" opacity=".32"/>
  <!-- back ticket shadow -->
  <g transform="translate(404 266) rotate(7)">
    <rect x="-148" y="-160" width="296" height="320" rx="22" fill="#1c0b40" opacity=".55"/>
  </g>
  <!-- main ticket -->
  <g transform="translate(382 252) rotate(-6)">
    <rect x="-150" y="-164" width="300" height="328" rx="22" fill="${C.cream}"/>
    <rect x="-150" y="-164" width="300" height="74" rx="22" fill="${C.navy}"/>
    <rect x="-150" y="-112" width="300" height="22" fill="${C.navy}"/>
    <circle cx="-106" cy="-126" r="20" fill="${C.pink}"/>${check(-106, -126, 0.66, C.navy, 8)}
    <rect x="-74" y="-136" width="126" height="12" rx="6" fill="${C.cream}" opacity=".9"/>
    <rect x="-74" y="-114" width="78" height="8" rx="4" fill="${C.cream}" opacity=".45"/>
    <!-- perforation -->
    <line x1="-150" y1="-62" x2="150" y2="-62" stroke="#d9c4b6" stroke-width="4" stroke-dasharray="10 10"/>
    <circle cx="-150" cy="-62" r="12" fill="${C.magenta}"/><circle cx="150" cy="-62" r="12" fill="${C.orange}"/>
    <!-- rows -->
    ${[0, 1, 2, 3].map((i) => `<g transform="translate(-108 ${-34 + i * 42})">
      <circle cx="10" cy="4" r="10" fill="${[C.cyan, C.pink, C.yellow, C.cyan][i]}"/>
      <rect x="32" y="-6" width="${[138, 112, 152, 94][i]}" height="10" rx="5" fill="${C.navy}" opacity=".82"/>
      <rect x="32" y="12" width="${[86, 128, 72, 108][i]}" height="7" rx="3.5" fill="${C.navy}" opacity=".32"/>
      <rect x="188" y="1" width="22" height="10" rx="5" fill="${[C.cyan, C.yellow, C.pink, C.cyan][i]}" opacity=".9"/>
    </g>`).join("")}
  </g>
  <!-- pencil crossing -->
  <g transform="translate(624 366) rotate(-38)">
    <rect x="-106" y="-18" width="212" height="36" rx="8" fill="${C.yellow}"/>
    <rect x="-106" y="-18" width="212" height="12" rx="6" fill="${C.cream}" opacity=".35"/>
    <path d="M106 -18 L146 0 L106 18 Z" fill="#f0c9a0"/>
    <path d="M132 -6 L146 0 L132 6 Z" fill="${C.navy}"/>
    <rect x="-132" y="-18" width="30" height="36" rx="10" fill="${C.pink}"/>
    <rect x="-124" y="-18" width="8" height="36" fill="${C.navy}" opacity=".35"/>
  </g>
  <!-- floating swatch note -->
  <g transform="translate(122 378) rotate(8)">
    <rect x="-68" y="-40" width="136" height="80" rx="18" fill="${C.yellow}"/>
    <circle cx="-34" cy="0" r="18" fill="${C.navy}"/>${check(-34, 0, 0.6, C.yellow, 8)}
    <rect x="-4" y="-14" width="52" height="9" rx="4.5" fill="${C.navy}" opacity=".8"/>
    <rect x="-4" y="4" width="36" height="7" rx="3.5" fill="${C.navy}" opacity=".4"/>
  </g>
  ${sparkles([[86, 82, 1.1, C.cream, 0.9], [710, 92, 1.0, C.yellow, 0.9], [692, 216, 0.65, C.cream, 0.8], [250, 96, 0.65, C.yellow, 0.85]])}
  <rect width="800" height="500" fill="url(#vig)"/>
  </svg>`;
}

write("note-phone.svg", coverPhone());
write("note-calm.svg", coverCalm());
write("note-note.svg", coverNote());

/* placeholder flag: scene generators are appended below */
const SCENES_BUILT = true;

export { C, grad, dots, stripes, operator, skyline, palm, sun, stars, sparkles, birds, check, ticket, headsetIcon, rng, write, OUT, SCENES_BUILT };
console.log("Art tiles written to", OUT);
