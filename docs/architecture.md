# Architecture

## Overview

The portfolio is a Next.js Pages Router application built with React and custom CSS. It is exported as static HTML and assets for GitHub Pages; it has no runtime API server or database.

The visual system uses a dark, card-based editorial layout inspired by WareStack's product-site structure while keeping the portfolio's own copy, colors, identity, and content. The home page prioritizes a few selected projects and career highlights; the projects page contains all 13 repositories. This balances a focused first impression with access to the full project catalogue.

## Repository structure

```text
components/
  BlogCard.js       Blog list card
  Footer.js         Shared footer and social links
  Navbar.js         Shared responsive navigation
docs/
  README.md         Documentation index
  architecture.md   This architecture guide
  execution.md      Build and deployment workflow
  local-development.md
                    Local setup and development
lib/
  mdParser.js       Markdown/front-matter helpers
pages/
  _app.js           Global styles, shared navigation/footer, page shell
  _document.js      HTML document and profile image favicon
  index.js          Home page, featured projects, experience summary
  projects.js       Full project catalogue and category filter
  experience.js     Work and education timelines
  skills.js         Technical skills
  contact.js        Contact form
  feedback.js       Feedback form
  gallery.js        Photography gallery and category filter
  blog/
    index.js        Blog index
    [slug].js       Individual blog article
public/
  blogs/            Markdown article sources
  images/           Gallery photographs
  Mohankumar.pdf    Resume download
  profile-pic.png   Profile image and favicon
styles/
  globals.css       Theme, shared components, responsive page styles
.github/workflows/
  deploy.yml        GitHub Pages build and deployment
```

## Rendering and content

1. `pages/_app.js` loads `styles/globals.css` and adds the shared navigation and footer.
2. Files in `pages/` define routes. The dynamic blog route renders articles discovered by `lib/mdParser.js`.
3. Portfolio profile, work history, education, skills, and project descriptions are authored in their page modules.
4. Blog posts and images are stored in `public/`; static blog routes and the gallery are generated at build time.
5. `next.config.mjs` sets `output: 'export'`, a production `/portfolio` base path, and matching asset prefix.
6. GitHub Actions builds the site and publishes `out/` to GitHub Pages.

The project list links to the supplied GitHub repositories. The Relay card also links to the demo listed in that repository's README. Keep project descriptions and stack details consistent with their source READMEs when updating them.

## Content updates

- Add career entries to `pages/experience.js` and the short home summary to `pages/index.js`.
- Update featured work in `pages/index.js` and the complete project list in `pages/projects.js`.
- Add blog posts under `public/blogs/`.
- Add supported gallery images under `public/images/`; `pages/gallery.js` derives the gallery list from that directory.
- Keep claims and metrics grounded in the resume or project documentation.
