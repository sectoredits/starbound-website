// News articles. Each one is a JSON file in src/data/news/, written from a sent
// Kit email (see "News articles from Kit emails" in CLAUDE.md). Newest first.
const files = import.meta.glob('../data/news/*.json', { eager: true });

export const articles = Object.values(files)
  .map((m) => m.default ?? m)
  .filter((a) => a && a.slug && a.title && a.html)
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export const hasNews = articles.length > 0;

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
