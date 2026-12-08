# Fraser Day — Portfolio

A software engineering portfolio built with TypeScript and Vite. The page
highlights a university student’s progression through two summer internships
and a current placement year.

## Getting started

Install dependencies with `npm install`, then start the local development server
with `npm run dev`.

Run `npm run build` to type-check and create a production build in `dist/`.

## Deploying to GitHub Pages

Set the repository's Pages source to **GitHub Actions**. The workflow in
`.github/workflows/deploy.yml` builds the Vite site and deploys `dist/` whenever
changes are pushed to `main`.

## Updating the content

Edit `src/content.ts` to add employer names, dates, role details, project
write-ups, and technologies. Technology logos are stored in `public/logos/`.
The logo SVGs come from Simple Icons, with Java from Devicon. Replace the short
introduction and study details in `src/main.ts` as you decide what you want to
share.
