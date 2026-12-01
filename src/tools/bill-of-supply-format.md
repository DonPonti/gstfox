---
layout: layouts/tool.njk
schemaType: SoftwareApplication
permalink: /bill-of-supply-format/
order: 3
title: "Bill of supply format under GST — Free PDF maker | GstFox"
description: "Create a GST Bill of Supply online for composition scheme dealers and exempt goods or services. Zero tax lines, Rule 49 compliant PDF."
h1: "Bill of supply format"
lede: "Generate a GST Bill of Supply when selling exempt goods or services, or when billing under the GST Composition Scheme."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "All tools", url: "/tools/" }
  - { label: "Bill of supply format", url: "/bill-of-supply-format/" }
toolConfig:
  preset: "bill-of-supply"
  docTitle: "BILL OF SUPPLY"
  taxMode: "none"
  defaultGst: 0
  defaultUnit: "Nos"
  defaultNotes: "Composition taxable person, not eligible to collect tax on supplies (or supply of exempt goods/services under GST)."
  invPrefix: "BOS"
  allowZeroRate: true
  helperNote: "Configured for a Bill of Supply under Rule 49: GST percentage fields are locked to 0% and CGST/SGST/IGST lines are omitted."
toc:
  - { id: "what-is-a-bill-of-supply", label: "What is a Bill of Supply" }
  - { id: "who-must-issue-a-bill-of-supply", label: "Who must issue a Bill of Supply" }
  - { id: "how-to-use-this-generator", label: "How to use this generator" }
  - { id: "worked-example-with-numbers", label: "Worked example with numbers" }
  - { id: "common-mistakes-with-bills-of-supply", label: "Common mistakes with Bills of Supply" }
relatedLinks:
  - { label: "Tax invoice vs bill of supply vs proforma invoice", url: "/guides/tax-invoice-vs-bill-of-supply-vs-proforma/", desc: "Side-by-side comparison of GST billing documents" }
  - { label: "Standard GST tax invoice generator", url: "/", desc: "Use when charging GST on taxable supplies" }
  - { label: "Mandatory fields on a GST invoice (Rule 46)", url: "/guides/mandatory-fields-gst-invoice-rule-46/", desc: "Compare Rule 46 tax invoice rules with Rule 49" }
  - { label: "HSN and SAC code finder", url: "/hsn-sac-code-finder/", desc: "Find HSN codes for exempt food and books" }
faqs:
  - q: "Can a Composition Scheme dealer charge GST on a Bill of Supply?"
    a: "No. Under Section 10(4) of the CGST Act, a composition taxpayer cannot collect any GST from the buyer and cannot issue a Tax Invoice. They must issue a Bill of Supply showing the total value without a separate tax column."
  - q: "What wording must appear on a Composition dealer's Bill of Supply?"
    a: "Rule 49 and Composition Rules require the phrase: 'composition taxable person, not eligible to collect tax on supplies' at the top or prominently on the Bill of Supply. Edit the Notes box if you are a regular taxpayer issuing a Bill of Supply only for exempt goods."
  - q: "What if I sell both taxable and exempt goods to the same customer?"
    a: "Under Rule 46A of the CGST Rules, a regular registered supplier making both taxable and exempt supplies to an unregistered person may issue a single 'Invoice-cum-Bill of Supply'. For B2B registered buyers, issue a Tax Invoice for taxable items and a Bill of Supply for exempt items."
  - q: "Can the buyer claim Input Tax Credit on a Bill of Supply?"
    a: "No. Because no GST is charged on a Bill of Supply, there is no input tax for the buyer to claim."
  - q: "Is a Bill of Supply required for supplies below ₹200?"
    a: "Under Section 31(3)(c) read with Rule 49, a registered supplier may choose not to issue a Bill of Supply if the supply value is less than ₹200, unless the recipient specifically asks for one or other statutory conditions apply."
---

## What is a Bill of Supply

A **Bill of Supply** is an official billing document under Section 31(3)(c) and Rule 49 of the CGST Rules, 2017. Unlike a GST Tax Invoice, a Bill of Supply does not charge or display CGST, SGST, or IGST because no tax is collected from the customer on that transaction.

Even though zero GST is charged on the customer's copy, a Bill of Supply must still carry a unique consecutive serial number (up to 16 characters), your GSTIN, the date of issue, item descriptions, HSN/SAC codes (where applicable), and the total value after any discount.

<div class="gov-inset-text">
  <p>If you are registered under the Composition Scheme, remember that you still pay composition tax out of your own turnover (for example, 1% for traders/manufacturers or 5% for restaurants) in Form CMP-08, even though you cannot collect it separately from buyers. Confirm your exact composition rate and eligibility with a CA or the GST portal.</p>
</div>

## Who must issue a Bill of Supply

You should issue a Bill of Supply instead of a Tax Invoice in two situations:

1. **You are registered under the GST Composition Scheme (Section 10):** Every sale you make must be billed on a Bill of Supply, never a Tax Invoice. You must also declare *"composition taxable person, not eligible to collect tax on supplies"* on the document.
2. **You are a regular GST taxpayer selling exempt (nil-rated or exempted) goods or services:** Examples include fresh unpackaged vegetables, printed books (HSN `4901`), unbranded fresh milk (`0401`), or exempt healthcare services (`999311`/`999312`).

## How to use this generator

1. Enter your shop or business name, address, 15-digit GSTIN, and state under **Seller details**.
2. Add the customer's name, address, and GSTIN (if registered) under **Buyer details**.
3. Verify the document number (`BOS-...`) and issue date.
4. Add each item with its description, HSN or SAC code, quantity, unit, and unit price. Notice that GST % is locked to `0%` automatically.
5. Keep the pre-filled composition declaration in **Notes and terms**, or replace it with `"Exempt supply under GST"` if you are a regular taxpayer billing exempt items.
6. Select **Download PDF** or **Print invoice**.

## Worked example with numbers

A bookshop in **Pune (Maharashtra, code 27)** registered as a regular GST taxpayer sells printed academic textbooks (HSN `4901`, exempt at `0%` GST) to a local college.

- Item 1: Engineering Mathematics Textbook — `50 Nos` × `₹450.00` = `₹22,500.00`
- Item 2: Physics Lab Manual (printed book) — `50 Nos` × `₹220.00` = `₹11,000.00`
- Trade discount (5% overall): `−₹1,675.00`
- GST charged on Bill of Supply: `None (0%)`
- **Total Bill of Supply value:** `₹31,825.00` (Rupees Thirty One Thousand Eight Hundred Twenty Five Only)

Because printed books are exempt from GST, the bookshop issues a **Bill of Supply** rather than a Tax Invoice, and reports the exempt outward value in **Table 8 of GSTR-1**.

## Common mistakes with Bills of Supply

- **Printing "Tax Invoice" at the top as a Composition dealer:** Composition dealers are legally prohibited from issuing Tax Invoices. Doing so can trigger tax recovery and penalties.
- **Showing a 1% or 5% composition tax line to the customer:** Composition tax is borne by the business, not itemised as a separate tax line recovered from buyers.
- **Using a Bill of Supply for zero-rated exports:** Exports under LUT are zero-rated supplies (not exempt supplies) and must use an [Export Invoice](/export-invoice-under-gst/), not a Bill of Supply.
- **Missing the composition declaration:** Composition taxpayers must explicitly state on the bill that they are composition taxable persons not eligible to collect tax.
