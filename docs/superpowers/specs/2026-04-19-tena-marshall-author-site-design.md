# T.E. Marshall Author Site — Design

**Date:** 2026-04-19
**Status:** Approved (pending user review of this document)
**Repo:** https://github.com/WhyLiveTodayLLC/tenalemarshall
**Domain:** temarshallauthor.com (owned by Tena)
**Hosting:** Vercel

## Goal

Replace Tena Marshall's old single-page subscribe site with a polished, single-page author site that introduces her debut novel *Song of the Sea Serpent* (Book One of an as-yet-unnamed series) and captures interested readers' contact info into her Gmail inbox.

## Non-Goals

- No multi-page navigation (single scroll for now; structure leaves room to expand into pages later)
- No CMS, no database, no subscriber storage on our side
- No blog, events page, or shop in v1
- No analytics in v1 (can be added later)

## Audience

Readers who land on temarshallauthor.com — likely from Tena's Instagram (`@t.e.marshall.author`), word-of-mouth, or future marketing. They should immediately understand: who she is, what book is coming, and how to be notified.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Google Fonts**: Caveat (hand-lettered name), Playfair Display (serif headlines), Inter (sans body)
- **Formsubmit.co** for form-to-email (zero config — no API keys, no app passwords)
- **Vercel** for hosting & auto-deploy from `main`

### Why Formsubmit.co (not Resend, not Gmail SMTP)

- Tena explicitly does not want to create third-party app passwords or sign up for additional services
- Formsubmit.co requires zero account creation — first form submission triggers a one-time confirmation email to `tenalemarshall@gmail.com`; she clicks once and submissions land in her inbox forever
- Trade-off accepted: Formsubmit.co branding may appear in confirmation email, and there's a third-party dependency. Acceptable for v1; can swap to Resend later if needed.

## Page Structure (single-page scroll)

```
[Hero]
  - Background: soft watercolor wash (sea-blue → cream gradient + subtle texture)
  - Tena's photo (assets/images/tena-portrait.jpg) — softly framed, slightly off-center
  - Hand-lettered name: "Tena Marshall" (Caveat font, large)
  - Sub-line: "Author of Song of the Sea Serpent" (Playfair italic)
  - CTA button: "Be the first to know" → smooth scroll to #subscribe

[About]
  - Section heading: "About"
  - Placeholder bio paragraph (clearly marked TODO in content file)
  - Generous whitespace

[The Book]
  - Section heading: "The Book"
  - Two-column on desktop / stacked on mobile:
    - Left: book cover placeholder (decorated rectangle, "Cover Coming Soon" label)
    - Right: title "Song of the Sea Serpent", "Book One of [Series TBD]", short teaser paragraph (placeholder), "Coming Soon" tag
  - Optional pre-order button slot (hidden until she has a link)

[Subscribe]
  - Section heading: "Stay in the loop"
  - Sub-copy: "Subscribe below and I'll let you know when I have updates on the book."
  - Form fields: First Name (required), Last Name (required), Email (required, validated)
  - Submit button: "Subscribe"
  - Success state: AJAX submission — form is replaced inline with "Thanks for subscribing! 🌊" (user stays on the page, no redirect)
  - Honeypot field for bots

[Footer]
  - Instagram link → https://www.instagram.com/t.e.marshall.author
  - Copyright: © {currentYear} Tena Marshall
```

## Visual System

**Direction:** Watercolor & Whimsy — soft sea blues fading into mist, hand-lettered author name, dreamy and inviting. Suggests YA fantasy / middle-grade adventure.

**Color palette:**
- `--ink`: #1a3a52 (deep ocean — body text on light backgrounds)
- `--sea-deep`: #2c5f7c (accent / link color)
- `--sea-mid`: #6a9bb0 (mid-tone wash)
- `--sea-soft`: #b8d8e3 (background wash)
- `--mist`: #e8f0f4 (very pale background)
- `--cream`: #f7f1e3 (paper-like background)
- `--sand`: #e6dcc6 (warm neutral)
- `--white`: #ffffff

**Typography:**
- **Display (name):** Caveat, 64–96px, weight 500
- **Headlines:** Playfair Display, 32–48px, weight 600 (italic for sub-lines)
- **Body:** Inter, 16–18px, weight 400, line-height 1.6
- **Small caps / labels:** Inter, 11–12px, letter-spacing 0.2em, uppercase

**Motifs (subtle, reusable):**
- Soft watercolor wash backgrounds (CSS gradients + low-opacity SVG noise)
- Thin gold-cream divider lines between sections
- A subtle wave SVG separator at the bottom of the Hero section

## Form Architecture

