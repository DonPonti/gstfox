---
layout: layouts/article.njk
permalink: /privacy-policy/
title: "Privacy policy | GstFox"
description: "GstFox uses no cookies, no analytics, and no server storage. All invoice data stays locally in your browser."
h1: "Privacy policy"
lede: "GstFox does not collect, track, or upload the data you type into the invoice generator."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "Privacy policy", url: "/privacy-policy/" }
relatedLinks:
  - { label: "Terms of use", url: "/terms/", desc: "Conditions for using GstFox" }
  - { label: "Free GST invoice generator", url: "/", desc: "Create an invoice locally" }
---

## No server-side data collection

GstFox is a static website. When you fill in seller details, buyer details, GSTINs, line items, bank details, or upload a logo or signature image, all processing takes place locally inside your browser. No form fields are sent to any GstFox server or third-party API.

## No cookies and no tracking

GstFox sets zero cookies. We do not run Google Analytics, advertising trackers, session replay scripts, or third-party font/script CDNs.

## Browser local storage

By default, your browser's `localStorage` is used only on your own device to remember your business profile (seller name, address, GSTIN, state, bank details, logo, signature) and your active invoice draft so you do not lose work on refresh.

- You can uncheck **Save seller details and bank info in this browser** at any time.
- You can erase all saved profile data and drafts immediately by clicking **Clear saved data**.

## Standard web server logs

Like any static website hosted on Cloudflare Pages, basic HTTP request logs (such as IP address, requested URL, and timestamp) may be processed temporarily by the hosting provider for security and DDoS protection. Those logs never contain any form inputs or invoice data.
