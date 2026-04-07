# tillit.se — Claude Code handoff document
*For technical scaffolding of the Astro site*

---

## What this is

tillit.se is a Swedish-language public education website about informed trust in the
digital age. It covers three interconnected topics: personal cyber security and scam
resilience, propaganda and media literacy, and AI literacy. It is written and owned by
Mattias Irving, journalist and communicator.

This document is a handoff to Claude Code to scaffold the initial Astro project,
commit it to the existing GitHub repo, and configure Netlify deployment.

**The repo already exists:** https://github.com/Oenig138/tillit

---

## Technical stack

- **Framework:** Astro (latest stable)
- **Content:** Astro Content Collections — Markdown files with frontmatter
- **Hosting:** Netlify (free tier, auto-deploy on push to main)
- **Domain:** tillit.se (to be pointed at Netlify after deploy)
- **Styling:** CSS custom properties — no framework, hand-written global.css
- **Language:** Swedish throughout, including URL slugs

No CMS interface. Content is authored as Markdown files and committed to the repo,
either manually or by Claude Code/Chat in future sessions.

---

## Design principles

The site serves a broad Swedish audience including elderly and digitally inexperienced
readers. Design must reflect this without condescension.

- Large, readable body text (minimum 18px, ideally 20px for article body)
- High contrast — near-black on warm off-white, not pure #000 on #fff
- Generous whitespace and line height
- Clear, simple navigation — never more than two levels deep
- No carousels, no modals, no animated distractions
- Mobile-first and fully responsive
- Fast — no heavy JavaScript, no tracking, no analytics scripts

**Color palette (from the poster):**
- Background: `#F8F6F1` (warm off-white)
- Text: `#161616` (near-black)
- Accent: `#DC5028` (muted red-orange — used for headings, highlights, links)
- Divider/subtle: `#C8C3B9`

**Typography:**
- Body and UI: system sans-serif stack as fallback; load Inter from Google Fonts
  (weights: 400, 600, 700)
- Headings: bold weight, generous size scale
- The word TILLIT in the logo/header treatment should reflect its palindrome quality —
  vertically symmetrical, compact. A simple typographic treatment in the accent color
  is sufficient; no complex logomark needed at this stage.

---

## Repo structure to scaffold

```
tillit/
├── src/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── om-sajten.astro
│   │   ├── verktygsladan.astro
│   │   ├── skydda-dig/
│   │   │   └── index.astro
│   │   ├── tank-kritiskt/
│   │   │   └── index.astro
│   │   └── forsta-ai/
│   │       └── index.astro
│   ├── layouts/
│   │   ├── Base.astro
│   │   └── Article.astro
│   ├── components/
│   │   ├── Nav.astro
│   │   └── SectionCard.astro
│   └── styles/
│       └── global.css
├── content/
│   ├── config.ts
│   ├── skydda-dig/
│   │   ├── qr-koder.md
│   │   ├── skadliga-lankar.md
│   │   ├── natfiske.md
│   │   ├── auktoritativa-meddelanden.md
│   │   ├── farliga-annonser.md
│   │   ├── social-manipulation.md
│   │   ├── bluffligor.md
│   │   └── deepfake-samtal.md
│   ├── tank-kritiskt/
│   │   ├── rubrikteknik.md
│   │   ├── politiskt-sprak.md
│   │   ├── populism.md
│   │   ├── desinformation.md
│   │   ├── koordinerade-kampanjer.md
│   │   ├── deepfakes-visuellt.md
│   │   └── algoritmiska-miljoer.md
│   └── forsta-ai/
│       ├── vad-ar-en-sprakmodell.md
│       ├── att-anvanda-ai-val.md
│       ├── ai-genererat-innehall.md
│       ├── ai-i-bedrägerier.md
│       ├── algoritmiska-system.md
│       └── kritisk-ai-anvandare.md
├── public/
│   ├── infografik/
│   │   └── .gitkeep
│   └── favicon.svg
├── astro.config.mjs
├── package.json
├── netlify.toml
└── README.md
```

---

## Content frontmatter schema

Every content Markdown file should conform to this frontmatter schema,
defined in `content/config.ts` using Astro's Zod schema:

