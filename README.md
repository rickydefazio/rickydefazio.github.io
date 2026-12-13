# Ricky DeFazio’s portfolio

A static Astro site with TypeScript, Tailwind CSS, local fonts, and optimized images. The only client-side script filters the project grid. Navigation and project pages work without JavaScript.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run check
npm run build
npx playwright install chromium
npm test
npm run preview
```

To test with an existing installation of Google Chrome, skip the Chromium download and run `PLAYWRIGHT_CHANNEL=chrome npm test`. Tests serve the current build on port 4382, so rebuild after changes. They check the main navigation, keyboard controls, images, responsive layout, automated accessibility rules, and navigation without scripts.

## Editing

- Edit the introduction in `src/components/Hero.astro`, services and rates in `src/pages/index.astro`, and contact details in `src/profile.ts`.
- Add a Markdown file to `src/content/projects/` using an existing entry as a template. Use a unique filename for the project URL and set the display order with `order`. The content schema lives in `src/content.config.ts`.
- Place original screenshots in `img/portfolio/` and reference them relative to the Markdown file. Astro generates the smaller images at build time. A source link and a client testimonial are optional.
- Keep the section IDs `home`, `portfolio`, `about-me`, and `contact` to preserve links to the previous site.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` checks pushes to `redesign` and `main` and pull requests targeting `main`. Only a successful run on `main` publishes `dist/`. Before the first production deployment, select **GitHub Actions** under **Settings → Pages → Build and deployment** in the repository. The configured site URL is https://rickydefazio.github.io/.
