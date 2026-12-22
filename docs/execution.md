# Build and deployment

## Local checks

Install the locked dependencies and run the development server:

```bash
npm ci
npm run dev
```

Run the production static-export check before publishing:

```bash
npm run build
```

The build succeeds when Next.js finishes exporting the pages to `out/`. There is no separate test or lint script in `package.json`; the production build is the repository's main integration check.

## GitHub Pages

The sole deployment workflow is `.github/workflows/deploy.yml`. A push to `main` or a manual workflow dispatch runs `npm ci`, builds the static site, uploads `out/`, and deploys it to GitHub Pages.

The site URL is <https://mohankumar-markuli.github.io/portfolio/>. `next.config.mjs` configures `/portfolio` as the production base path and asset prefix; update these if the repository's Pages path changes.

## Publish changes

After confirming local changes and a successful build:

```bash
git status --short
git add -A
git commit -m "Describe the portfolio update"
git push origin main
```

After pushing, check the **Deploy to GitHub Pages** workflow in the repository's Actions tab. Confirm that the run for the pushed commit succeeds, then check the live site and the changed route.
