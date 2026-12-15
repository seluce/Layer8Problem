// What a demo page reads from itself: which day, which speed, which history.
export const WEEK = document.body.dataset.day === 'week';
export const URL0 = (() => {
  const p = new URLSearchParams(location.hash.slice(1));
  const hist = p.has('h') ? {} : null;
  if (hist) for (const part of (p.get('h') || '').split(',')) { const [ev, f, w] = part.split(':'); if (ev && f) hist[ev] = [f, Math.max(0, Math.min(3, +w || 0))]; }
  return { day: Math.max(1, Math.min(4, +p.get('d') || 1)), speed: p.get('s'), hist };
})();
export const PAGE_DAY = WEEK ? URL0.day : document.body.dataset.day === 'di' ? 1 : 0;
