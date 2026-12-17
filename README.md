# Starbound HFY website

The website for [Starbound HFY](https://www.youtube.com/@StarboundHFY), a storytelling network of human-written, human-narrated HFY stories.

Built with [Astro](https://astro.build). Content lives in `src/data/*.json`. See `CLAUDE.md` for how to update it.

```
npm install
npm run dev
npm run build
```

Hosting: GitHub Pages. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
