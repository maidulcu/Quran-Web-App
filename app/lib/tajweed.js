// Single source of truth for tajweed colors. Every rule gets a distinct hue
// so they are visually distinguishable. These MUST stay in sync with the
// `.tajweed-*` classes in app/globals.css.
export const TAJWEED_COLORS = {
  madd: { label: 'Madd', color: '#d946ef' },
  ghunnah: { label: 'Ghunnah', color: '#f59e0b' },
  idgham: { label: 'Idgham', color: '#0ea5e9' },
  qalqalah: { label: 'Qalqalah', color: '#ef4444' },
  ikhfa: { label: 'Ikhfa', color: '#10b981' },
  ham: { label: 'Ham Wasl', color: '#8b5cf6' },
  lam: { label: 'Lam Shamsiyya', color: '#14b8a6' },
  pause: { label: 'Pause / Tafkheem', color: '#64748b' },
};

const TAJWEED_RULES = {
  h: { cls: 'tajweed-ham', label: 'Ham Wasl' },
  l: { cls: 'tajweed-lam', label: 'Lam Shamsiyya' },
  n: { cls: 'tajweed-ghunnah', label: 'Ghunnah' },
  m: { cls: 'tajweed-madd', label: 'Madd' },
  p: { cls: 'tajweed-pause', label: 'Pause / Tafkheem' },
};

const TAG_RE = /\[(\w+(?::\d+)?)\[([^\]]*)\]/g;

export function parseTajweedText(text) {
  return text.replace(TAG_RE, (_, tag, content) => {
    const ruleId = tag.includes(':') ? tag.split(':')[0] : tag;
    const rule = TAJWEED_RULES[ruleId];
    const cls = rule ? rule.cls : 'tajweed-default';
    return `<span class="${cls}">${content}</span>`;
  });
}
