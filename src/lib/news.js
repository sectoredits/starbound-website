// News articles. Each one is a JSON file in src/data/news/, written from a sent
// Kit email (see "News articles from Kit emails" in CLAUDE.md). Newest first.
const files = import.meta.glob('../data/news/*.json', { eager: true });

export const articles = Object.values(files)
  .map((m) => m.default ?? m)
  .filter((a) => a && a.slug && a.title && a.html)
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

// Thumbnails are YouTube's own. Where a video has no full-size one, YouTube answers with a tiny grey
// placeholder, so swap to the size that always exists.
export const coverOnload = "if(this.naturalWidth<=120&&this.src.indexOf('maxresdefault')>-1){this.src=this.src.replace('maxresdefault','hqdefault')}";

// Same layout as the newsletter: every h2 or h3 that is a link to a YouTube video gets that video's
// thumbnail above it, linking to the video. Added at build time, so articles never include it.
const videoHeading = /<(h[23])><a href="(https:\/\/(?:www\.youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})[^"]*)"[^>]*>([\s\S]*?)<\/a><\/\1>/g;
export const withThumbnails = (html) =>
  html.replace(videoHeading, (heading, _tag, url, id, title) => {
    const alt = title.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;');
    return `<a class="video-thumb" href="${url}" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="${alt}" width="1280" height="720" loading="lazy" onload="${coverOnload}" onerror="this.parentNode.remove()" /></a>\n${heading}`;
  });

export const hasNews = articles.length > 0;

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
