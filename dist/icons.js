const glyphs = {
  sliders: '<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
  book: '<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  atom: '<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
  rocket: '<path d="M9 15 6 12C9 5 14 2 21 3c1 7-2 12-9 15l-3-3ZM6 12l-4 1 4-7 6-1M12 18l-1 4 7-4 1-6M7 17l-4 4m1-5-2 2m6 2-2 2"/><circle cx="15.5" cy="8.5" r="2"/>',

  temple: '<path d="M2 7.5 12 2l10 5.5M3 9h18M4 20h16M2 22h20M6 10v9m4-9v9m4-9v9m4-9v9"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  share: '<path d="M12 16V3m-5 5 5-5 5 5M4 12v7.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V12"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  "chevron-down": '<path d="m5 9 7 7 7-7"/>',
  "chevron-left": '<path d="m15 5-7 7 7 7"/>',
  "chevron-right": '<path d="m9 5 7 7-7 7"/>',
  cross: '<path d="M12 3v18M5 9h14"/>',
  menorah: '<path d="M12 3v17M4 5v4a8 8 0 0 0 16 0V5M7 5v4a5 5 0 0 0 10 0V5M9.5 5v4a2.5 2.5 0 0 0 5 0V5M8 21h8"/>',
  khanda: '<circle cx="12" cy="11" r="5"/><path d="m12 2-2 5 1 8h2l1-8-2-5ZM12 15v7M4 5C0 12 4 18 10 20M20 5c4 7 0 13-6 15M3 4l1 4M21 4l-1 4"/>',
  crescent: '<path d="M19.5 16.5A8.5 8.5 0 0 1 9 4.5 8.5 8.5 0 1 0 19.5 16.5Z"/>',
  more: '<circle cx="4" cy="12" r="1.55" fill="currentColor"/><circle cx="12" cy="12" r="1.55" fill="currentColor"/><circle cx="20" cy="12" r="1.55" fill="currentColor"/>',
  pin: '<path d="M20 9.5c0 5.2-8 12-8 12s-8-6.8-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="9" r="2.1"/>',
  hand: '<path fill="currentColor" stroke-width="1.2" d="M9.9 11.6V6.5a1.4 1.4 0 0 1 2.8 0v4.7l1.1-1.6c.7-.8 2-.4 2.1.7l.1 1 .9-.6c.8-.4 1.9.2 1.9 1.2v.7c1.1-.4 2.2.3 2.2 1.5v3.2c0 2.6-1.7 4.7-4.6 4.7h-2.2c-1.9 0-3.3-1-4.4-2.8l-3.4-5c-.6-1 .5-2.1 1.5-1.5l2 1.5Z"/><path d="M4 6V4m3 2V3m4-.7V1"/>',
  crown: '<path fill="currentColor" stroke-width="1.2" d="m2.4 7.6 5 3 4.6-6 4.6 6 5-3-2.3 10.2H4.7z"/><path d="M5 21h14"/><circle cx="2.5" cy="5.6" r="1" fill="currentColor"/><circle cx="12" cy="2.5" r="1" fill="currentColor"/><circle cx="21.5" cy="5.6" r="1" fill="currentColor"/>',
  lotus: '<path fill="currentColor" stroke-width=".5" d="M12 2c3.8 4.4 4.3 8.6 0 13-4.3-4.4-3.8-8.6 0-13ZM3 7c4.2.2 6.4 2.7 7.3 8.2C5.7 14.8 2.6 11.3 3 7Zm18 0c.4 4.3-2.7 7.8-7.3 8.2C14.6 9.7 16.8 7.2 21 7ZM.8 13c3 0 5 2.6 10 4.4-2.7 4.8-8.3 1.5-10-4.4Zm22.4 0c-1.7 5.9-7.3 9.2-10 4.4 5-1.8 7-4.4 10-4.4Z"/>',
  layers: '<path fill="currentColor" stroke="none" d="m12 1 11.5 5.5L12 12 0.5 6.5zm9.9 8.2 1.6 1.2L12 16 0.5 10.4l1.6-1.2L12 14zm0 4.2 1.6 1.2L12 20.5.5 14.6l1.6-1.2L12 18z"/>',
  laurel: '<path d="M11 21C4 19 2 13 5 5m8 16c7-2 9-8 6-16M9 22l3-2 3 2"/><path fill="currentColor" stroke="none" d="M5 7C5 3 7 2 8 1c1 3 0 5-3 6ZM3 11C1 9 1 6 2 5c2 1 3 4 1 6Zm2 4c-3-1-5-4-4-5 3 0 5 2 4 5Zm3 4c-3 .5-6-1.5-6-3 3-1 5 0 6 3ZM19 7c0-4-2-5-3-6-1 3 0 5 3 6Zm2 4c2-2 2-5 1-6-2 1-3 4-1 6Zm-2 4c3-1 5-4 4-5-3 0-5 2-4 5Zm-3 4c3 .5 6-1.5 6-3-3-1-5 0-6 3Z"/>',
  "yin-yang": '<circle cx="12" cy="12" r="10" fill="#fff"/><path fill="currentColor" stroke="none" d="M12 2A10 10 0 0 1 12 22a5 5 0 0 1 0-10 5 5 0 0 0 0-10Z"/><circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="17" r="1.5" fill="#fff" stroke="none"/>',
  rosette: '<path fill="currentColor" stroke="none" d="m12 0 4.4 5-4.4 4.5L7.6 5Zm12 12-5 4.4-4.5-4.4L19 7.6ZM12 24l-4.4-5 4.4-4.5 4.4 4.5ZM0 12l5-4.4 4.5 4.4L5 16.4Z"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  globe: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M3 8h18M3 16h18"/>',
};

export function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (glyphs[name] ?? glyphs.more) + "</svg>";
}

export function mountIcons(root = document) {
  for (const target of root.querySelectorAll("[data-icon]")) target.innerHTML = icon(target.dataset.icon);
}
