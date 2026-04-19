# temarshallauthor.com

Multi-page author site for **Tena Marshall** (T.E. Marshall), introducing her debut novel *Song of the Sea Serpent* and her work-in-progress *Fintan's Story*.

Built with Next.js 16 (App Router) + TypeScript + Tailwind CSS. Deploys to Vercel. Subscribe form sends submissions to `tenalemarshall@gmail.com` via Formsubmit.co (no API keys required).

---

## Pages

- **`/`** — Home: hero, short bio teaser, featured book, praise, latest news, subscribe
- **`/about`** — Full bio, awards, press
- **`/books`** — Grid of all books
- **`/books/[slug]`** — Individual book page (Song of the Sea Serpent, Fintan's Story)
- **`/news`** — All news/updates

---

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Editing site content

All copy is in **`content/site.ts`** — change text there and the site updates everywhere it's used. Things currently marked `TODO:`:

**Author**
- `shortBio` — one-sentence intro shown on the home hero
- `bio` — array of paragraphs for the About page

**Books** (each entry under `books`)
- `series`, `bookNumber` — set per book
- `teaser`, `longDescription` — short and long descriptions
- `releaseDate`, `status`
- `preorderUrl` — when set, a "Pre-order" button appears
- `coverImage` — when set to a path under `/public` (e.g. `"/cover-sea-serpent.jpg"`), it replaces the placeholder cover

**Awards** — `awards` array. Each entry has `title`, `organization`, `year`, `description`.

**Press** — `press` array of `{ quote, attribution }`.

**News** — `news` array of posts (newest first). Each has `slug`, `title`, `date`, `excerpt`, `body` (array of paragraphs).

To add a new book: append a new object to the `books` array. The book page (`/books/<slug>`) is generated automatically.

To swap the portrait: replace `public/tena-portrait.jpg` with the new image (same filename).

---

## Deploy to Vercel

1. **Push this repo to GitHub** (`WhyLiveTodayLLC/tenalemarshall`).
2. **Import the repo in Vercel** — go to [vercel.com/new](https://vercel.com/new), pick the GitHub repo. Defaults work; no env vars needed.
3. **Add the custom domain** in Vercel → Project → Settings → Domains → `temarshallauthor.com` (and `www.temarshallauthor.com`).
4. **Update DNS at the domain registrar:**
   - `A` record: `@` → `76.76.21.21`
   - `CNAME` record: `www` → `cname.vercel-dns.com`
5. Wait for DNS to propagate (usually minutes, can take up to 24h). Vercel auto-issues an SSL certificate.

---

## Activating the subscribe form

The first time anyone submits the form, **Formsubmit.co will send a one-click confirmation email to `tenalemarshall@gmail.com`**. Tena needs to click the link in that email *once* to activate the endpoint. After that, every submission lands in her inbox automatically.

To test before going live: fill out the form, check Gmail for the confirmation email, click it. Submissions will then arrive formatted as a clean table.

If spam ever becomes a problem, change `_captcha: "false"` to `_captcha: "true"` in `components/SubscribeForm.tsx` to enable Formsubmit's reCAPTCHA.

---

## Project structure

```
app/
  layout.tsx               # Root layout, fonts, NavBar + Footer, SEO metadata
  page.tsx                 # Home (single-page composition with teaser sections)
  about/page.tsx           # /about
  books/page.tsx           # /books — grid of all books
  books/[slug]/page.tsx    # /books/<slug> — individual book page
  news/page.tsx            # /news
  globals.css              # Tailwind + watercolor body background
components/
  NavBar.tsx               # Sticky top nav with mobile menu
  Hero.tsx                 # Home hero
  PageHeader.tsx           # Reusable page header (used on About, Books, News)
  About.tsx                # Bio section (teaser or full variant)
  BookSection.tsx          # Featured/full book section + BookCard
  Awards.tsx
  Press.tsx
  NewsList.tsx
  SubscribeForm.tsx
  Footer.tsx
  WatercolorWash.tsx       # Reusable background wash + wave divider
content/
  site.ts                  # All editable copy
public/
  tena-portrait.jpg
```

---

## Future additions

When books have covers, release dates, or buy links — update `content/site.ts`. To add an Events page or change navigation, edit the `nav` array in `content/site.ts` and add a matching route under `app/`.
