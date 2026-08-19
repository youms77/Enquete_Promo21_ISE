# 21ième promo ISE — Club Data Science

Dashboard d'analyse du questionnaire d'opinions soumis à la **21ième promotion des
Ingénieurs Statisticiens Économistes (ISE) de l'ISSEA** (Institut Sous-Régional
de Statistique et d'Économie Appliquée), sur des sujets de vie estudiantine.

Les réponses (questions ouvertes et fermées) ont été traitées avec des
techniques de traitement du langage naturel, puis synthétisées et mises en
scène dans ce dashboard interactif : portrait de promotion, analyse par
question, thèmes récurrents, profils individuels, croisements, verbatims
marquants, et une cartographie type "ADN" de la promotion.

**Démo en ligne : https://youms77.github.io/Enquete_Promo21_ISE/**

Projet réalisé par [Joël Youmbi Billong](https://github.com/youms77), président
du Club Data Science de l'ISSEA.

## Stack technique

- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui (Radix UI)
- Recharts pour les visualisations
- Données pré-traitées, embarquées en JSON/CSV (aucun backend nécessaire)

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:8080.

## Build de production

```bash
npm run build     # génère dist/
npm run preview   # prévisualise le build
```

Le déploiement sur GitHub Pages est automatique à chaque push sur `main`
(voir `.github/workflows/deploy.yml`).

## Confidentialité

Les réponses individuelles ont été traitées et anonymisées pour cette
restitution ; le dashboard met en avant des tendances de promotion plutôt que
des identités.
