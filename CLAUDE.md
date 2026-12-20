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
- `jobs.json`: careers page roles. Set `open` to false to hide a role.
- `membership.json`: join page copy, perks and prices.
- `faq.json`: FAQ groups and answers.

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

## SEO
- Each page sets its own title and description through `Base.astro`, which also outputs canonical URLs, Open Graph tags and Organization, WebSite and FAQ structured data.
- `sameAs` in `Base.astro` lists the official profiles. Add new official profiles there.
- Sitemap is generated at build time and referenced from `public/robots.txt`.
