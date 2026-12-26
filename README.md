# Raghav Kedia: Portfolio

My personal portfolio site, built with **Next.js 16** and exported as a static site. It has no backend and no UI framework, just React, plain CSS and one content file.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, reloads as you edit
```

To check the production build:

```bash
npm run build      # writes the static site to ./out
npm run preview    # serves ./out at http://localhost:3000
```

## Update the content

**Everything you'd want to change is in [`src/data/content.ts`](src/data/content.ts).** That includes your name, bio, skills, projects, experience, education, certifications and social links. Blog posts live in [`src/data/posts.ts`](src/data/posts.ts). Save a file and the page updates.

| To… | Do this |
|---|---|
| Add a photo | Put it at `public/profile.jpg` and set `profile.photo: "/profile.jpg"` |
| Update the résumé | Replace `public/RaghavKedia_Resume.pdf`, or change `profile.resume`. Keep the phone number off this public copy |
| Add a flagship project | Add an object to `caseStudies` (its `slug` becomes `/work/<slug>/`) with a screenshot in `public/projects/` (`image`) or a `diagram` |
| Add a smaller project | Add an object to `moreProjects`; `live` and `github` are optional |
| Add certifications | Fill the `certifications` array; the block appears automatically |
| Write a post | Add an object to `posts` in `src/data/posts.ts`; its page and home-page card are generated |
| Link a project to a post | Set `writeup` on the case study to the post's `slug` |
| Use your own domain | Set `customDomain` in `content.ts` (see [Custom domain](#custom-domain)) |
| Change the social preview image | Replace `public/og.png` (1200 × 630) |
| Change colors | Edit the variables at the top of [`src/app/globals.css`](src/app/globals.css) (`:root` for light, `[data-theme="dark"]` for dark) |

## Project structure

```
src/
  app/
    layout.tsx              # <head>, fonts, SEO metadata, theme script
    page.tsx                # section order + structured data about you
    work/[slug]/page.tsx    # one static page per case study
    writing/[slug]/page.tsx # one static page per post
    sitemap.ts, robots.ts   # generated at build time
    globals.css             # design tokens (type scale, colours) + all styles
    icon.svg                # favicon
  components/
    Sections.tsx            # Hero, Experience, Projects, Writing, About, Contact, Footer
    Nav.tsx                 # sticky nav, active-section highlight, mobile menu
    SubHeader.tsx           # header for case study and post pages
    ThemeToggle.tsx         # light/dark switch
    CopyEmail.tsx           # copy-email button in Contact
    PostBody.tsx            # renders a post's blocks
    diagrams/               # payment race (Fest Food case study) and the architecture diagram used in a post
    Icons.tsx               # inline SVG icons
  data/
    content.ts              # ← all your content
    posts.ts                # ← your posts
public/
  projects/                 # project screenshots
  RaghavKedia_Resume.pdf    # public résumé, without the phone number
  og.png                    # social preview image
.github/workflows/deploy.yml   # GitHub Pages deployment
```

## Deploy

### Option A: Vercel (simplest)
1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repo. Vercel detects Next.js; keep the defaults.
3. Click **Deploy**. Then set `site.url` in `content.ts` to your Vercel URL and push again.

### Option B: GitHub Pages (workflow included)
1. Push to a repo on the `main` branch.
   - If the repo is named **`RaghavKedia05.github.io`**, the site goes to `https://raghavkedia05.github.io`. That repo already exists, so this replaces what's there.
   - Any other repo name deploys to `https://raghavkedia05.github.io/<repo-name>/`, and the base path is set automatically.
2. In the repo, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` now builds and deploys the site. Check progress in the **Actions** tab.

### Option C: Netlify
Build command `npm run build`, publish directory `out`.

## Custom domain

A domain such as `raghavkedia.dev` (about $10–15 a year from any registrar) replaces the `/Portfolio-Website/` address.

1. Buy the domain.
2. At the registrar, add DNS records pointing to GitHub Pages:
   - Apex domain (`raghavkedia.dev`): four `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - `www` subdomain: a `CNAME` record to `raghavkedia05.github.io`.
3. In the repo, open **Settings → Pages**, enter the domain under **Custom domain**, save, and tick **Enforce HTTPS** once it's offered.
4. Set `customDomain` in `src/data/content.ts` to the domain and push. The base path switches off automatically, and SEO links, the sitemap and social previews use the new address.
