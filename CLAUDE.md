# Starbound HFY website

Static site for starboundhfy.com, built with Astro. Pushing to `main` publishes the site: the `Deploy site` GitHub Action builds it and deploys to GitHub Pages. The custom domain is set in `public/CNAME`.

## Commands
- `npm install`, then `npm run dev` (local preview) or `npm run build` (output in `dist/`).
- Always run `npm run build` before pushing.

## Where content lives
Almost every change is a JSON edit in `src/data/`:
- `site.json`: links (YouTube, Spotify, Apple Podcasts, Patreon, shop), contact emails, the newsletter block and `featuredFilm` (the film promoted near the top of the home page; delete the block to hide the section). The newsletter form only shows once `newsletter.formAction` is set.
- `stats.json`: all numbers shown on the home, channels and sponsors pages.
- `channels.json`: channel names, blurbs, join links and the badge on each card (`badge` text, `badgeStyle` of `live` or `new`).
- `team.json`: narrators (name, playlist, optional `photo` and `line`) and writers. A narrator `photo` is a 400px square JPG in `public/img/narrators/`, made with `python3 scripts/narrator-photo.py <source image> <slug>` so every face is centred, level and the same size (it shows in a circle); narrators without one show their initial. Narrators are ordered most popular first, by views on their playlist. The home page shows the first six.
- `series.json`: original series cards. Each `cover` is a square image in `public/img/series/`.
- `jobs.json`: careers page roles. Set `open` to false to hide a role. A role with a `page` shows as a short card linking to its own page (the writer role is `src/pages/careers/writer.astro`; its Apply buttons use `applyUrl`, and the rate and referral bonus come from `pay` and `referral`). That page also outputs JobPosting markup for Google's job listings, built from the same text: `datePosted` is the day the role went live (change it only if the role is closed and reopened) and `countries` is where Google shows the listing, although the role is open worldwide.
- `membership.json`: join page copy, perks and prices.
- `faq.json`: FAQ groups and answers.

- `news/`: one JSON file per news article (see "News articles from Kit emails" below). The News page, its footer link and its sitemap entry only appear once the first article exists.

Pages are in `src/pages/`, shared pieces in `src/components/`, all styling in `src/styles/global.css`.

Short link for sharing: `starboundhfy.com/updates` forwards to the newsletter sign-up page (`redirects` in `astro.config.mjs`).

## House rules
- Brand spelling is "Starbound". Tagline: "Stories read by humans, not machines."
- No em dashes in copy.
- Never publish revenue figures, member counts or anyone's real name. Team members appear under the public name they are known by.
- Do not show story counts for narrators (it should not read as a competition), and do not describe any channel as paused.
- The main brand name in the header and footer is just "Starbound".
- A platform button (Spotify, Apple Podcasts) only shows when its link in `site.json` is not empty.
- Colours: space #101428, sky #75bcfe, sea #0b69af, land #72b13f, white #efefef.

## Quarterly stats refresh
Do this in the first week of January, April, July and October, or when Ben asks.
1. In YouTube Studio open Analytics for each channel (Starbound HFY, Starbound HFY 2, Starbound Tales) and set the period to 90 days.
2. From Overview copy views, watch time (hours), subscribers gained and total subscribers. From the Content tab copy "Avg. view duration" and store it in seconds as `avgViewDurationSeconds` (the sponsors page shows the highest of the three channels). From the Audience tab copy the monthly audience. From the public channel page copy lifetime views and video count.
3. From the main channel's Audience tab copy age, gender, top geographies, device type, watch behaviour (new, casual, regular), watch time from subscribers and the TV co-view rate.
4. Update `src/data/stats.json`: the numbers, `period.start`, `period.end`, `updated` and `audience.source`.
5. Update `showcase` in `stats.json` (proof points for the sponsorship packages): series and film view counts from the public YouTube pages, the most-watched full-length story (Studio Advanced mode, lifetime, sorted by views; minutes watched is views times average view duration), average percentage viewed, and intro retention from the Content tab.
6. Build, commit and push. Totals and percentages on the pages are calculated from this file.

## News articles from Kit emails
Ben writes the newsletter in Kit. Each sent email becomes a news article at `/news/<slug>/`, so the site keeps gaining fresh pages. A daily scheduled Claude task does this; the same steps apply when Ben asks by hand.

