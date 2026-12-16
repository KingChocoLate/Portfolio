# Sophat Odom

My computer vision research and selected projects at the Institute of Technology of Cambodia. Built with Vue 3 and Vite.

## Run locally

Use Node.js 22.12 or newer. From this directory, run

```bash
npm ci
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

The production output is in `dist/`. On Vercel, use the Vite preset.

## Updating the portfolio

- Profile links, detection results and project descriptions live in `src/data/portfolio.js`.
- The introduction is in `src/components/HeroSection.vue`. Research descriptions are in `src/components/ResearchSection.vue`.
- The public CV is `public/Sophat_Odom_Research_CV.pdf`. Keep the filename when replacing it.
- The comparison uses the [original internship figures](https://github.com/KingChocoLate/Helmet_Motorcycle_Detection/tree/main/docs/helmet-study). The segmentation views use two regions of the [proposed label illustration](https://github.com/KingChocoLate/KingChocoLate/tree/main/work/paths). All figures, fonts and the CV are served locally.
