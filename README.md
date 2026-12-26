# surrajj20.github.io

Portfolio website of Suraj Sah: https://surrajj20.github.io

Built with Next.js 16 (App Router, static export), React 19, Node.js 26 and plain CSS.

## Run locally

```bash
nvm use          # Node 26, from .nvmrc
npm install
npm run dev      # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run lint` | ESLint |
| `npm run build` | Writes the static site to `out/` |
| `npm run preview` | Serves `out/` locally |

## Structure

| Path | Contents |
|---|---|
| `src/data/` | All site content: bio, skills, career, projects, posts, links. Edit text here. |
| `src/components/` | One component per section, plus shared pieces |
| `src/app/` | Routes: `/`, `/projects`, `/android`, `/competitive-programming`, `/blog/[slug]` |
| `src/styles/` | Plain CSS, one file per section. `tokens.css` holds colours, type and spacing for both themes. |
| `src/lib/` | GitHub API helpers |
| `src/assets/` | Optimised images |
| `public/` | Resume and icons |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which publishes `out/` to GitHub Pages.
In the repository settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.

Some styles are used under the MIT License, Copyright (c) 2023 Kaushik080.
