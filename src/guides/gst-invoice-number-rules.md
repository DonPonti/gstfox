---
layout: layouts/article.njk
schemaType: Article
permalink: /guides/gst-invoice-number-rules/
order: 5
title: "GST invoice number rules and format (Rule 46) | GstFox"
description: "Rules for GST invoice numbering in India: 16-character limit, allowed characters, financial year resets, multiple series, and cancelled bills."
h1: "GST invoice number rules and format"
lede: "How to format consecutive invoice serial numbers under Rule 46(b), handle cancelled invoices, and reset safely each April."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "Guides", url: "/guides/" }
  - { label: "GST invoice number rules", url: "/guides/gst-invoice-number-rules/" }
toc:
  - { id: "legal-requirements-under-rule-46b", label: "Legal requirements under Rule 46(b)" }
  - { id: "recommended-formats-within-16-characters", label: "Recommended formats within 16 characters" }
  - { id: "resetting-series-on-1-april", label: "Resetting series on 1 April" }
  - { id: "handling-cancelled-invoices-and-gaps", label: "Handling cancelled invoices and gaps" }
  - { id: "separate-series-for-credit-notes-and-branches", label: "Separate series for credit notes and branches" }
relatedLinks:
  - { label: "Mandatory fields on a GST invoice (Rule 46)", url: "/guides/mandatory-fields-gst-invoice-rule-46/", desc: "Full checklist of all Rule 46 invoice fields" }
  - { label: "Free GST invoice generator", url: "/", desc: "Enter your custom sequential invoice number" }
  - { label: "Credit note under GST", url: "/credit-note-under-gst/", desc: "Use a dedicated CN- series for credit notes" }
  - { label: "Proforma invoice generator", url: "/proforma-invoice-generator/", desc: "Keep PI- quotes outside your Tax Invoice sequence" }
faqs:
  - q: "What is the maximum length of a GST invoice number?"
    a: "Under Rule 46(b) of the CGST Rules, 2017, a GST invoice number must not exceed 16 characters. Going beyond 16 characters can also cause rejections when uploading B2B invoices to the GST portal or e-way bill system."
  - q: "Which special characters are allowed in a GST invoice number?"
    a: "Only alphabets (A–Z), numerals (0–9), hyphen (-), and forward slash (/) are explicitly permitted under Rule 46(b). Avoid spaces, dots, hash symbols (#), underscores, or brackets."
  - q: "Must I reset my invoice numbers on 1 April every year?"
    a: "Rule 46(b) requires the serial number to be unique for a financial year (1 April to 31 March). Most businesses include the financial year in the prefix (such as 26-27/001 or GF26/0001) and restart at 001 on 1 April so each year stays self-contained and clean."
  - q: "Can I maintain multiple invoice series (for example, retail vs wholesale)?"
    a: "Yes. Rule 46(b) expressly allows 'one or multiple series' within the same financial year, provided every series stays consecutive and unique, and all series ranges are reported in Table 13 (Documents Issued) of GSTR-1."
  - q: "What if I accidentally make a mistake on an invoice number before sending it?"
    a: "If you cancel an already-numbered invoice before issuing it, mark it as 'Cancelled' in your records and report the serial number in the Cancelled count in Table 13 of GSTR-1 rather than reusing or deleting the number silently."
---

## Legal requirements under Rule 46(b)

Rule 46(b) of the CGST Rules, 2017 lays down four strict rules for every GST Tax Invoice number (and the same principle applies to Bills of Supply, Credit Notes, and Debit Notes under Rules 49 and 53):

1. **Maximum 16 characters:** Including letters, digits, hyphens, and slashes.
2. **Allowed characters only:** Letters (`A–Z`), numbers (`0–9`), hyphen (`-`), and slash (`/`). Do not use spaces, underscores (`_`), commas, or `#`.
3. **Consecutive serial order:** Numbers must run sequentially (`001`, `002`, `003`, ...) in one or multiple series.
4. **Unique per financial year:** No two invoices in the same GSTIN during a financial year (1 April to 31 March) can share the same invoice number.

## Recommended formats within 16 characters

Pick a short, consistent prefix that includes the financial year so you never repeat a number across years:

| Format example | Character count | Good for |
| --- | --- | --- |
| `INV/26-27/0001` | 14 chars | General small business (up to 9,999 invoices/year) |
| `2627-INV-0001` | 13 chars | Alphabetical sorting in spreadsheets |
| `RET/26-27/00001` | 15 chars | Retail counter series (up to 99,999/year) |
| `EXP-2627-001` | 12 chars | Dedicated export invoice series |
| `CN/26-27/001` | 12 chars | Dedicated Credit Note series |

Notice that GstFox suggests a timestamped default like `INV-20261201-101` (16 characters) so quick one-off drafts stay within the 16-character limit, and lets you type your exact sequential number (for example, `INV/26-27/0042`).

## Resetting series on 1 April

Every Indian financial year runs from **1 April to 31 March**. On 1 April:

- Update the financial-year code in your prefix (for example, from `26-27` to `27-28`).
- Reset the running counter back to `0001` (or `001`).
- Record the closing serial number of the old year and the opening serial number of the new year in **Table 13 of GSTR-1**.

<div class="gov-inset-text">
  <p>Wait until all March invoices are finalised before issuing April invoices with the new series, and never backdate an April serial number into March.</p>
</div>

## Handling cancelled invoices and gaps

In **Table 13 (Documents Issued)** of GSTR-1, taxpayers report:
- Starting serial number (`From`)
- Ending serial number (`To`)
- Total number issued
- Number **cancelled**
- Net issued (`Total − Cancelled`)

If you generate invoice `INV/26-27/0054` and notice a buyer address error before dispatch, **do not delete `0054`** leaving a gap between `0053` and `0055`. Instead:
- Mark `0054` as **Cancelled** in your register and include `1` in the Cancelled count in Table 13 of GSTR-1.
- Issue the corrected document as `INV/26-27/0055`.

If the invoice has already been accepted by the buyer or filed in GSTR-1, do not cancel it silently — issue a [Credit Note](/credit-note-under-gst/) or [Debit Note](/debit-note-under-gst/) instead.

## Separate series for credit notes and branches

If you operate multiple billing counters, online vs offline sales, or issue Credit Notes, Debit Notes, and Bills of Supply alongside Tax Invoices, maintain a **distinct prefix** for each document type (`INV/`, `BOS/`, `CN/`, `DN/`). Never put Proforma Invoices (`PI/`) inside your Tax Invoice serial range.