1. Read `news` in `src/data/site.json` and the files in `src/data/news/`.
2. With the Kit connector, list sent emails (`list_broadcasts` with status `completed`). Kit is read only here: never send, schedule, edit or delete anything in it.
3. An email is due when it was sent more than `news.delayHours` hours ago, no article has its `id`, and its id is not in `news.skip`. If it looks like a test (sent to one or two people, a subject like "test") do not post it; add nothing and ask Ben. If nothing is due, stop without changing anything and without messaging Ben.
4. For each due email, oldest first, read the full content (`get_broadcast`) and write the article:
   - Keep Ben's own words and facts. Trim and restructure; never invent news, quotes, dates or numbers. The brand promise is human-written, so this is an edit, not a rewrite from scratch.
   - Remove everything meant only for subscribers: discount codes and subscriber-only offers or links, giveaways for subscribers, "reply to this email", greetings by name, sign-offs, unsubscribe and address lines, Liquid tags (`{{ ... }}`, `{% ... %}`). Where the email promises a subscriber perk, the article may say that subscribers got something extra, without the detail.
   - If something might not be meant for the public (private plans, money, a person's real name), leave it out and tell Ben what was left out.
   - All house rules above apply: no em dashes, public names only, no revenue or member counts, no channel described as paused.
5. SEO for each article:
   - `title`: clear and specific, what happened and to what (a series, story or channel name where there is one). `seoTitle` (optional) when the browser title should differ; keep it under 60 characters (" | Starbound HFY" is added after it).
   - `description`: one or two sentences, 120 to 155 characters, no repeat of the title.
   - `slug`: short, lower case, hyphens, the main words of the title. Never change a slug after publishing.
   - Open with a paragraph that sums up the news. Use `<h2>` subheadings for separate items. Do not repeat the title as a heading.
   - Link what is mentioned: the story or playlist on YouTube, and site pages where they fit (`/channels/`, `/team/`, `/join/`, `/newsletter/`, `/sponsors/`, `/careers/`). External links get `target="_blank" rel="noopener"`.
   - Every video featured in the email gets its own heading that is nothing but a link to the video: `<h3><a href="https://www.youtube.com/watch?v=ID" target="_blank" rel="noopener">Title</a></h3>`. The site then puts the video's clickable thumbnail above that heading by itself, the same layout as the email (`withThumbnails` in `src/lib/news.js`). Do not add those thumbnails to `html` yourself, or they show twice. After the build, check that the page in `dist/news/<slug>/` has one `video-thumb` per video.
   - `tags`: one to three from this list, first one the main topic: New stories, Series, Films, Behind the scenes, Announcements, Narrators and writers, Community, Shop. Add a new tag only when none fits.
   - Every image needs real `alt` text.
6. Save `src/data/news/<yyyy-mm-dd>-<slug>.json` (date the email was sent):
   ```json
   {
     "id": 12345678,
     "slug": "planet-dirt-season-two",
     "title": "Planet Dirt returns for season two",
     "seoTitle": "",
     "description": "…",
     "date": "2027-01-10T18:00:00Z",
     "tags": ["Series", "Announcements"],
     "cover": "",
     "coverAlt": "",
     "html": "<p>…</p><h2>…</h2><p>…</p>"
   }
   ```
   `id` is the Kit email id and `date` its send time. `html` may use `p`, `h2`, `h3`, `ul`, `ol`, `li`, `strong`, `em`, `a`, `blockquote`, `img`, `figure`, `figcaption`, `hr`, and `<a class="btn" href="…">` for one main button. No inline styles. `cover` is the card and share image: a path under `public/img/news/<slug>/` when the file could be saved there, otherwise the image's `https` address, or empty. Images inside `html` follow the same rule.
7. `npm run build`, commit ("News: <title>"), fetch and rebase, push. Check the page is live, then give Ben one short note with the link and anything that was left out.

To remove an article for good, delete its file and add its `id` to `news.skip`.

## SEO
- Each page sets its own title and description through `Base.astro`, which also outputs canonical URLs, Open Graph tags and Organization, WebSite and FAQ structured data.
- `sameAs` in `Base.astro` lists the official profiles. Add new official profiles there.
- Sitemap is generated at build time and referenced from `public/robots.txt`.
- News articles output BlogPosting and breadcrumb structured data, their own share image (`cover`) and `article:published_time`.
