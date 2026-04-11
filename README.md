# Personal portfolio (Astro)

Static portfolio template: sections for about, highlights, projects, stack, contact, and an optional GitHub contribution graph.

## Quick start

```bash
npm install
npm run dev
```

Edit **`src/site.ts`** for your name, links, deploy URL, and copy. Add projects as Markdown in **`src/content/projects/`**.

## Build and preview

```bash
npm run build
npm run preview
```

## Deploy

Configured for **GitHub Pages** via `.github/workflows/deploy.yml`. Set `siteOrigin`, `siteBase`, and `links.portfolioRepo` in `src/site.ts` to match your GitHub username and repository name.

## Structure

- `src/site.ts` — Site-wide profile and content
- `src/content/projects/` — Project entries (content collections)
- `src/components/` — UI components
- `astro.config.ts` — Imports `siteOrigin` and `siteBase` from `src/site.ts`

## License

MIT — see `LICENSE`. Replace the copyright line with your name when you publish.