```yaml
---
title: "Rubrik på svenska"
section: "skydda-dig" | "tank-kritiskt" | "forsta-ai"
order: 1          # controls sequence within section
description: "One-sentence summary for meta and section index pages"
infografik: "filnamn.png"   # optional, references public/infografik/
draft: true       # all placeholder pages start as draft: true
lastUpdated: 2026-04-07
---
```

Draft pages are built but not linked from navigation — they exist in the repo
but don't surface to readers until `draft: false`.

---

## Page content (placeholder text)

All 21 content pages should be created as drafts with placeholder body text.
Placeholder format:

```markdown
---
[frontmatter as above]
---

*Den här sidan är under uppbyggnad. Innehåll kommer snart.*

<!-- PLACEHOLDER: [kort beskrivning av vad sidan ska innehålla] -->
```

The HTML comment gives Claude Code and Claude Chat clear instructions for
what to write when copy sessions begin.

---

## Pages to build with real content now

The following pages should have actual content at launch, not placeholders:

**index.astro — Startsidan**
- Tagline: "Tillit är inte naivitet. Det är en färdighet."
- One-paragraph introduction explaining what the site is and who it's for
- Three section cards linking to the three legs, each with a two-sentence description
- Tone: warm, direct, no alarm language

**om-sajten.astro — Om sajten**
Content to include:
- What the site is and why it exists
- Editorial principle: "Vi svarar inte på om något är sant eller falskt.
  Vi förklarar hur du själv kan avgöra det."
- Explicit note that claiming easy binary answers is itself a manipulation technique
- Brief bio: Mattias Irving, journalist och kommunikatör
- Note that the site is updated regularly and that third-party resources in
  Verktygslådan are reviewed with the same critical eye the site teaches

**verktygsladan.astro — Verktygslådan**
- Brief intro: external resources we find useful, reviewed critically
- Listed resources (with caveat that these are reviewed and may be updated):
  - Snopes (engelska) — faktagranskning av virala påståenden, lång meritlista,
    notera att metodiken bör granskas precis som allt annat
  - Media Bias/Fact Check — kartlägger politisk slagsida hos mediehus, har egna
    metodikkritiker värda att känna till
  - InVID / WeVerify — verifiering av bilder och video
  - Google omvänd bildsökning — snabb visuell faktakoll
- Closing note: "Tillit.se rekommenderar dessa resurser men garanterar inte deras
  innehåll. Använd samma kritiska blick på dem som på allt annat."

**skydda-dig/index.astro, tank-kritiskt/index.astro, forsta-ai/index.astro**
Each section index should have:
- Section title and two-paragraph introduction
- Cards/list linking to all pages in the section, with description
- Ordered by the `order` frontmatter field

---

## Navigation structure

Top navigation (all pages):
- TILLIT (home, logotype treatment)
- Skydda dig
- Tänk kritiskt
- Förstå AI
- Verktygslådan
- Om sajten

Section pages have a secondary nav listing all articles in that section.
Article pages show: which section they belong to, and prev/next links
within the section.

---

## Netlify configuration

`netlify.toml` should contain:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Netlify auto-deploy should be configured to trigger on push to `main`.

---

## QR code note

The printed poster (already designed, separate file) currently uses a placeholder URL
(qrkollen.se). Once tillit.se is live and the `skydda-dig/qr-koder` page is published,
the poster needs to be regenerated with `https://tillit.se/skydda-dig/qr-koder` as the
QR code target. Flag this in the repo as an open task.

---

## What Claude Code should NOT do

- Do not add analytics, tracking pixels, or cookie banners
- Do not add a comment system
- Do not add social sharing buttons
- Do not use a CSS framework (Tailwind, Bootstrap etc) — hand-write global.css
- Do not add JavaScript beyond what Astro requires for its own routing
- Do not generate actual article copy beyond what is specified above —
  placeholders only for the 21 content pages

---

## Definition of done for this session

- [ ] Astro project initialised with the structure above
- [ ] All 21 content .md files created as drafts with placeholder text
- [ ] index.astro, om-sajten.astro, verktygsladan.astro with real content
- [ ] Three section index pages with real introductions
- [ ] Base.astro and Article.astro layouts working
- [ ] Nav.astro with correct Swedish links
- [ ] global.css with color palette and typography from this document
- [ ] netlify.toml present and correct
- [ ] README.md with brief project description and local dev instructions
- [ ] All files committed and pushed to https://github.com/Oenig138/tillit
- [ ] Site builds without errors (`npm run build` passes)
