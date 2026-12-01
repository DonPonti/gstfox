# GstFox Static Website

Static, client-side GST invoice generator and GST reference site built with **Eleventy (11ty) v3**, Nunjucks, Markdown, plain CSS, and vanilla JavaScript. Output builds into `_site` for Cloudflare Pages.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:8080`.

## Production build & tests

```bash
npm test
npm run build
```

`_site/` contains the pre-rendered, minified static site ready for Cloudflare Pages.

## Project layout

- `src/_data/site.json` — site name, URL, navigation, footer links, disclaimers.
- `src/_data/hsnSacCodes.json` — 204 common HSN and SAC codes for the finder tool.
- `src/_includes/layouts/` — `base.njk`, `tool.njk`, `article.njk`.
- `src/_includes/components/` — header, footer, breadcrumbs, contents-list, faq, related-tools, seo-head, invoice-tool, error-summary, inset-text, warning-text.
- `src/assets/css/main.css` — single hand-written stylesheet (GOV.UK/USWDS-inspired utilitarian style + print CSS).
- `src/assets/js/` — `invoice-calc.js` (pure logic), `invoice-tool.js`, `gst-calculator.js`, `hsn-finder.js`, `nav.js`, plus self-hosted `vendor/jspdf.umd.min.js` and `vendor/qrcode.js`.
- `src/tools/` — tool landing pages (mapped to root permalinks like `/credit-note-under-gst/`).
- `src/guides/` — guide articles under `/guides/<slug>/`.
- `src/pages/` — static pages (`/about/`, `/contact/`, `/privacy-policy/`, `/terms/`).

## Add a new page in under 2 minutes

### Option A: Add a new invoice tool landing page

1. Create `src/tools/your-tool-slug.md`.
2. Copy the front matter template below and update `permalink`, `title` (under 60 chars), `description` (under 155 chars), `h1`, and `toolConfig`:

```markdown
---
layout: layouts/tool.njk
schemaType: SoftwareApplication
permalink: /your-tool-slug/
order: 10
title: "Your tool title | GstFox"
description: "Concise meta description under 155 characters."
h1: "Your tool heading"
lede: "One-sentence summary of what this tool generates."
date: 2026-12-01
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "All tools", url: "/tools/" }
  - { label: "Your tool heading", url: "/your-tool-slug/" }
toolConfig:
  preset: "your-preset"
  docTitle: "TAX INVOICE"
  taxMode: "auto" # auto | igst | zero_rated | none
  defaultGst: 18
  defaultUnit: "Nos"
  defaultNotes: "Default invoice notes."
  invPrefix: "INV"
toc:
  - { id: "section-one", label: "Section one" }
relatedLinks:
  - { label: "Free GST invoice generator", url: "/", desc: "Standard GST invoice" }
faqs:
  - q: "Example question?"
    a: "Plain direct answer."
---

## Section one

Your Markdown content here.
```

3. Add the link to `src/_data/site.json` (`footerTools`) if you want it in the footer.
4. Run `npm run build`. Eleventy adds it to `/tools/` and `sitemap.xml` automatically.

### Option B: Add a new guide article

1. Create `src/guides/your-guide-slug.md` with `layout: layouts/article.njk`, `schemaType: Article`, `permalink: /guides/your-guide-slug/`, `title`, `description`, `h1`, `breadcrumbs`, `toc`, and `faqs`.
2. Run `npm run build`. Eleventy adds it to `/guides/` and `sitemap.xml` automatically.
