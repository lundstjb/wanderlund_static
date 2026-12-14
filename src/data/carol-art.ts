// Icons and small illustrations for the /carols/ page, as inline SVG strings
// so the static markup and the client script share one source.
// Interface icons are Lucide (ISC license). The illustrations are original
// drawings that nod to Home Alone and Christmas Vacation without copying them.

const LUCIDE: Record<string, string> = {
  search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  sparkles: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  snowflake: '<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  // Not Lucide: a paint can hanging from a rope, for the Clear setlist button.
  paintCan: '<path d="M12 1v5"/><path d="M7 11a5 5 0 0 1 10 0"/><rect x="6" y="11" width="12" height="10" rx="1.5"/><path d="M6 14h12"/><path d="M9 21v-2.5"/>',
};

export type IconName = keyof typeof LUCIDE;

/** A 24px line icon, hidden from screen readers (its button carries the label). */
export function icon(name: IconName, cls = "i"): string {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LUCIDE[name]}</svg>`;
}

/** A round wreath of leaves with berries and a red bow at the bottom. */
function wreath(): string {
  const leaves: string[] = [];
  for (let n = 0; n < 20; n++) {
    const a = (n / 20) * 360;
    const r = n % 2 ? 9.5 : 14;
    const tilt = n % 2 ? -40 : 40;
    const leaf = `transform="rotate(${a} 20 18) rotate(${tilt} 20 ${18 - r})"`;
    leaves.push(`<ellipse cx="20" cy="${18 - r}" rx="2.4" ry="4.6" ${leaf} fill="var(--holly)"/>`);
    // Every other leaf a shade darker so the ring has some depth.
    if (n % 2) leaves.push(`<ellipse cx="20" cy="${18 - r}" rx="2.4" ry="4.6" ${leaf} fill="#000" opacity=".22"/>`);
  }
  const berries = [40, 130, 205, 300].map((a) => {
    const t = (a * Math.PI) / 180;
    return `<circle cx="${(20 + 12 * Math.sin(t)).toFixed(1)}" cy="${(18 - 12 * Math.cos(t)).toFixed(1)}" r="1.7" fill="var(--berry)"/>`;
  });
  return `<svg class="art wreath" viewBox="0 0 40 40" aria-hidden="true">
  <circle cx="20" cy="18" r="11.8" fill="none" stroke="var(--holly)" stroke-width="6"/>
  <circle cx="20" cy="18" r="11.8" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="6"/>
  ${leaves.join("")}${berries.join("")}
  <path fill="var(--berry)" d="M20 30c-3-3-8-5-9-2s5 4 9 2Zm0 0c3-3 8-5 9-2s-5 4-9 2Z"/>
  <path fill="var(--berry)" d="M19 31l-4 7 3-1 1 2 2-8Zm2 0l4 7-3-1-1 2-2-8Z"/>
  <circle cx="20" cy="30.5" r="2" fill="var(--berry)" stroke="var(--bg)" stroke-width=".6"/>
</svg>`;
}

export const WREATH = wreath();

/** A big brick colonial with every window dark: the house is empty. */
export const EMPTY_HOUSE = `<svg class="art house" viewBox="0 0 200 128" aria-hidden="true">
  <rect x="138" y="14" width="14" height="30" fill="var(--brick-dark)"/>
  <path d="M20 54 100 18l80 36Z" fill="var(--roof)"/>
  <path d="M28 51 100 20l72 31" stroke="var(--snow)" stroke-width="3" fill="none" stroke-linecap="round"/>
  <rect x="30" y="54" width="140" height="66" fill="var(--brick)"/>
  <g fill="var(--window)">
    <rect x="44" y="62" width="18" height="20" rx="1"/><rect x="91" y="62" width="18" height="20" rx="1"/><rect x="138" y="62" width="18" height="20" rx="1"/>
    <rect x="44" y="92" width="18" height="20" rx="1"/><rect x="138" y="92" width="18" height="20" rx="1"/>
  </g>
  <g stroke="var(--brick)" stroke-width="1.5">
    <path d="M53 62v20M44 72h18M100 62v20M91 72h18M147 62v20M138 72h18M53 92v20M44 102h18M147 92v20M138 102h18"/>
  </g>
  <rect x="90" y="88" width="20" height="32" rx="1" fill="var(--door)"/>
  <circle cx="100" cy="98" r="6" fill="none" stroke="var(--holly)" stroke-width="3"/>
  <circle cx="100" cy="104" r="1.6" fill="var(--berry)"/>
  <path d="M36 56q8 6 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0" stroke="var(--wire)" stroke-width="1.2" fill="none"/>
  <g>
    <circle cx="44" cy="59.5" r="2" fill="#E0393E"/><circle cx="60" cy="59.5" r="2" fill="#2FA84F"/><circle cx="76" cy="59.5" r="2" fill="#3B7BEA"/>
    <circle cx="92" cy="59.5" r="2" fill="#F2B84B"/><circle cx="108" cy="59.5" r="2" fill="#F07C2A"/><circle cx="124" cy="59.5" r="2" fill="#E0393E"/>
    <circle cx="140" cy="59.5" r="2" fill="#2FA84F"/><circle cx="156" cy="59.5" r="2" fill="#3B7BEA"/>
  </g>
  <path d="M8 121h184" stroke="var(--snow)" stroke-width="5" stroke-linecap="round"/>
