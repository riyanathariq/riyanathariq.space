# riyanathariq.space

Personal engineering homepage for **Muhammad Riyan Athariq** — the hub for portfolio, tools, and future subdomain products.

**Live domain:** https://riyanathariq.space

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Lucide Icons

## Features

- Dark-mode-first premium landing page
- Data-driven services (add a subdomain product by editing `src/data/services.ts`)
- Categorized tech stack with proficiency levels
- SEO: metadata, Open Graph, Twitter cards, robots.txt, sitemap, JSON-LD
- Responsive layout + subtle motion

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
src/
  app/                 # App Router pages, SEO routes
  components/
    layout/            # Navbar, Footer
    sections/          # Hero, About, Stack, Services, Resume, Contact
    shared/            # Reusable UI building blocks
    ui/                # shadcn/ui primitives
  data/                # Profile, services, tech stack, site config
  types/               # Shared TypeScript types
  lib/                 # Utilities
public/
  cv.pdf               # Place your resume here
```

## Customize content

| File | Purpose |
|------|---------|
| `src/data/profile.ts` | Name, bio, socials, CV path |
| `src/data/services.ts` | Ecosystem products / subdomains |
| `src/data/tech-stack.ts` | Skills and proficiency |
| `src/data/site.ts` | SEO + nav + built-with credits |

### Add a new subdomain service

```ts
// src/data/services.ts
{
  id: "blog",
  name: "Blog",
  subdomain: "blog.riyanathariq.space",
  url: "https://blog.riyanathariq.space",
  description: "Engineering notes and deep dives.",
  cta: "Read Blog",
  icon: "blog",
  status: "coming-soon",
  accent: "from-amber-500/20 via-transparent to-transparent",
}
```

## Resume

Put your PDF at:

```text
public/cv.pdf
```

The Download CV buttons already point to `/cv.pdf`.

## Production build

```bash
npm run build
npm start
```

## Deploy (GitHub → GHCR → VPS)

If you know GitLab CI + Container Registry, this is the same idea:

| GitLab | GitHub |
|--------|--------|
| `.gitlab-ci.yml` | `.github/workflows/publish.yml` |
| GitLab Container Registry | `ghcr.io/<user>/<repo>` |
| `CI_REGISTRY_IMAGE` | `ghcr.io/<user>/riyanathariq.space` |
| Runner builds & pushes image | GitHub Actions builds & pushes image |
| VPS `docker pull` + restart | VPS `docker compose pull` + `up -d` |

### 1) Push to GitHub

```bash
git push -u origin main
```

On every push to `main`/`master`, Actions builds the Docker image and publishes it to:

```text
ghcr.io/<your-username>/riyanathariq.space:latest
```

### 2) Make the package usable on VPS

GitHub → repo → **Packages** → package settings → visibility **Public**  
(or keep Private and login on VPS with a PAT that has `read:packages`).

### 3) Deploy on VPS

```bash
# on VPS
git clone https://github.com/<user>/riyanathariq.space.git
cd riyanathariq.space

cp .env.example .env
# edit IMAGE=ghcr.io/<user>/riyanathariq.space:latest

# if package is private:
export GHCR_USER=<user>
export GHCR_TOKEN=<github_pat_with_read_packages>

chmod +x deploy/deploy.sh
./deploy/deploy.sh
```

Nginx reverse proxy example is in `deploy/nginx.conf` (proxy → `127.0.0.1:3000`).

### DNS checklist

| Host | Type | Value |
|------|------|--------|
| `@` / `riyanathariq.space` | A | VPS public IP |
| `portfolio` | A / CNAME | portfolio target |
| `tools` | A / CNAME | tools target |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | ESLint |

## License

Private — all rights reserved.
