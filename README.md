[Version française](README.fr.md)

# ISE Class of 21 &middot; Data Science Club Dashboard

**What a class of 36 statistics students actually thinks about their school, their
peers and their future, read through NLP rather than through a summary table.**

An interactive dashboard built on an opinion survey submitted to the 21st cohort of
*Ingénieurs Statisticiens Économistes* (ISE) at **ISSEA**, the Sub-Regional Institute
of Statistics and Applied Economics in Yaoundé, Cameroon.

**Live demo: https://youms77.github.io/Enquete_Promo21_ISE/**

> The dashboard interface is in French, the language the survey was written and
> answered in. This README is in English.

<!-- Screenshots: drop 4 PNG files in docs/screenshots/ and uncomment this block.
![Landing page](docs/screenshots/01-landing.png)
![Cohort portrait](docs/screenshots/02-portrait.png)
![Themes and semantic network](docs/screenshots/03-themes.png)
![Individual profiles](docs/screenshots/04-profiles.png)
-->

## The problem

A student survey usually dies twice. First when the open-ended answers, which carry
almost everything interesting, are too tedious to code by hand and get dropped. Then
again when the closed questions are turned into a slide deck of bar charts that
nobody opens twice.

This project takes the opposite route. All 16 questions, open-ended included, go
through an NLP pipeline that classifies, clusters and scores the free text, and the
output is served as a dashboard you navigate rather than a report you skim. The
result answers questions a crosstab cannot: which themes recur across sections, how
personality traits relate to stated study habits, and where the cohort has a blind
spot it did not name itself.

## What is inside

| Page | Question it answers |
|---|---|
| **Portrait** | Who is this cohort? Aggregate Big Five radar, per-respondent personality heatmap, engagement distribution |
| **By question** | How did the cohort answer each of the 16 questions? Word clouds, sentiment, answer quality, sarcasm detection |
| **By theme** | What subjects recur? Topic bubbles per section, plus a semantic co-occurrence network |
| **Individual profiles** | 36 cards, each with its Big Five mini-bars and a detail drawer |
| **Crossings** | How do the dimensions relate? Scatter plots, contingency tables, Spearman correlation matrix |
| **Voice of the cohort** | The quotes worth reading: standout verbatims, annotated sarcasm, grievances, advice to newcomers |
| **Club DNA** | Proposed DataTech projects, technologies named, cohort skill radar, stated vision against market demand |

## Survey and method

- **36 respondents**, 93.2% overall response rate, 16 questions in 5 sections
  (identity, group behaviour, school, studies, skills), collected between 3 February
  and 3 March 2026 from the file `BaseISE2.xlsx`.
- **Theme extraction**: zero-shot classification with `facebook/bart-large-mnli`,
  `multi_label=True`, on answers machine-translated FR to EN. Between 15 and 20 topics
  per section, each carrying its mean model confidence, which the dashboard shows
  rather than hides.
- **Big Five (OCEAN) scores**: transformer classifier output, renormalised per trait
  across the cohort, with a per-respondent confidence score and a count of valid
  answers. Both the raw and renormalised values ship in `ocean_bigfive.csv`.
- **Engagement score**: a composite of answer length, linguistic quality and absence
  of evasive answers, in [0, 1].
- **Everything is precomputed.** The pipeline ran once, offline, and wrote 12 JSON
  files plus one CSV. The dashboard reads those files and needs no backend.

### Methodological caveats

Stated plainly, because a portfolio project that hides them is worth less than one
that names them.

- **n = 36.** Every correlation on this dashboard is descriptive. None of it
  generalises beyond this cohort, and several cells of the crosstabs hold very few
  observations.
- **Personality inferred from free text is not a psychometric measurement.** The
  Big Five scores here are a model's reading of short written answers, not a
  validated OCEAN inventory. They are shown with their confidence for that reason.
- **The pipeline ran without network access**, which forced two fallbacks recorded in
  `src/data/pipeline_log.json`: the per-question narrative summaries are generated
  from analytic templates rather than by an LLM, and part of the topic work fell back
  to TF-IDF with KMeans.
- **Zero-shot classification on translated French** adds a second source of error on
  top of the classifier's own.

## Data and privacy

**The survey responses are published in this repository as collected.** Anyone
reading this should know exactly what that means.

- No name, email address or student number was *requested*. The survey asked each
  respondent for a **self-chosen identifier**, and that identifier is published in
  `src/data/p3_profiles.json` and `ocean_bigfive.csv` under `id_original`.
- Respondents chose freely. Most identifiers are opaque (`DS475`, `MGM2K`, `Ghost`),
  but **some are first names and some look like school registration numbers**. Inside
  a cohort of 36 people who know each other, those are re-identifiable.
- Each profile also carries the **submission timestamp** and the respondent's
  **verbatim quotes**, including critical remarks about the school.
- Participation was voluntary and the survey was run by the ISSEA Data Science Club
  for its own members.

**If you took part in this survey and want your record removed or your identifier
replaced,** open an issue on this repository or write to the author. It will be done,
no justification needed.

## Tech stack

- React 18, TypeScript, Vite 5
- Tailwind CSS with shadcn/ui (Radix primitives)
- Recharts for charts, Framer Motion for transitions
- `HashRouter`, because GitHub Pages is a static file server with no URL rewriting:
  a `BrowserRouter` route would 404 on refresh
- No backend, no database, no API key. The data ships with the bundle.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:8080.

```bash
npm run build     # writes dist/
npm run preview   # serves the production build
npm run test      # vitest
```

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and publishes it to GitHub Pages. The Vite `base` is set to `/Enquete_Promo21_ISE/`
at build time only, so local development still serves from the root.

## Repository layout

```
src/
  pages/          8 route components, P0 to P6 plus the landing page
  components/     layout (sidebar, page transitions) and shadcn/ui primitives
  data/           12 JSON files and 1 CSV, the entire precomputed dataset
  hooks/          useDashboardData, the single data-loading hook
  types/          TypeScript shapes for every data file
docs/
  architecture.mmd  Mermaid component diagram
markmap.html      self-contained mind map of the whole project
```

[`markmap.html`](markmap.html) opens by double-click and lays out the survey, the NLP
pipeline, the eight pages, the privacy position and the deployment chain on one page. It
is written in French and needs a connection, since d3 and markmap load from a CDN.

## Author

[Joël Youmbi Billong](https://github.com/youms77), fourth-year ISE student at ISSEA
and president of the ISSEA Data Science Club.

## Licence

MIT, see [LICENSE](LICENSE).