```
Subscribe form (client component)
  ↓ AJAX POST (fetch)
https://formsubmit.co/ajax/tenalemarshall@gmail.com
  ↓
Formsubmit relays → tenalemarshall@gmail.com inbox
  ↓
JSON response → form swaps to inline "Thanks for subscribing!" state
```

**Form fields:**
- `first_name` (text, required)
- `last_name` (text, required)
- `email` (email, required, validated)
- `_honey` (hidden honeypot, must remain empty)
- `_subject` (hidden, "New subscriber from temarshallauthor.com")
- `_template` (hidden, "table" — clean inbox formatting)
- `_captcha` (hidden, "false" — disabled for v1; can enable later if spam appears)

Note: AJAX endpoint (`/ajax/`) returns JSON instead of redirecting — no `_next` field needed.

**Validation:**
- Client-side: HTML5 `required` + `type="email"` + simple regex
- Server-side: handled by Formsubmit.co
- Bot defense: honeypot field

## Content (placeholders)

All editable copy lives in `content/site.ts` so Tena (or whoever helps her) can swap text without touching layout code.

```ts
export const site = {
  authorDisplayName: "Tena Marshall",
  authorPenName: "T.E. Marshall",
  tagline: "Author of Song of the Sea Serpent",
  bio: "[TODO: Tena's bio paragraph goes here.]",
  book: {
    title: "Song of the Sea Serpent",
    series: "[TODO: Series name]",
    bookNumber: "Book One",
    teaser: "[TODO: 2–3 sentence teaser of the book.]",
    status: "Coming Soon",
    preorderUrl: null, // when set, shows pre-order button
    coverImage: null,  // when set, replaces "Cover Coming Soon" placeholder
  },
  email: "tenalemarshall@gmail.com",
  socials: {
    instagram: "https://www.instagram.com/t.e.marshall.author",
  },
};
```

## Project Structure

```
tenalemarshall/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Single-page composition (Hero+About+Book+Subscribe+Footer)
│   ├── globals.css         # Tailwind + custom CSS variables
│   └── favicon.ico
├── components/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── BookSection.tsx
│   ├── SubscribeForm.tsx
│   ├── Footer.tsx
│   └── WatercolorWash.tsx  # Reusable background SVG/gradient
├── content/
│   └── site.ts             # All editable copy
├── assets/
│   └── images/
│       └── tena-portrait.jpg
├── public/
│   └── (static assets, favicon, etc.)
├── tailwind.config.ts      # Custom colors, fonts, spacing
├── next.config.mjs
├── tsconfig.json
├── package.json
└── README.md               # Setup, deploy, DNS, content-edit instructions
```

## Responsive Behavior

- **Mobile-first** (≥ 320px). Single column throughout, stacked sections.
- **Tablet** (≥ 768px): Hero photo and text become two-column. Book section stays stacked.
- **Desktop** (≥ 1024px): Book section becomes two-column (cover left, info right). Max content width 1200px, centered.
- **Large desktop** (≥ 1440px): Add side margin, increase font sizes slightly.

## Accessibility

- Semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`, single `<h1>` (Tena's name in hero).
- All images have descriptive `alt` text.
- Color contrast meets WCAG AA on body text (`#1a3a52` on `#f7f1e3` = 11:1).
- Form labels associated with inputs (not just placeholders).
- Focus states visible on all interactive elements.
- Smooth-scroll respects `prefers-reduced-motion`.

## SEO / Metadata

- `<title>`: "Tena Marshall — Author of Song of the Sea Serpent"
- `<meta description>`: Tagline + short blurb
- Open Graph tags: title, description, image (Tena's portrait), URL, type=website
- Twitter Card: summary_large_image
- `robots.txt`: allow all
- `sitemap.xml`: single-page (auto-generated)

## Deploy & Domain

1. Push code to `github.com/WhyLiveTodayLLC/tenalemarshall` `main` branch
2. Tena (or someone with access) connects the repo to Vercel — defaults work, no env vars needed
3. In Vercel dashboard, add custom domain `temarshallauthor.com`
4. At her domain registrar, update DNS:
   - `A` record: `@` → `76.76.21.21`
   - `CNAME`: `www` → `cname.vercel-dns.com`
5. Wait for DNS propagation + Vercel auto-issues SSL cert
6. First time someone submits the form, Formsubmit emails `tenalemarshall@gmail.com` for one-click confirmation

All these steps go in `README.md` with screenshots-friendly numbering.

## Future Extensions (out of scope for v1)

- Blog/News section (Markdown-based)
- Multi-book pages when Book Two arrives
- Events / appearances page
- Newsletter integration (Mailchimp/ConvertKit) replacing Formsubmit
- Goodreads / Amazon author page links
- Open Graph image generation per-page
