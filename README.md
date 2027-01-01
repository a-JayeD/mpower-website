# M.Power Engineering — Public Website

The public website for M.Power Engineering, an electronics and electrical engineering training center in Bangladesh. Visitors can see courses with fees and class counts, instructors, the photo gallery, updates and notices, success stories and FAQs, and can send a message. They never log in.

All content comes from the **Admin Dashboard** (the separate `mpower-admin` project). Both projects use the same Neon database, so nothing is entered twice.

```
Visitor ──► Render static site (this repository)
               │
               ▼
            mpower-api on Render (mpower-admin/server) ──► Neon database: published rows only
```

The live site is <https://mpower-website.onrender.com>. After pushing to `main`, choose **Manual Deploy** in Render. (Automatic deploys need the GitHub account connected to Render.) Its Render settings: build command `npm install && npm run build`, publish directory `dist`, variables `NODE_VERSION`, `VITE_API_URL` and `VITE_SITE_URL`, and a rewrite from `/*` to `/index.html`.

> The `functions/` folder (link previews for single courses, updates and albums, `sitemap.xml` and `robots.txt`) only runs on Cloudflare Pages, which the steps below describe as an alternative host. On Render those pages work normally but share the site's general preview.

---

## Contents

1. [What visitors get](#what-visitors-get)
2. [How it is built](#how-it-is-built)
3. [Project structure](#project-structure)
4. [Deployment](#deployment)
5. [Editing the fixed texts](#editing-the-fixed-texts)
6. [Privacy and security](#privacy-and-security)
7. [Free-tier budget](#free-tier-budget)
8. [Troubleshooting](#troubleshooting)

---

## What visitors get

- **Bangla first, English one tap away.** The switch (বাংলা | English) is at the top of every page, including on phones. The choice is remembered in the browser, and `?lang=en` on any link opens the English version. Interface text, course content, updates, FAQs and contact details all switch language. If the admin filled in only one language for an item, that language is shown instead of an empty space.
- **Answers to the first questions on the home page.** What is taught, the joining-fee range, course length in classes, and where the center is. These are calculated from the real course list; there are no invented counters.
- **Pages:** `/`, `/about`, `/courses`, `/courses/<name>`, `/instructors`, `/gallery`, `/gallery/<album>`, `/updates`, `/updates/<name>`, `/success-stories`, `/faq`, `/contact` and `/privacy`.
- **Readable addresses**, for example `/courses/industrial-automation`, created automatically by the database.
- **Contact:** phone, WhatsApp (with a pre-filled message from course pages), email, Facebook, Messenger and opening hours. There is a free Google Maps embed that loads only when tapped, and a form that saves straight to the Admin Dashboard's Messages page.
- **Gallery:** albums with category filters, a masonry grid of small thumbnails, and a photo viewer that supports the keyboard, swiping and screen readers. Full-size photos download only when opened.
- **Link previews.** Sharing a course or update on Facebook or WhatsApp shows its title, a short description and its cover image.

## How it is built

| Part | Choice | Why |
|---|---|---|
| UI | React 18, TypeScript (strict), Tailwind CSS | Small, typed, consistent |
| Build | Vite, fully static | Cloudflare serves static files for free |
| Data | A ~80-line `fetch` client for the dashboard's REST API | No library needed; the home page's JavaScript is about 80 KB gzipped |
| Fonts | IBM Plex Sans / Plex Sans Condensed + Hind Siliguri for Bangla | Engineering-document feel; proper Bangla rendering |
| SEO | Per-page titles, descriptions, Open Graph, canonical, hreflang, JSON-LD, sitemap, robots | See below |

**How metadata reaches search engines and link previews:**

- **Fixed pages** (Home, About, Courses…) get their own `about.html`, `faq.html`, etc. at build time, with the right title and description already in the HTML.
- **Course, update and album pages** pass through a small Pages Function. It reads that one record from the API and writes its title, description, image and structured data into the HTML before sending it. If the database is slow (over 2.5 s) or down, the normal page is sent unchanged and loads its data in the browser.
- **`/sitemap.xml`** is generated live from the database, so new courses and updates are listed without a rebuild.
- **`/robots.txt`** allows indexing on the main address. When a custom domain is set, it asks search engines to ignore the `*.pages.dev` copy, so results are not split across two addresses.

**Visual identity.** Deep navy with a faint engineering grid, white surfaces, electric-cyan traces and a green "status LED" accent. The hero is an IC package whose output traces run to the center's real course names, with an oscilloscope strip (square pulses turning into a sine wave) underneath. Down the home page, a trace connects the sections and fills as you scroll, and each section's node lights as it comes into view.

**Motion.** All of it is CSS and inline SVG, with no animation library, and it lives in the "Motion" part of `src/index.css`:

- *Current.* Orange pulses (the logo's colour, `spark`) run along the cables in the hero photo, the hero's circuit and the oscilloscope strip (`decor/PowerLines`, `HeroSchematic`, `Waveform`, all using `Comet`). The cable paths in `PowerLines.tsx` are traced on `image/bg.webp`, so **if you replace that photo, redraw or remove the paths**.
- *Equipment.* A running motor on inner page headers (`decor/Motor`), a three-phase oscilloscope in the contact section (`decor/Scope`) and small working drawings beside the four reasons (`home/WhyIcon`, same order as `why.items`).
- *Motion blur.* Pulses leave a trail, the motor's rotor smears as it turns, and content, photos and page changes move from blurred to sharp (`ui/Reveal`). The blur is lighter on phones, and most looping drawings pause when off screen.
- *Reduce motion.* Visitors who turn this setting on see everything at once, without movement.

---

## Project structure

```
mpower-website/
├── functions/                  Cloudflare Pages Functions (only these URLs run code)
│   ├── _lib.ts                 API read, head injection, caching, fallbacks
│   ├── courses/[slug].ts       Link preview + Course structured data
│   ├── updates/[slug].ts       Link preview + NewsArticle structured data
│   ├── gallery/[slug].ts       Link preview for albums
│   ├── sitemap.xml.ts
│   └── robots.txt.ts
├── public/
│   ├── _headers                Security headers (CSP etc.) and caching
│   ├── _routes.json            Limits Functions to the URLs above
│   ├── favicon.svg
│   └── og-default.png          Preview image when an item has no photo
├── src/
│   ├── assets/
│   ├── components/             CourseCard, UpdateCard, GalleryGrid, Lightbox, LanguageSwitcher,
│   │   ├── layout/             Navbar, Footer, ContactForm, FAQAccordion, InstructorCard,
│   │   ├── home/               SuccessStoryCard, AlbumCard, ContactDetails, MapEmbed,
│   │   ├── decor/              ShareButtons; hero schematic, waveform, placeholders
│   │   └── ui/                 Section (trace rail), PageHeader, Img, Icon, feedback states
│   ├── pages/                  One file per route (all except Home are loaded on demand)
│   ├── lib/
│   │   ├── api.ts              Read-only REST client + contact insert
│   │   ├── i18n/               bn.ts (default), en.ts — all interface text
│   │   └── seo/                routes.json (page titles), head.ts (shared with Functions)
│   ├── services/               courses, content, updates, gallery, contact
│   ├── hooks/                  useData (cache), useSeo, useSettings, useDialog, useInView
│   ├── types/                  Public row types
│   └── utils/                  Text (paragraphs, safe links), contact links, cn
├── .env.example
└── vite.config.ts              Also writes the per-page HTML files after the build
```

---

## Deployment

You need a computer, a free GitHub account, a free Cloudflare account and the address of the Admin Dashboard. If the Admin Dashboard is not set up yet, do that first by following its README. This takes about 45 minutes.

### Part A: Your computer

**1. Install Node.js.** Download the LTS version (20 or newer) from <https://nodejs.org>. Then check it in a terminal:

```bash
node -v
npm -v
```

**2. Get the code.** Install Git from <https://git-scm.com>, then either clone your repository:

```bash
git clone https://github.com/<you>/mpower-website.git
cd mpower-website
```

or unzip the project folder, open a terminal inside it, and run `git init`.

**3. Install the dependencies.**

```bash
npm install
```

### Part B: Connect to the Admin Dashboard

**4–7. Set up the Admin Dashboard first** by following its README. It holds the database, the rules about what visitors may read, and the photos.

**8. Add the environment variables locally.** Copy `.env.example` to `.env.local`. Nothing in it is secret.

**9. Run it locally.**

```bash
npm run dev
```

Open <http://localhost:5173>. You should see the courses and settings entered in the Admin Dashboard. Then try a production build:

```bash
npm run build
npm run preview
```

### Part C: GitHub

**10. Create a GitHub repository.** On GitHub choose **New repository**, name it `mpower-website`, and make it **Private** or Public. The code has no secrets; private just keeps it tidy. Don't add a README.

**11. Push the code.**

```bash
git add .
git commit -m "Public website"
git branch -M main
git remote add origin https://github.com/<you>/mpower-website.git
git push -u origin main
```

Check on GitHub that **no** `.env.local` file was uploaded.

### Part D: Cloudflare Pages

**12. Create the Pages project.** In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages**.

**13. Connect GitHub.** Choose **Connect to Git**, authorise Cloudflare to see the repository, and select `mpower-website`.

**14. Configure the build.**

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | None (or Vite) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(empty)* |

The `functions/` folder is detected and deployed automatically. `public/_routes.json` makes sure only the course, update and album pages, the sitemap and robots.txt use it. Everything else is a free static file.

**15. Add the environment variables.** Under **Settings → Variables and Secrets**, add these to both **Production** and **Preview**. They are read by the build *and* by the Functions.

| Name | Value |
|---|---|
| `VITE_API_URL` | address of the API, e.g. `https://mpower-api-0927.onrender.com` |
| `VITE_SITE_URL` | `https://<project>.pages.dev` for now (no trailing slash) |
| `NODE_VERSION` | `20` |

`VITE_SITE_URL` makes canonical links, the sitemap and social preview images use full addresses. Facebook and WhatsApp need these.

**16. Deploy.** Click **Save and Deploy**. After about a minute the site is live at `https://<project>.pages.dev`. Check that:

- a course page loads
- the language switch works
- a test message from the contact form appears in the Admin Dashboard under **Messages**

### Part E: Your own domain (optional)

The site works permanently on the free `pages.dev` address. A domain like `mpowerengineer.org` must be bought from a registrar; registration is never free.

**17. Add the custom domain.** In the Pages project, go to **Custom domains → Set up a custom domain**, enter `mpowerengineer.org` (and/or `www.mpowerengineer.org`), and follow the prompts.

**18. Configure DNS through Cloudflare.**

- *If the domain already uses Cloudflare DNS*, Cloudflare adds the record for you. HTTPS is issued automatically within minutes.
- *If it doesn't*, add the domain to Cloudflare (**Add a site**, Free plan). Then, at your registrar, replace the nameservers with the two Cloudflare shows you. This can take a few hours. Return to step 17 once the domain shows as **Active**.
- To use only a subdomain without moving nameservers, add a `CNAME` record at your current DNS provider: `www` → `<project>.pages.dev`.

Then change `VITE_SITE_URL` to `https://mpowerengineer.org` (step 15) and choose **Deployments → Retry deployment**. In **Google Search Console** (free), add the domain and submit `https://mpowerengineer.org/sitemap.xml`.

### Part F: Running the site

**19. Update content through the Admin Dashboard.** Everything visitors see is edited there. Changes appear on the website within about five minutes, and immediately for new visitors. No rebuild is needed.

| On the website | In the Admin Dashboard |
|---|---|
| Courses, fees, classes, duration, class days, photo | Courses (Active or Upcoming are shown; Inactive, Completed and Archived are hidden) |
| Updates and notices | News & updates. Turn on **Published**; a future publish date schedules it |
| Gallery | Gallery: create an album, upload photos, turn on **Published**, choose a cover |
| Instructors | Instructors. **Active** ones are shown, in the order you set |
| Success stories | Success stories. Only **Published** ones are shown |
| FAQ | FAQ. Only **Published** ones are shown, in order |
| Phone, WhatsApp, email, address, hours, links, hero text, footer line | Settings → Website settings |
| About page text | Settings → About page |
| Map on the contact page | Settings → Links → *Map on the contact page*. Paste Google Maps → Share → **Embed a map** → Copy HTML |
| Contact-form messages | Messages |

Fill in **both** English and Bangla where you can. If one is empty, the website shows the other language rather than leaving a gap.

**20. Monitor usage.** In the Neon console, the project page shows database size, storage and traffic against the free limits. Photos use the most.

On Cloudflare, **Workers & Pages → your project → Metrics** shows Function requests. The free tier allows 100,000 per day; only course, update and album pages, the sitemap and robots.txt count.

**21. Keep image storage small.**

- Upload through the Admin Dashboard only. It resizes every photo in the browser before upload (gallery 1600 px plus a 480 px thumbnail, around 200–400 KB in total per photo).
- Each album page in the Admin Dashboard shows its total size. Check the largest ones once a term.
- Don't upload near-duplicates. Pick the best 15–30 photos of an event rather than all 200.
- Delete old albums you no longer need from the Admin Dashboard (this also deletes the files). Download them first with the Admin project's `npm run backup:storage` if you want to keep them.

---

## Editing the fixed texts

Interface wording lives in `src/lib/i18n/bn.ts` (Bangla, the default) and `src/lib/i18n/en.ts`. Both files have the same structure; TypeScript stops the build if a translation is missing.

Lines marked **`// REVIEW`** describe the center itself. These include the "Why M.Power Engineering" points, the About-page sections, the instructors' introduction and the "usually reply within one working day" promise. **Check that every sentence is true before going live**, and change anything that isn't.

Page titles and descriptions for search engines are in `src/lib/seo/routes.json`.

## Privacy and security

- **Visitors' data.** The only personal data handled is what someone types into the contact form. It goes to `contact_messages` through an insert-only permission on five columns. Visitors can never read messages, including their own. A hidden honeypot field and a minimum fill time stop simple bots, and the database rejects duplicates and bursts. The `/privacy` page explains this in both languages.
- **No accounts, no trackers.** There are no analytics, advertising or social-network scripts. Share buttons are plain links. Only the language preference and a cached copy of the public settings are stored in the browser.
- **Private data stays private.** The site never queries students, enrollments, attendance, admins or the activity log. Row Level Security would refuse it anyway.
- **Headers** (`public/_headers`): a strict Content Security Policy (scripts only from this site; images only from this site and the Admin Dashboard; frames only from Google Maps), no framing of the site, HSTS, nosniff and a restrictive Permissions-Policy. If the dashboard's address changes, update it to `img-src` and `connect-src`.
- **Safe content.** Admin-entered text is shown as plain text; only `http(s)` links are made clickable, and they open with `rel="noopener noreferrer nofollow"`. The map accepts only Google's embed URLs.

## Free-tier budget

| Resource | Typical use for this site |
|---|---|
| Cloudflare Pages static requests | Free and unlimited |
| Cloudflare Functions | One per visit to a course, update or album page (plus crawlers). Well under 100,000/day |
| Database reads | Each page makes 1–7 small requests. Results are cached in the browser for 5 minutes, and Functions cache their reads for 1–5 minutes |
| Photo storage / traffic | Thumbnails everywhere; full photos only in the viewer; the map loads only on tap |

There are no realtime subscriptions and no polling.

## Troubleshooting

| Problem | Fix |
|---|---|
| Pages show "This section could not load" | Check `VITE_API_URL` in Cloudflare, then redeploy (it is built into the files). Check that the Admin Dashboard opens. |
| Courses are missing | Only *Active* and *Upcoming* courses are public. Check the status in the Admin Dashboard. |
| An update doesn't appear | It must be **Published** and its publish date must have passed (Bangladesh time). |
| An album doesn't appear | It must be **Published** and contain at least one photo. |
| Facebook shows an old preview | Paste the link into <https://developers.facebook.com/tools/debug/> and click **Scrape again**. |
| Preview image missing | Set `VITE_SITE_URL` (step 15) and redeploy. Give the update or course a cover image. |
| Course pages show the generic title when shared | Make sure the `functions/` folder was deployed (Pages → Functions tab). |
| Map doesn't show | The link must start with `https://www.google.com/maps/embed?`. Use **Embed a map**, not the normal share link. |
| "Cannot find module @rollup/rollup-…" during `npm run build` | A known npm bug. Delete `node_modules` and `package-lock.json`, then run `npm install` again. |
| Run all type checks | `npm run typecheck` (site and Functions) |
