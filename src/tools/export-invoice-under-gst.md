---
layout: layouts/tool.njk
schemaType: SoftwareApplication
permalink: /export-invoice-under-gst/
order: 2
title: "Export invoice under GST (LUT zero-rated PDF) | GstFox"
description: "Generate a GST export invoice for zero-rated supplies under LUT without IGST. Includes LUT reference field, HSN/SAC codes, and A4 PDF."
h1: "Export invoice under GST"
lede: "Create an export invoice for goods or services supplied outside India under a Letter of Undertaking (LUT) without charging IGST."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "All tools", url: "/tools/" }
  - { label: "Export invoice under GST", url: "/export-invoice-under-gst/" }
toolConfig:
  preset: "export-lut"
  docTitle: "EXPORT INVOICE"
  taxMode: "zero_rated"
  defaultGst: 0
  defaultUnit: "Hrs"
  defaultNotes: "SUPPLY MEANT FOR EXPORT UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX."
  invPrefix: "EXP"
  showLut: true
  helperNote: "Pre-configured for zero-rated exports under LUT (0% IGST charged on invoice). If you export with payment of IGST and claim a refund later, use the standard GST tax invoice generator with Place of Supply set to Other Territory (97)."
toc:
  - { id: "what-is-an-export-invoice-under-gst", label: "What is an export invoice under GST" }
  - { id: "lut-export-vs-igst-paid-export", label: "LUT export vs IGST-paid export" }
  - { id: "how-to-use-this-generator", label: "How to use this generator" }
  - { id: "worked-example-with-numbers", label: "Worked example with numbers" }
  - { id: "common-mistakes-in-export-invoicing", label: "Common mistakes in export invoicing" }
relatedLinks:
  - { label: "GST invoice format for freelancers", url: "/gst-invoice-format-for-freelancers/", desc: "Preset for Indian service providers and SAC codes" }
  - { label: "Standard GST tax invoice generator", url: "/", desc: "Use when exporting with payment of IGST" }
  - { label: "HSN and SAC code finder", url: "/hsn-sac-code-finder/", desc: "Look up SAC 998314 for software exports" }
  - { label: "Mandatory fields on a GST invoice (Rule 46)", url: "/guides/mandatory-fields-gst-invoice-rule-46/", desc: "Full checklist including export endorsement rules" }
faqs:
  - q: "What declaration is mandatory on an export invoice under LUT?"
    a: "Under Rule 46 of the CGST Rules, an export invoice issued without payment of tax under a Letter of Undertaking must carry an endorsement stating: 'SUPPLY MEANT FOR EXPORT/SUPPLY TO SEZ UNIT OR SEZ DEVELOPER FOR AUTHORISED OPERATIONS ON PAYMENT OF INTEGRATED TAX' or 'WITHOUT PAYMENT OF INTEGRATED TAX', as applicable. This page pre-fills the LUT declaration in Notes."
  - q: "Should an Indian SaaS or freelance exporter charge 18% GST to a US client?"
    a: "If the service qualifies as an 'export of service' under Section 2(6) of the IGST Act (supplier in India, recipient outside India, place of supply outside India, payment received in convertible foreign exchange or permitted INR, and not merely an establishment of the same person) and you hold a valid LUT for the financial year, it is zero-rated and no IGST is charged."
  - q: "What should I put for Buyer GSTIN and Place of Supply on an export invoice?"
    a: "Foreign buyers do not have an Indian GSTIN, so leave Buyer GSTIN blank. Include the buyer's full overseas address and country. For Place of Supply, select 'Other Territory (97)' or state the foreign country in the address, matching your GSTR-1 export table requirements."
  - q: "Do I need a new LUT every financial year?"
    a: "Yes. An LUT (Form GST RFD-11) is valid for one financial year from 1 April to 31 March and must be renewed on the GST portal before issuing zero-rated invoices in the new financial year."
  - q: "Can I show USD or EUR on the export invoice?"
    a: "This tool totals and formats amounts in INR for consistent GST accounting, and provides a billing currency note selector (USD, EUR, GBP) so you can record the foreign currency reference on the invoice. Always maintain RBI exchange-rate proof (such as FIRC or bank advice) for your records."
---

