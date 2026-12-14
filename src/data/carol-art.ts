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
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  sunMoon: '<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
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

/** Holly sprig beside the page title. */
export const HOLLY = `<svg class="art holly" viewBox="0 0 40 32" aria-hidden="true">
  <path fill="var(--holly)" d="M19 19C15 18 12 15 9 13c-1 2-3 2-4 1 1-2 0-4-2-5 2-1 4-2 4-4 2 1 4 1 5-1 1 2 3 3 5 3-1 2 0 4 2 5-2 1-2 4 0 7Z"/>
  <path fill="var(--holly)" d="M21 19c4-1 7-4 10-6 1 2 3 2 4 1-1-2 0-4 2-5-2-1-4-2-4-4-2 1-4 1-5-1-1 2-3 3-5 3 1 2 0 4-2 5 2 1 2 4 0 7Z"/>
  <path d="M19.5 18.5 9 9M20.5 18.5 31 9" stroke="var(--bg)" stroke-width=".8" fill="none" opacity=".5"/>
  <circle cx="16.5" cy="22" r="3.4" fill="var(--berry)"/>
  <circle cx="23.5" cy="22" r="3.4" fill="var(--berry)"/>
  <circle cx="20" cy="27" r="3.4" fill="var(--berry)"/>
  <circle cx="15.4" cy="21" r="1" fill="#fff" opacity=".55"/>
  <circle cx="22.4" cy="21" r="1" fill="#fff" opacity=".55"/>
</svg>`;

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
