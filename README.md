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

**Everything you'd want to change is in [`src/data/content.ts`](src/data/content.ts).** That includes your name, bio, hero stats, skills, projects, experience, education, certifications and social links. Save the file and the page updates.

| To… | Do this |
|---|---|
| Add a photo | Put it at `public/profile.jpg` and set `profile.photo: "/profile.jpg"` |
| Add a resume button | Put it at `public/resume.pdf` and set `profile.resume: "/resume.pdf"` |
| Add a flagship project | Add an object to `caseStudies` with a screenshot in `public/projects/` (`image`) or a step-by-step `flow` |
| Add a smaller project | Add an object to `moreProjects`; `live` and `github` are optional |
| Add certifications | Fill the `certifications` array; the block appears automatically |
| Change the site URL for SEO | Edit `site.url` |
| Change the social preview image | Replace `public/og.png` (1200 × 630) |
| Change colors | Edit the variables at the top of [`src/app/globals.css`](src/app/globals.css) (`:root` for light, `[data-theme="dark"]` for dark) |

## Project structure

```
src/
  app/
    layout.tsx            # <head>, fonts, SEO metadata, theme script
    page.tsx              # section order
    globals.css           # design tokens + all styles
    icon.svg              # favicon
    opengraph-image.tsx   # social preview image, generated at build time
  components/
    Sections.tsx          # Hero, About, Skills, Projects, Experience, Education, Contact, Footer
    Nav.tsx               # sticky nav, active-section highlight, mobile menu, theme toggle
    ContactForm.tsx       # front-end form that opens the visitor's email app
    Reveal.tsx            # fade-in on scroll
    Icons.tsx             # inline SVG icons
  data/
    content.ts            # ← all your content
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

## Contact form

The form has no backend. Submitting it opens the visitor's email app with the message filled in. To receive messages directly, sign up for a form service such as [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) and change the `onSubmit` handler in `src/components/ContactForm.tsx` to POST to it.
