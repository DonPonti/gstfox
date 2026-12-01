---
layout: layouts/tool.njk
schemaType: SoftwareApplication
toolType: hsn-finder
permalink: /hsn-sac-code-finder/
order: 9
title: "HSN & SAC code finder with GST rates (200+ codes) | GstFox"
description: "Search 200+ common Indian HSN codes for goods and SAC codes for services online. Check indicative GST slabs and insert codes into your invoice."
h1: "HSN and SAC code finder"
lede: "Search 200+ frequently used HSN codes (goods) and SAC codes (services), copy codes, or insert them directly into a GST invoice."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "All tools", url: "/tools/" }
  - { label: "HSN and SAC code finder", url: "/hsn-sac-code-finder/" }
toc:
  - { id: "difference-between-hsn-and-sac-codes", label: "Difference between HSN and SAC codes" }
  - { id: "how-many-hsn-digits-are-mandatory", label: "How many HSN digits are mandatory" }
  - { id: "how-to-use-this-finder", label: "How to use this finder" }
  - { id: "worked-example-with-numbers", label: "Worked example with numbers" }
  - { id: "common-hsn-and-sac-mistakes", label: "Common HSN and SAC mistakes" }
relatedLinks:
  - { label: "Free GST invoice generator", url: "/", desc: "Create a Tax Invoice with HSN or SAC codes" }
  - { label: "GST invoice format for freelancers", url: "/gst-invoice-format-for-freelancers/", desc: "Pre-configured for 99xxxx SAC service codes" }
  - { label: "Mandatory fields on a GST invoice (Rule 46)", url: "/guides/mandatory-fields-gst-invoice-rule-46/", desc: "Check HSN/SAC requirements under Rule 46" }
  - { label: "GST calculator", url: "/gst-calculator/", desc: "Calculate CGST, SGST, or IGST for your code rate" }
faqs:
  - q: "What is the difference between an HSN code and a SAC code?"
    a: "HSN (Harmonized System of Nomenclature) is an international coding system used to classify physical goods (such as 8471 for laptops or 5208 for cotton fabric). SAC (Services Accounting Code) is India's 6-digit service classification starting with 99 (such as 998314 for software development)."
  - q: "How many HSN digits must appear on a GST invoice?"
    a: "Under CBIC Notification No. 78/2020-Central Tax (effective 1 April 2021), taxpayers with aggregate turnover up to ₹5 crore must mention at least 4 digits of HSN on B2B invoices (optional on B2C), while taxpayers above ₹5 crore must mention 6 digits on all invoices (B2B and B2C). Confirm any newer updates with your CA or CBIC portal."
  - q: "Do services also need 4 or 6 digits?"
    a: "SAC codes for services are 6 digits starting with 99 (for example, 998314). Using the full 6-digit SAC code on every service invoice and GSTR-1 Table 12 keeps reporting consistent."
  - q: "Are the GST rates shown here guaranteed to be final?"
    a: "No. This finder displays indicative rates for common entries to save time, and some chapters carry split slabs (for example, 5% vs 12% depending on price or packaging). Always check the current CBIC rate notification for your exact item specification."
  - q: "Can I click a result to start an invoice with that code?"
    a: "Yes. Select Use in invoice next to any code to open the GstFox invoice generator with that HSN or SAC code, description, and indicative GST rate pre-filled on the first line item."
---

## Difference between HSN and SAC codes

Under GST, every item sold on a Tax Invoice or Bill of Supply is classified under a standardised tariff code so that tax rates and GSTR-1 summaries remain uniform across India:

- **HSN (Harmonized System of Nomenclature):** Covers physical goods across chapters 01 to 98 (for example, `1006` for rice, `5208` for woven cotton fabric, `8471` for computers, `8517` for smartphones).
- **SAC (Services Accounting Code):** Covers services in chapter 99, formatted as 6 digits starting with `99` (for example, `998314` for IT software design/development, `998222` for accounting services, `996511` for road freight transport).

<div class="gov-warning-text">
  <span class="gov-warning-text__icon" aria-hidden="true">!</span>
  <strong class="gov-warning-text__text">This tool includes a curated dataset of 200+ common 4-digit HSN and 6-digit SAC entries for quick lookup. Goods often require a specific 6-digit or 8-digit HSN sub-heading and rates can change by GST Council notification. Always verify exact classification and rate on the official CBIC GST portal or with a Chartered Accountant.</strong>
</div>

## How many HSN digits are mandatory

Based on CBIC Notification No. 78/2020-Central Tax (verify latest CBIC notifications if turnover rules change):

| Aggregate turnover in preceding FY | B2B invoices | B2C invoices |
| --- | --- | --- |
| Up to ₹5 crore | 4 digits mandatory | Optional (4 digits recommended) |
| Above ₹5 crore | 6 digits mandatory | 6 digits mandatory |

*Note: Certain specified chemical and notified goods require 8-digit HSN codes.*

## How to use this finder

1. Type a keyword (such as `laptop`, `software`, `cement`, `cotton`, `transport`) or a partial code (`8471`, `9983`) into the search box.
2. Filter by **All codes**, **HSN (Goods)**, or **SAC (Services)** if you want to narrow results.
3. Click **Copy** to copy the code to your clipboard, or click **Use in invoice** to launch the invoice generator with that code pre-filled.

## Worked example with numbers

Suppose a small IT consultancy in **Hyderabad** (turnover ₹1.2 crore) bills a client in **Mumbai** for custom web application development (`₹80,000.00`) and cloud server setup (`₹20,000.00`).

1. Searching `"software"` in the finder returns **SAC `998314`** (*Information technology design and development services*, indicative GST `18%`).
2. Searching `"hosting"` returns **SAC `998315`** (*Hosting and IT infrastructure provisioning*, indicative GST `18%`).
3. Using both 6-digit SAC codes on the invoice produces:
   - Line 1 (`998314`): `₹80,000.00` + `18%` IGST (`₹14,400.00`)
   - Line 2 (`998315`): `₹20,000.00` + `18%` IGST (`₹3,600.00`)
   - Total payable: `₹1,18,000.00`

## Common HSN and SAC mistakes

- **Using 2-digit chapter codes instead of 4 or 6 digits:** Writing `84` instead of `8471` can trigger GSTR-1 Table 12 validation errors.
- **Guessing GST rate from memory on split-rate chapters:** Items like footwear, garments, and pre-packaged food can fall into 5%, 12%, or 18% depending on sale price or packaging status.
- **Confusing goods HSN with job-work SAC:** If you manufacture garments on job work using client-supplied fabric, that service uses SAC (`998821`), not the garment HSN.
