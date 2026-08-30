---
title: ISE Class of 21 Dashboard
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 320
---

# ISE Class of 21 Dashboard

## Survey

### Population
- 21st ISE cohort, ISSEA Yaoundé
- 36 respondents
- 93.2% overall response rate
- Collected 3 Feb to 3 Mar 2026

### 16 questions, 5 sections
- **S1 Identity**
  - Self-chosen identifier
- **S2 Working style**
  - Interests
  - Alone or in a team
  - Interest versus credits
- **S3 Group behaviour**
  - Reaction to conflict
  - Lack of initiative
  - Free riders
  - Strict or flexible leader
- **S4 School and club**
  - DataTech project idea
  - End-of-semester outing
  - How to improve the school
  - Priority for the COMET president
- **S5 Skills and future**
  - Advice to a newcomer
  - Real understanding
  - Areas of ease
  - What makes an excellent data scientist

## NLP pipeline

### Runs once, offline
- Writes 12 JSON files and 1 CSV
- Log in `src/data/pipeline_log.json`
- No backend at serve time

### Theme extraction
- Zero-shot `facebook/bart-large-mnli`
- `multi_label=True`
- Machine translation FR to EN
- 15 to 20 topics per section
- Mean confidence kept and displayed

### Big Five scores
- Transformer classifier output
- Per-trait renormalisation across cohort
- Confidence and valid-answer count
- Raw and renormalised both shipped

### Derived measures
- Engagement score in [0, 1]
- Answer quality classes
- Sentiment and sarcasm flags
- Spearman correlations

### Known fallbacks
- Narratives from templates, not an LLM
- Part of topic work fell back to TF-IDF + KMeans
- Cause: pipeline ran without network access

## Dashboard, 8 routes

### Landing `/`
- Hero and 3 KPIs
- Links to the 7 facets
- Club presentation

### Portrait `/portrait`
- 4 animated KPIs
- Aggregate OCEAN radar
- 36-respondent personality heatmap
- Engagement distribution

### By question `/questions`
- Question selector
- Word cloud
- Quality and sentiment distribution
- Verbatims by category

### By theme `/themes`
- Section selector
- Topic bubbles, size proportional
- Semantic co-occurrence network
- BART confidence explained

### Profiles `/profiles`
- Search and group-profile filters
- 36 cards with OCEAN mini-bars
- Detail drawer per respondent

### Crossings `/crossings`
- 5 crossing tabs
- Scatter plots coloured by profile
- Contingency tables
- Spearman correlation matrix

### Voice of the cohort `/verbatims`
- Standout quotes
- Annotated sarcasm
- Grievances about the school
- Advice to newcomers
- Visions of excellence

### Club DNA `/dna`
- Proposed DataTech projects
- Technologies named
- Cohort skill radar
- Stated vision versus market demand
- Strengths and blind spots

## Build and delivery

### Stack
- React 18 + TypeScript + Vite 5
- Tailwind CSS + shadcn/ui
- Recharts, Framer Motion
- `HashRouter` for static hosting

### Hosting
- GitHub Pages
- Built by GitHub Actions on push to `main`
- Vite `base` = `/Enquete_Promo21_ISE/` at build only
- [Live site](https://youms77.github.io/Enquete_Promo21_ISE/)

## Caveats to state out loud

### Statistical
- n = 36, everything is descriptive
- Thin cells in several crosstabs

### Methodological
- Inferred personality is not psychometrics
- Zero-shot on translated text stacks two error sources

### Ethical
- Self-chosen identifiers published as collected
- Some are first names or registration numbers
- Timestamps and verbatims published
- Removal on request, no justification needed
