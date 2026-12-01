---
layout: layouts/article.njk
schemaType: Article
permalink: /guides/tax-invoice-vs-bill-of-supply-vs-proforma/
order: 4
title: "Tax invoice vs bill of supply vs proforma | GstFox"
description: "Compare a GST Tax Invoice, Bill of Supply, and Proforma Invoice: who issues each one, when GST is charged, and ITC eligibility."
h1: "Tax invoice vs bill of supply vs proforma invoice"
lede: "Understand the legal and accounting differences between the three most common billing documents used by Indian businesses."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "Guides", url: "/guides/" }
  - { label: "Tax invoice vs bill of supply vs proforma", url: "/guides/tax-invoice-vs-bill-of-supply-vs-proforma/" }
toc:
  - { id: "side-by-side-comparison", label: "Side-by-side comparison" }
  - { id: "when-to-use-a-tax-invoice", label: "When to use a Tax Invoice" }
  - { id: "when-to-use-a-bill-of-supply", label: "When to use a Bill of Supply" }
  - { id: "when-to-use-a-proforma-invoice", label: "When to use a Proforma Invoice" }
  - { id: "what-about-an-invoice-cum-bill-of-supply", label: "What about an Invoice-cum-Bill of Supply" }
relatedLinks:
  - { label: "Free GST invoice generator", url: "/", desc: "Generate a standard Tax Invoice" }
  - { label: "Bill of supply format", url: "/bill-of-supply-format/", desc: "Generate a Rule 49 Bill of Supply" }
  - { label: "Proforma invoice generator", url: "/proforma-invoice-generator/", desc: "Generate an advance quotation" }
  - { label: "Mandatory fields on a GST invoice (Rule 46)", url: "/guides/mandatory-fields-gst-invoice-rule-46/", desc: "Full checklist for Tax Invoices" }
faqs:
  - q: "Can I use a Bill of Supply if I am a regular taxpayer selling 5% GST goods?"
    a: "No. Regular taxpayers selling taxable goods (including 5% or 12% items) must issue a Tax Invoice under Rule 46. A Bill of Supply is strictly for exempt/nil-rated supplies or Composition Scheme dealers."
  - q: "If I send a Proforma Invoice and receive payment, do I still need a Tax Invoice?"
    a: "Yes. A Proforma Invoice is only a pre-sale estimate. Once the goods are supplied or services delivered, you must issue a formal Tax Invoice (or Bill of Supply if exempt/composition)."
  - q: "Does a Bill of Supply get reported in GSTR-1?"
    a: "Yes. Regular taxpayers report exempt and nil-rated supplies (billed via Bill of Supply) in Table 8 of GSTR-1. Composition dealers report total turnover quarterly in Form CMP-08 and annually in GSTR-4."
  - q: "Can a buyer claim Input Tax Credit on a Bill of Supply or Proforma Invoice?"
    a: "No. Neither document enables ITC. Only a valid Tax Invoice or GST Debit Note allows a registered buyer to claim ITC."
  - q: "Which document is needed for e-way bills when moving exempt goods?"
    a: "Exempt goods listed in the e-way bill exemption list generally do not require an e-way bill, while Composition dealers moving taxable goods above the e-way bill threshold use a Bill of Supply alongside the e-way bill — check your state's e-way bill rules."
---

## Side-by-side comparison

Small business owners often mix up **Tax Invoices**, **Bills of Supply**, and **Proforma Invoices**. Choosing the wrong document can block a buyer's Input Tax Credit or trigger non-compliance notices.

| Feature | Tax Invoice | Bill of Supply | Proforma Invoice |
| --- | --- | --- | --- |
| Governing GST rule | Section 31 & Rule 46 | Section 31(3)(c) & Rule 49 | Commercial practice (not statutory) |
| Issued by | Regular GST taxpayer supplying taxable items | Composition dealer, OR regular taxpayer supplying exempt items | Any seller before supply takes place |
| GST charged on document | Yes (CGST+SGST or IGST) | No (0% / omitted) | Estimated tax shown for budgeting |
| Eligible for buyer ITC | Yes (if conditions met) | No | No |
| Reported in GSTR-1 | Yes (Tables 4, 5, 6, 7) | Yes (Table 8 for regular taxpayers) | No (not a final sale) |
| Generate on GstFox | [GST Invoice Generator](/) | [Bill of Supply Format](/bill-of-supply-format/) | [Proforma Invoice Generator](/proforma-invoice-generator/) |

## When to use a Tax Invoice

Use a **Tax Invoice** whenever you are a **regular GST-registered business** selling goods or services that attract GST (including 0.25%, 3%, 5%, 12%, 18%, or 28%, or zero-rated exports).

A Tax Invoice establishes the legal time of supply, records the CGST/SGST or IGST collected, and serves as the primary document allowing B2B buyers to claim Input Tax Credit in GSTR-2B.

## When to use a Bill of Supply

Use a **Bill of Supply** in two specific cases:

1. **You opted into the GST Composition Scheme (Section 10):** Composition taxpayers cannot collect GST from customers and must never print "Tax Invoice". Every sale uses a Bill of Supply carrying the wording *"composition taxable person, not eligible to collect tax on supplies"*.
2. **You are a regular taxpayer billing exclusively exempt or nil-rated goods/services:** For example, fresh vegetables, unbranded loose grains, printed books (`HSN 4901`), or exempt educational/medical services.

## When to use a Proforma Invoice

Use a **Proforma Invoice** *before* the sale is finalised — when a buyer wants a formal price quote showing expected GST so they can raise a Purchase Order, obtain internal finance approval, or transfer an advance deposit.

Keep Proforma Invoices on a separate numbering prefix (such as `PI-`) and clearly label them as **Proforma Invoice** so buyers do not accidentally treat them as final tax invoices.

## What about an Invoice-cum-Bill of Supply

What happens if a grocery store or pharmacy (registered as a regular GST taxpayer) sells **both** taxable items (such as soap at 18% GST) and exempt items (such as fresh milk or unpackaged pulses at 0%) to a retail consumer on a single trip?

Under **Rule 46A of the CGST Rules**, a regular supplier making both taxable and exempt supplies to an **unregistered person (B2C)** may issue a single combined **"Invoice-cum-Bill of Supply"** instead of printing two separate bills. For registered B2B buyers, keep taxable items on a Tax Invoice and exempt items on a Bill of Supply (confirm exact billing software requirements with your CA).
