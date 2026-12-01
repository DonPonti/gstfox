---
layout: layouts/tool.njk
schemaType: SoftwareApplication
permalink: /proforma-invoice-generator/
order: 4
title: "Proforma invoice generator with GST — Free PDF | GstFox"
description: "Create a free Proforma Invoice PDF with estimated CGST, SGST or IGST. Ideal for client approvals, purchase orders, and advance payments."
h1: "Proforma invoice generator"
lede: "Prepare a clear advance quote or Proforma Invoice showing expected GST before confirming an order or issuing a final Tax Invoice."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "All tools", url: "/tools/" }
  - { label: "Proforma invoice generator", url: "/proforma-invoice-generator/" }
toolConfig:
  preset: "proforma"
  docTitle: "PROFORMA INVOICE"
  taxMode: "auto"
  defaultGst: 18
  defaultUnit: "Nos"
  defaultNotes: "This is a Proforma Invoice (quotation for advance/approval only) and is not a valid GST Tax Invoice for claiming Input Tax Credit."
  invPrefix: "PI"
  helperNote: "Use a separate document prefix (such as PI-) so Proforma Invoices never mix with your official Tax Invoice serial numbers."
toc:
  - { id: "what-is-a-proforma-invoice", label: "What is a Proforma Invoice" }
  - { id: "when-to-use-a-proforma-invoice", label: "When to use a Proforma Invoice" }
  - { id: "how-to-use-this-generator", label: "How to use this generator" }
  - { id: "worked-example-with-numbers", label: "Worked example with numbers" }
  - { id: "common-mistakes-with-proforma-invoices", label: "Common mistakes with Proforma Invoices" }
relatedLinks:
  - { label: "Tax invoice vs bill of supply vs proforma invoice", url: "/guides/tax-invoice-vs-bill-of-supply-vs-proforma/", desc: "How each document is treated under GST" }
  - { label: "Standard GST tax invoice generator", url: "/", desc: "Convert an approved order into a Tax Invoice" }
  - { label: "GST invoice number rules and format", url: "/guides/gst-invoice-number-rules/", desc: "Keep Proforma numbers separate from Tax Invoice numbers" }
  - { label: "GST calculator", url: "/gst-calculator/", desc: "Check GST-inclusive or exclusive pricing quickly" }
faqs:
  - q: "Is a Proforma Invoice legally a GST invoice?"
    a: "No. A Proforma Invoice is a preliminary bill of sale or cost estimate sent before goods are dispatched or services delivered. It is not a statutory document under Rule 46 and is not reported in GSTR-1."
  - q: "Can my customer claim Input Tax Credit (ITC) using a Proforma Invoice?"
    a: "No. Under Section 16(2)(a) of the CGST Act, ITC can only be claimed against a valid Tax Invoice or Debit Note, not a Proforma Invoice."
  - q: "Should I include GST on a Proforma Invoice?"
    a: "Yes, showing the estimated CGST/SGST or IGST on a Proforma Invoice helps the buyer approve the exact total budget (including tax) and release purchase orders or advance funds accurately."
  - q: "What happens if the customer pays an advance against my Proforma Invoice?"
    a: "For services, receiving an advance triggers GST liability at the time of receipt (issue a Receipt Voucher under Rule 50). For most goods suppliers (other than specified categories), GST on goods is normally payable at the time of invoice/supply rather than advance receipt — confirm current rules with your CA."
  - q: "Do I need a different numbering series for Proforma Invoices?"
    a: "Yes. Always use a distinct prefix such as PI-2026-001. Never use your regular Tax Invoice series for quotes or cancelled orders, because gaps in Tax Invoice serial numbers trigger questions during GST audits."
---

## What is a Proforma Invoice

A **Proforma Invoice** is a preliminary estimate or confirmation of price sent to a buyer before the actual supply takes place. It looks similar to a final Tax Invoice — listing seller details, buyer details, HSN/SAC codes, quantities, unit rates, discounts, and estimated GST — so the buyer's finance team knows the exact payable total.

Because the goods have not yet shipped or the project has not been delivered, a Proforma Invoice creates **no accounting revenue entry** and **no GSTR-1 liability** by itself. Once the buyer approves the Proforma Invoice (or pays an advance), you issue a final [GST Tax Invoice](/) upon supply.

## When to use a Proforma Invoice

- **Requesting a booking advance or milestone deposit:** Corporate clients and government buyers often require a Proforma Invoice to approve an advance NEFT/RTGS transfer or UPI payment.
- **Triggering a Purchase Order (PO):** Helps the buyer lock internal budget approvals with the correct GST breakup included.
- **Custom manufacturing or bulk B2B orders:** Gives the customer a chance to review unit prices, freight, discounts, and GSTIN details before you lock your final Tax Invoice.
- **Customs or shipping estimates:** Gives logistics or trade partners an itemised value estimate prior to dispatch.

## How to use this generator

1. Enter your business details under **Seller details** and your prospective buyer's details under **Buyer details**.
2. Keep the `PI-` prefix on the **Document number** field so it stays distinct from your regular `INV-` serials.
3. Add the proposed goods or services, HSN/SAC codes, quantities, units, rates, and expected GST %.
4. Add a payment link/UPI ID or bank details if you want the buyer to remit an advance deposit.
5. Keep the pre-filled disclaimer in **Notes and terms** clarifying that this document is a Proforma Invoice and not valid for ITC.
6. Select **Download PDF** to email the quote for approval.

## Worked example with numbers

An industrial packaging supplier in **Ahmedabad (Gujarat, code 24)** receives an enquiry from a factory in **Udaipur (Rajasthan, code 08)** for corrugated shipping cartons (HSN `4819`, 18% GST).

- Item: 5-ply Corrugated Cartons (`18 × 12 × 12 inch`) — `500 Nos` × `₹48.00` = `₹24,000.00`
- Bulk order discount (`5%`): `₹1,200.00`
- Taxable value after discount: `₹22,800.00`
- Estimated IGST (`18%`, Gujarat to Rajasthan): `₹4,104.00`
- **Proforma Invoice Total:** `₹26,904.00` (Rupees Twenty Six Thousand Nine Hundred Four Only)

The buyer approves `₹26,904.00`, transfers a 50% advance (`₹13,452.00`), and once the cartons are ready for dispatch, the supplier generates a final **Tax Invoice** (`INV-...`) for `₹26,904.00` showing the balance due.

## Common mistakes with Proforma Invoices

- **Using Tax Invoice serial numbers for quotes:** If a buyer cancels an order after receiving a Proforma Invoice, you never want a missing number in your Tax Invoice sequence.
- **Omitting the "Not a Tax Invoice" note:** Without clear labelling, a buyer's accounts team might accidentally book the Proforma Invoice in their purchase register and try to claim ITC, causing a GSTR-2B mismatch.
- **Forgetting Receipt Vouchers on service advances:** If you collect an advance on a Proforma Invoice for services, remember to record GST on the advance using a Receipt Voucher and adjust it on the final Tax Invoice. Confirm current advance rules with your CA.
