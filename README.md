# Pressora — Portfolio

Premium developer & e-commerce portfolio. React + Vite + Tailwind CSS v4 + Framer Motion on the front end, Express + MongoDB (optional) on the back end.

```
portfolio/
├── client/                 React app (Vite)
│   ├── public/images/      projects/ (screenshots) · brand/ (logo)
│   └── src/
│       ├── data/           ← EDIT CONTENT HERE
│       │   ├── siteConfig.js   name, logo, profile photo, WhatsApp, email, SEO, domain
│       │   ├── projects.js     the 7 projects + case-study content
│       │   ├── services.js     the 6 services + contact-form options
│       │   └── content.js      expertise, process, why-me, FAQs
│       ├── sections/       Hero, Services, Projects, Process, About, FAQ, Contact…
│       ├── pages/          Home, CaseStudy (/projects/:slug), NotFound
│       └── components/     Navbar, Footer, WhatsAppFloat, Lightbox, ProjectCard…
├── server/                 Express API (contact inquiries → MongoDB)
└── tools/                  image optimiser + QA scripts (not deployed)
```

## Run it

```bash
npm run install:all      # first time only
npm run dev              # client → http://localhost:5173 · API → http://localhost:5000
```

Production:

```bash
npm run build            # builds client/dist (+ sitemap.xml & robots.txt)
```

Then either:
- **Static host** (Netlify, Vercel, Cloudflare Pages): deploy `client/dist`, with an SPA fallback that rewrites all routes to `/index.html`. Host the API separately and set `VITE_API_URL` in `client/.env` before building.
- **Single Node server**: set `SERVE_CLIENT=true` in `server/.env`, then run `npm start`. Express serves the site and the API together.

## Contact form & MongoDB

1. `cp server/.env.example server/.env`
2. Set `MONGODB_URI` (e.g. a free MongoDB Atlas cluster) and `CLIENT_ORIGIN`.
3. Inquiries are saved to the `inquiries` collection.

With no `MONGODB_URI`, the site works normally. The form detects that no database is configured and offers **Send via WhatsApp** with the visitor's details pre-filled. Every WhatsApp button works either way.

## Updating content

| What | Where |
|---|---|
| Your name, email, socials, domain | `client/src/data/siteConfig.js` |
| Profile photo | Put it in `client/public/images/` and set `profileImage: '/images/profile.webp'` |
| WhatsApp number | `whatsappNumber` (digits only, international format) in `siteConfig.js` |
| Project text | `client/src/data/projects.js` |
| Services | `client/src/data/services.js` |

### Project screenshots

Each project uses five files in `client/public/images/projects/`:

| File | Used for |
|---|---|
| `<slug>.webp` | full-length homepage (hover-scroll + case-study viewer) |
| `<slug>-cover.webp` | above-the-fold crop (16:10) |
| `<slug>-1/2/3.webp` | gallery crops |

To regenerate from new full-page PNG screenshots, edit the file → slug map in `tools/optimize-images.mjs`, then:

```bash
cd tools && node optimize-images.mjs "<folder with PNGs>" "../client/public"
```

## Deploy on Render

`render.yaml` defines one free Node web service that builds the React app and serves it together with the API.

1. Push this folder to a GitHub repository.
2. In Render: **New → Blueprint**, then pick the repository. Render reads `render.yaml`.
3. (Optional) Set `MONGODB_URI` when Render asks, so contact-form inquiries are saved.
4. Once it's live, if Render gave the service a different URL than `https://pressora-portfolio.onrender.com`, update `siteUrl` in `client/src/data/siteConfig.js` and push again (it's used for the sitemap and SEO tags).

Free Render services sleep after ~15 minutes without traffic, and the first visit after that takes ~30–60 seconds to wake up. A paid instance stays awake.
