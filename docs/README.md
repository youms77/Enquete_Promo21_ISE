# Documentation

| File | What it is |
|---|---|
| [`../markmap.html`](../markmap.html) | Mind map of the whole project, in French: survey, NLP pipeline, the 8 pages, privacy, deployment. Open it by double-clicking; it needs a connection, since d3 and markmap load from jsdelivr |
| [`architecture.mmd`](architecture.mmd) | Mermaid component diagram of the front end |
| [`Informations_supplémentaires.md`](Informations_supplémentaires.md) | Analysis notes, in French: what the engagement score measures, and why the cohort did not name interdisciplinary collaboration as a skill |
| `screenshots/` | Screenshots used by the root README |

## Viewing the mind map

`../markmap.html` is a single self-contained page. Double-click it and it opens in a
browser, no server involved. Its content is plain Markdown embedded in the page, so
editing it means editing text, not a serialised tree.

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
