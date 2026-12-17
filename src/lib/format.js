// Number helpers used across pages. Keep rounding honest: always round down.
export function compact(n) {
  if (n >= 1e6) {
    const v = Math.floor(n / 1e5) / 10;
    return (v >= 100 ? Math.floor(v) : v) + 'M';
  }
  if (n >= 1e4) return Math.floor(n / 1e3) + 'K';
  if (n >= 1e3) return Math.floor(n / 1e2) / 10 + 'K';
  return String(n);
}
export function full(n) {
  return n.toLocaleString('en-US');
}
export function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
export function networkTotals(stats) {
  const list = Object.values(stats.channels);
  const sum = (k) => list.reduce((a, c) => a + (c[k] || 0), 0);
  const views = sum('periodViews');
  const hours = sum('periodWatchHours');
  return {
    subscribers: sum('subscribers'),
    lifetimeViews: sum('lifetimeViews'),
    videos: sum('videos'),
    periodViews: views,
    periodWatchHours: hours,
    periodWatchMinutes: hours * 60,
    periodSubscribersGained: sum('periodSubscribersGained'),
    monthlyAudience: sum('monthlyAudience'),
    // Best average view duration of any channel, as reported by YouTube Analytics.
    bestViewDurationSeconds: Math.max(...list.map((c) => c.avgViewDurationSeconds || 0)),
  };
}
// 1313 seconds becomes "21:53".
export function clock(seconds) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}
