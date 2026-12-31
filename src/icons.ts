const icons: Record<string, string> = {
  hanging: `<rect x="10" y="8" width="28" height="22" rx="2"/><path d="M16 30v8M32 30v8M14 38h20"/><circle cx="24" cy="19" r="4"/>`,
  tv: `<rect x="7" y="10" width="34" height="22" rx="2"/><path d="M18 38h12M24 32v6"/>`,
  painting: `<path d="M12 30h16v8H12z"/><path d="M28 32h8v-6H20"/><path d="M20 26V12h8v14"/>`,
  moving: `<path d="M8 30h32v8H8z"/><path d="M12 30V18h10v12M26 22h10v8"/><circle cx="16" cy="40" r="2.5"/><circle cx="32" cy="40" r="2.5"/>`,
  repairs: `<path d="M30 10l8 8-16 16H14v-8z"/><path d="M26 14l8 8"/>`,
  assembly: `<path d="M10 20l14-8 14 8-14 8z"/><path d="M10 20v12l14 8 14-8V20"/><path d="M24 28v12"/>`,
  lights: `<circle cx="24" cy="20" r="9"/><path d="M20 29h8v4h-8zM21 37h6"/><path d="M24 8v3"/>`,
  yard: `<path d="M10 34c6-1 8-6 8-10 4 3 6 3 10 0 0 4 2 9 8 10"/><path d="M24 24V12"/><path d="M18 16c2 2 4 3 6 3s4-1 6-3"/>`,
  seasonal: `<path d="M24 6v6M24 36v6M8 24h6M34 24h6M13 13l4 4M31 31l4 4M35 13l-4 4M17 31l-4 4"/><circle cx="24" cy="24" r="6"/>`,
  honeydo: `<rect x="12" y="8" width="24" height="32" rx="2"/><path d="M18 18h12M18 24h12M18 30h8"/>`,
  check: `<path d="M10 25l9 9 19-20"/>`,
  phone: `<path d="M16 8h6l2 8-4 2a20 20 0 0 0 10 10l2-4 8 2v6c0 2-2 4-4 4C18 36 12 30 12 12c0-2 2-4 4-4z"/>`,
  clock: `<circle cx="24" cy="24" r="14"/><path d="M24 16v9l6 3"/>`,
  home: `<path d="M8 22L24 8l16 14"/><path d="M14 20v18h20V20"/>`,
};

export function iconSvg(name: string, className = "icon"): string {
  const body = icons[name] ?? icons.check;
  return `<svg class="${className}" viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}
