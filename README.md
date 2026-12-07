# Tungsten Power PDF Help Page

Static site, no build step.

| File | Purpose |
|------|---------|
| `index.html` | The page (layout, settings, video popup). You should rarely need to touch it. |
| `videos.js` | All content: sections, tiles, levels, videos and documentation links. Edit this one. |
| `i18n.js` | Page text in the 21 Power PDF interface languages. Videos stay in English. |

## Add or change a video

Open `videos.js`, find the tile, and add a line to its `videos` list:

```js
yt("VIDEO_ID", "Title")                 // YouTube, plays in the popup
yt("VIDEO_ID", "Title", 622)            // start at 10:22
dc("demo-center-item-slug", "Title")    // Tungsten Demo Center, opens in a new tab
```

A tile with no `videos` shows as a dashed "documentation" tile and opens its `docs` link.
Set `level` to `basic`, `advanced` or `implementation` to choose which view shows it.

## Translations

A tile you add to `videos.js` shows in English in every language until it gets a translation.
To translate it, add the text to each language's list in `i18n.js` and the English label to the matching list in `I18N_KEYS` at the bottom, in the same position.

## Settings (gear icon)

- Open videos: popup on this page, or new tab
- Theme: dark, light or system
- Show features for: Basic (default), Advanced, Implementation
- Language: 21 languages; defaults to the browser language, falls back to English

Settings are remembered in the browser. You can also send people straight to a view:
`?level=implementation`, `?theme=light`, `?open=tab`, `?lang=ja` (codes: en, ar, pt-BR, cs, da, nl, fi, fr, de, hu, it, ja, ko, no, pl, ru, zh-CN, es, sv, zh-TW, tr).

## Deploy to Vercel

1. Push this folder to a GitHub repo, or run `npx vercel` inside it.
2. Framework preset: **Other**. No build command, output directory is the root.

Note: YouTube embeds do not play when `index.html` is opened straight from disk (file://).
To test locally, run `npx serve .` (or `python -m http.server`) and open http://localhost:3000.
