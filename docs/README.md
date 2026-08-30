# Documentation

| File | What it is |
|---|---|
| [`mindmap.md`](mindmap.md) | Markmap view of the whole project: survey, NLP pipeline, the 8 routes, build chain and caveats |
| [`architecture.mmd`](architecture.mmd) | Mermaid component diagram of the front end |
| [`Informations_supplémentaires.md`](Informations_supplémentaires.md) | Analysis notes, in French: what the engagement score measures, and why the cohort did not name interdisciplinary collaboration as a skill |
| `screenshots/` | Screenshots used by the root README |

## Viewing the markmap

`mindmap.md` is plain Markdown, so GitHub renders it as an outline. To see it as an
interactive mind map, use either:

- the online viewer at https://markmap.js.org/repl, pasting the file content
- the **Markmap** extension for VS Code, then "Open as markmap" on the file
- `npx markmap-cli docs/mindmap.md`, which opens it in a browser

## Viewing the Mermaid diagram

GitHub renders Mermaid natively. Paste the content of `architecture.mmd` into a
fenced ` ```mermaid ` block, or open the file at https://mermaid.live.

## Adding screenshots

The root README has a commented-out screenshot block. To turn it on, drop these four
files in `screenshots/`, then remove the HTML comment markers around the block:

| File | Page to capture |
|---|---|
| `01-landing.png` | the landing page, `#/` |
| `02-portrait.png` | Portrait, `#/portrait` |
| `03-themes.png` | By theme, `#/themes`, scrolled to the semantic network |
| `04-profiles.png` | Individual profiles, `#/profiles` |

Capture at 1440 px wide in dark mode, the default theme.