</svg>`;

/** A squirrel peeking out, for searches that find nothing. */
export const SQUIRREL = `<svg class="art squirrel" viewBox="0 0 96 80" aria-hidden="true">
  <path fill="var(--squirrel)" d="M58 70c14 0 26-10 26-26 0-14-8-26-20-30-9-3-16 3-14 10 2 6 10 6 12 12 3 9-4 16-12 18Z" opacity=".85"/>
  <path fill="var(--squirrel)" d="M24 72c-3-8-1-18 6-23-4-4-6-10-3-15 2-4 6-6 10-5l3-6 3 7c5 3 7 9 5 14 7 4 11 12 10 20-1 5-4 8-8 8Z"/>
  <circle cx="35" cy="36" r="2.2" fill="var(--bg)"/>
  <circle cx="35.6" cy="35.4" r=".7" fill="#fff"/>
  <path d="M26 41q2 1 4 0" stroke="var(--bg)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  <path d="M38 58c-3 2-6 2-8 0" stroke="var(--bg)" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".6"/>
  <path d="M4 74h88" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/>
</svg>`;

/** An eggnog mug with a moose face and antler handle, for the end card. */
export const MOOSE_MUG = `<svg class="art moose" viewBox="0 0 120 112" aria-hidden="true">
  <path d="M30 22c-6-4-8-12-6-18M30 22c-8 0-14-4-17-10M30 22c-3-6-1-12 3-15" stroke="var(--antler)" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path d="M74 22c6-4 8-12 6-18M74 22c8 0 14-4 17-10M74 22c3-6 1-12-3-15" stroke="var(--antler)" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path d="M86 46c16-2 22 8 18 20-3 10-12 14-20 12" stroke="var(--antler)" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M22 24h60v64c0 9-7 16-16 16H38c-9 0-16-7-16-16Z" fill="var(--mug)"/>
  <ellipse cx="52" cy="24" rx="30" ry="6" fill="var(--nog)"/>
  <circle cx="40" cy="46" r="3.4" fill="var(--mug-ink)"/>
  <circle cx="64" cy="46" r="3.4" fill="var(--mug-ink)"/>
  <path d="M38 58c0-6 6-8 14-8s14 2 14 8v14c0 8-6 12-14 12s-14-4-14-12Z" fill="var(--snout)"/>
  <ellipse cx="46" cy="70" rx="2.6" ry="3.6" fill="var(--mug-ink)"/>
  <ellipse cx="58" cy="70" rx="2.6" ry="3.6" fill="var(--mug-ink)"/>
  <path d="M46 92q6 4 12 0" stroke="var(--mug-ink)" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`;

/* ---------- Theme patterns (CSS background images) ---------- */

/** Turn rows of "X" and "." into knit-pixel rects. */
function stitches(rows: string[], x0: number, y0: number): string {
  let out = "";
  rows.forEach((row, y) => {
    [...row].forEach((c, x) => { if (c === "X") out += `<rect x="${x0 + x}" y="${y0 + y}" width="1" height="1"/>`; });
  });
  return out;
}

const REINDEER = [
  "X.X......",
  ".X.......",
  "XXX......",
  ".XX......",
  ".XXXXXXX.",
  "..XXXXXX.",
  "..X.X.X.X",
  "..X.X.X.X",
];
const SNOWFLAKE = [
  "X..X..X",
  ".X.X.X.",
  "..XXX..",
  "XXXXXXX",
  "..XXX..",
  ".X.X.X.",
  "X..X..X",
];
const zigzag = (y: number) => {
  let out = "";
  for (let x = 0; x < 24; x++) {
    if (x % 4 === 0) out += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    if (x % 2 === 1) out += `<rect x="${x}" y="${y + 1}" width="1" height="1"/>`;
  }
  return out;
};
const dots = (y: number) => [2, 8, 14, 20].map((x) => `<rect x="${x}" y="${y}" width="1" height="1"/>`).join("");

/** One repeat of a Fair Isle sweater band: zigzags, a reindeer and a snowflake. */
const SWEATER_BAND = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 20" shape-rendering="crispEdges">
<rect width="24" height="20" fill="#B3192E"/>
<g fill="#FFF6E5">${zigzag(0)}${dots(3)}${stitches(REINDEER, 1, 5)}${stitches(SNOWFLAKE, 14, 5)}${dots(14)}${zigzag(17)}</g>
<rect y="19.4" width="24" height=".6" fill="#1E4D33"/>
</svg>`;

/** A faint grid of knit "V" stitches for the sweater background. */
const KNIT = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
<path d="M1 2l5 8 5-8" fill="none" stroke="#FFFFFF" stroke-opacity=".05" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;

const uri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg.replace(/\n/g, ""))}")`;

/** Custom properties that hold the theme pattern images. */
export const PATTERN_CSS = `:root{--img-sweater-band:${uri(SWEATER_BAND)};--img-knit:${uri(KNIT)};}`;

/* ---------- Theme list for the picker ---------- */

export interface ThemeOption {
  id: string;
  name: string;
  /** Label shown in the theme switch. */
  short: string;
  /** Swatch colors: background, accent, text. */
  swatch: [string, string, string];
}

export const THEMES: ThemeOption[] = [
  { id: "candy", name: "Candy Cane", short: "Candy", swatch: ["#FFF8F5", "#C8102E", "#2A1416"] },
  { id: "silver", name: "Silver Bells", short: "Silver", swatch: ["#0E1A2B", "#B9D3EE", "#E8EEF5"] },
  { id: "sweater", name: "Ugly Sweater", short: "Sweater", swatch: ["#1E4D33", "#B3192E", "#FFF6E5"] },
];
