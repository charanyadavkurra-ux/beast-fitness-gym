# Beast Gym — Template

A fully responsive gym/fitness website built with **React + Vite + Tailwind CSS + React Router**, based on the "Beast Template" Figma design (homepage + coach profile pages).

## Tech stack
- React 19 (Vite)
- Tailwind CSS v3
- React Router v6 (client-side routing)
- No backend — all content lives in `src/data/siteData.js`

## Pages / Routes
| Route | Page |
|---|---|
| `/` | Home (hero, about, facilities, BMI calculator, schedule, review, pricing, coaches preview) |
| `/coaches` | Coaches listing |
| `/coaches/:slug` | Individual coach profile (e.g. `/coaches/john-snow`) |
| `/schedule` | Full weekly class schedule |
| `/facilities` | Facilities detail page |
| `/membership` | Pricing / membership plans |
| `*` | 404 Not Found |

## Images
All photos are **real images**, hotlinked from Unsplash (free to use, no attribution required) via URLs centralized in `src/data/siteData.js` (`images`, `trainingGallery`, and the `image` field on each coach/facility object).

To swap any image for your own:
1. Drop your file into `public/images/`.
2. In `src/data/siteData.js`, change the relevant URL to `/images/your-file.jpg`.

No component code needs to change — every page just reads from this data file.

> Note: images load from `images.unsplash.com` over the network. If you're developing somewhere with a restrictive firewall/proxy, that domain needs to be reachable, or images will show as broken until you swap to local files.

## Local development

```bash
npm install
npm run dev
```

Visit the printed local URL (typically `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Preview it locally with:

```bash
npm run preview
```

## Deploying

This project includes config for **both** Netlify and Vercel. React Router needs a fallback rewrite rule so that deep links (e.g. `/coaches/john-snow`) work on direct load/refresh, not just client-side navigation — this is already set up.

### Deploy to Netlify
**Option A — Drag and drop (fastest, no git needed):**
1. Run `npm run build` locally.
2. Go to app.netlify.com/drop
3. Drag the generated `dist/` folder onto the page.
4. Netlify gives you a live URL immediately. The `dist/_redirects` file (already included in the build output) handles SPA routing automatically.

**Option B — Connect your Git repo:**
1. Push this project to GitHub/GitLab/Bitbucket.
2. In Netlify: **Add new site → Import an existing project**, pick the repo.
3. Build command: `npm run build` · Publish directory: `dist` (already pre-filled via `netlify.toml`).
4. Deploy.

### Deploy to Vercel
**Option A — Vercel CLI:**
```bash
npm install -g vercel
vercel
```
Follow the prompts (framework preset: Vite). The included `vercel.json` handles the SPA rewrite.

**Option B — Connect your Git repo:**
1. Push this project to GitHub/GitLab/Bitbucket.
2. In Vercel: **Add New → Project**, import the repo.
3. Vercel auto-detects Vite. Build command: `npm run build` · Output directory: `dist`.
4. Deploy.

## Project structure
```
src/
  components/   Navbar, Footer, PlaceholderImage, ScrollToTop
  data/         siteData.js — all editable content (nav, coaches, schedule, pricing)
  pages/        Home, Coaches, CoachProfile, Schedule, Facilities, Membership, NotFound
  App.jsx       Route definitions
  main.jsx      App entry, BrowserRouter setup
```

## Customizing the brand
Colors and fonts are defined as design tokens in `tailwind.config.js` under `theme.extend`:
- `beast.red` / `beast.red-dark` — primary accent
- `beast.black` / `beast.ink` — dark sections
- `beast.gray` / `beast.line` / `beast.off` — neutral text/background
- `font-display` (Anton) for headings, `font-body` (Inter) for body text
