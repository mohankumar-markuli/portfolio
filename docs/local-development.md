# Run the portfolio locally

## Prerequisites

- Node.js 20.9 or later
- npm
- Git

## Setup

From the repository root:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. The projects page is at `/projects` (plural); experience is at `/experience`.

The development server uses the site root as its base path. Stop it with `Ctrl+C`.

## Production build

```bash
npm run build
```

Next.js statically exports the site into `out/`. The production build includes the `/portfolio` base path used by GitHub Pages. Because the project is configured for static export, `next start` is not used to preview or deploy the site.

## Common issues

- **Connection refused:** Start the server from the repository root with `npm run dev`; confirm that port 3000 is available.
- **Not found at `/project`:** Use `/projects`.
- **Missing dependencies:** Run `npm ci` to install the versions recorded in `package-lock.json`.
- **Broken production asset paths:** Keep the GitHub Pages repository path in `next.config.mjs` aligned with the deployment URL.