## What is an export invoice under GST

Under Section 16 of the IGST Act, 2017, exports of goods and services are treated as **zero-rated supplies**. This allows Indian exporters, software agencies, consultants, and manufacturers to sell to overseas clients without adding GST cost to the buyer, while still remaining eligible to claim refund of unutilised Input Tax Credit (subject to statutory conditions).

An export invoice follows the structure of a Rule 46 tax invoice, with additional export details: the recipient's overseas address, the country of destination, the mandatory export endorsement text, and your **Letter of Undertaking (LUT)** Application Reference Number (ARN) when exporting without paying IGST.

<div class="gov-warning-text">
  <span class="gov-warning-text__icon" aria-hidden="true">!</span>
  <strong class="gov-warning-text__text">Export of services must satisfy all conditions of Section 2(6) of the IGST Act (including receipt of payment in convertible foreign exchange within RBI timelines) and requires an active LUT for the current financial year. Verify export eligibility and SEZ rules with a Chartered Accountant or CBIC portal.</strong>
</div>

## LUT export vs IGST-paid export

Indian exporters have two legal routes for zero-rated supplies:

| Feature | Export under LUT (Rule 96A) | Export with payment of IGST |
| --- | --- | --- |
| Tax charged on invoice | 0% (no IGST paid upfront) | Applicable IGST rate (for example, 18%) |
| Working capital impact | Cash stays in business | IGST paid in GSTR-3B, refunded later |
| Mandatory filing | Form GST RFD-11 each financial year | No LUT needed; refund route subject to Section 16(3) rules |
| Required invoice wording | Without payment of integrated tax | On payment of integrated tax |

Note that exports "with payment of IGST" have been restricted for certain categories or require specific notifications depending on the goods/services involved. Always confirm current eligibility under Section 16(3)/(4) of the IGST Act with your CA.

## How to use this generator

1. Enter your business name, Indian address, 15-digit GSTIN, and home state under **Seller details**.
2. Enter your overseas client's legal name and full international address (including country and postal code) under **Buyer details**. Leave **Buyer GSTIN** blank.
3. Set **Place of supply** to `97 - Other Territory` (pre-selected here for exports).
4. Under **Document details**, enter your export invoice number, date, and your **LUT ARN** (from Form GST RFD-11 acknowledgement). Optionally pick a billing currency note (`USD`, `EUR`, or `GBP`).
5. Add your goods or service line items with the correct HSN or SAC code (for example, `998314` for software design and development). Tax stays at `0%` in LUT mode.
6. Verify the pre-filled LUT declaration in **Notes and terms**, add your SWIFT/AD-code bank details if needed for inward remittance, and click **Download PDF**.

## Worked example with numbers

An independent UI/UX consultant in **Bengaluru (Karnataka, code 29)** exports design services (SAC `998391`) to a client in **London, United Kingdom** under an active LUT (`AD290426004512K`).

- Agreed fee: USD 2,500 at an RBI reference rate of ₹84.00 per USD = **₹2,10,000.00**.
- Place of supply: Outside India (`97 - Other Territory`).
- Taxable value: `₹2,10,000.00`
- IGST rate under LUT: `0%` (`₹0.00`)
- Total invoice amount: `₹2,10,000.00` (Rupees Two Lakh Ten Thousand Only)
- Endorsement printed on invoice: `SUPPLY MEANT FOR EXPORT UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX.`

When the consultant files GSTR-1, this invoice is reported in **Table 6A (Exports Invoices)** under the "WOPAY" (without payment of tax) category.

## Common mistakes in export invoicing

- **Billing without renewing the LUT:** Issuing zero-rated invoices on 2 April using last year's LUT without filing a fresh RFD-11 for the new financial year.
- **Omitting the mandatory LUT endorsement:** Rule 46 specifically requires the export status declaration line on the face of the invoice.
- **Confusing Place of Supply with Indian intermediary rules:** Certain intermediary or location-based services have their Place of Supply in India even when the client is overseas. If Place of Supply is in India, GST applies normally.
- **Missing inward remittance proof:** Keep your Bank Realisation Certificate (BRC) or Foreign Inward Remittance Certificate (FIRC) matched to each export invoice number for GST refund or audit verification.
