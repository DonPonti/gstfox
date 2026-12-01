---
layout: layouts/tool.njk
schemaType: SoftwareApplication
permalink: /credit-note-under-gst/
order: 5
title: "GST credit note generator — Section 34 PDF format | GstFox"
description: "Create a GST Credit Note PDF linked to an original tax invoice. Adjusts CGST, SGST or IGST for sales returns, discounts, or overbilling."
h1: "Credit note under GST"
lede: "Issue a GST Credit Note referencing an original Tax Invoice when goods are returned or taxable value is reduced."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "All tools", url: "/tools/" }
  - { label: "Credit note under GST", url: "/credit-note-under-gst/" }
toolConfig:
  preset: "credit-note"
  docTitle: "CREDIT NOTE"
  taxMode: "auto"
  defaultGst: 18
  defaultUnit: "Nos"
  defaultNotes: "Credit Note issued under Section 34(1) of the CGST Act against the original Tax Invoice referenced above."
  invPrefix: "CN"
  showOrigInvoice: true
  helperNote: "Enter the original Tax Invoice number and date under Document details. Enter only the reduced or returned item quantities/amounts in Line items."
toc:
  - { id: "what-is-a-gst-credit-note", label: "What is a GST Credit Note" }
  - { id: "when-to-issue-a-credit-note", label: "When to issue a Credit Note" }
  - { id: "how-to-use-this-generator", label: "How to use this generator" }
  - { id: "worked-example-with-numbers", label: "Worked example with numbers" }
  - { id: "common-mistakes-with-credit-notes", label: "Common mistakes with Credit Notes" }
relatedLinks:
  - { label: "Debit note under GST", url: "/debit-note-under-gst/", desc: "Use when increasing taxable value or tax after billing" }
  - { label: "Standard GST tax invoice generator", url: "/", desc: "Create a new Tax Invoice" }
  - { label: "Mandatory fields on a GST invoice (Rule 46)", url: "/guides/mandatory-fields-gst-invoice-rule-46/", desc: "Check Rule 53 credit note fields alongside Rule 46" }
  - { label: "CGST/SGST vs IGST: when which applies", url: "/guides/cgst-sgst-vs-igst/", desc: "Match the tax type to the original invoice" }
faqs:
  - q: "Who issues a GST Credit Note — the seller or the buyer?"
    a: "Under Section 34 of the CGST Act, a GST Credit Note is always issued by the original supplier (seller), never by the buyer. If a buyer returns goods and sends a commercial debit note, the seller must still issue a GST Credit Note to adjust GST liability."
  - q: "What is the time limit to declare a GST Credit Note in returns?"
    a: "Under Section 34(2) (as amended), a supplier cannot declare a GST Credit Note for reducing output tax liability after 30th November following the end of the financial year in which the supply was made, or the date of filing the relevant annual return, whichever is earlier. Confirm exact due dates with your CA."
  - q: "What must be written on a Credit Note under Rule 53?"
    a: "Rule 53 requires the word 'Credit Note', supplier name/address/GSTIN, serial number and date of issue, recipient name/address/GSTIN, serial number and date of the corresponding original Tax Invoice, taxable value of reduction, tax rate and tax amount credited, and supplier signature."
  - q: "Does the buyer have to reverse Input Tax Credit when I issue a Credit Note?"
    a: "Yes. When a supplier reports a GST Credit Note in GSTR-1 (Table 9B), it flows to the buyer's GSTR-2B, and the buyer must reduce/reverse the corresponding ITC in their GSTR-3B."
  - q: "Can I issue one Credit Note for multiple original invoices?"
    a: "Since the delinking amendment to Section 34, a single consolidated Credit Note can reference multiple invoices within statutory guidelines, though keeping one-to-one invoice references is clearer for reconciliation. Confirm multi-invoice reporting rules in GSTR-1 with your CA."
---

## What is a GST Credit Note

A **GST Credit Note** is a statutory document issued by a seller under Section 34(1) of the CGST Act, 2017 and Rule 53 of the CGST Rules. It reduces the taxable value and/or GST charged on an earlier Tax Invoice without deleting or altering the original invoice.

Issuing a Credit Note allows the supplier to reduce their output GST liability in GSTR-1 and GSTR-3B, provided the buyer reverses the matching Input Tax Credit (if already claimed) and the Credit Note is declared within the statutory time limit.

<div class="gov-warning-text">
  <span class="gov-warning-text__icon" aria-hidden="true">!</span>
  <strong class="gov-warning-text__text">GST Credit Notes are subject to the statutory time limit under Section 34(2) (30th November following the financial year of supply or annual return filing, whichever is earlier) and require corresponding ITC reversal by the recipient. Confirm post-supply discount and time-limit conditions with a Chartered Accountant.</strong>
</div>

## When to issue a Credit Note

Under Section 34(1), a supplier issues a GST Credit Note when:

- **Taxable value or tax charged was higher than actual:** For example, an item was billed at ₹1,200 instead of the agreed ₹1,000, or billed at 18% GST instead of 12%.
- **Goods are returned by the buyer:** Defective, damaged, or unsold goods returned under agreed trade terms.
- **Goods or services supplied are found deficient:** Agreed price reduction granted after invoicing.
- **Post-supply discount:** Provided the discount was established in an agreement entered into at or before the time of supply, is specifically linked to relevant invoices, and the buyer reverses proportionate ITC (Section 15(3)(b)).

## How to use this generator

1. Enter your business details under **Seller details** and the buyer's details under **Buyer details** (matching the original invoice).
2. Confirm that **Seller state** and **Place of supply** match the original Tax Invoice so the tax type (`CGST + SGST` vs `IGST`) matches.
3. Under **Document details**, enter a unique Credit Note number (for example, `CN-2026-014`), today's issue date, the **Original invoice number**, the **Original invoice date**, and the **Reason for note**.
4. In **Line items**, enter only the value or quantity being credited (not the entire original invoice if it is a partial return or rate difference).
5. Select **Download PDF** to send the Credit Note to your buyer and file it under Table 9B in GSTR-1.

## Worked example with numbers

A hardware wholesaler in **Jaipur (Rajasthan, code 08)** billed **10 ceiling fans** (HSN `8414`, 18% GST) at `₹2,000.00` each (`₹20,000.00` taxable + `₹3,600.00` CGST/SGST = `₹23,600.00`) on invoice `INV-2026-108` dated `10 Nov 2026` to a local retailer in Rajasthan.

Two fans arrive with transit damage and are returned by the retailer. The wholesaler issues Credit Note `CN-2026-019`:

- Original Invoice Reference: `INV-2026-108` (`10 Nov 2026`)
- Reason: `2 units returned due to transit damage`
- Credited Line Item: Ceiling Fan (`8414`) — `2 Nos` × `₹2,000.00` = `₹4,000.00`
- CGST credited (`9%`): `₹360.00`
- SGST credited (`9%`): `₹360.00`
- **Total Credit Note Value:** `₹4,720.00` (Rupees Four Thousand Seven Hundred Twenty Only)

In November's GSTR-1, the wholesaler reports `CN-2026-019` under Credit/Debit Notes (Table 9B), reducing their net tax payable by `₹720.00`, while the retailer reverses `₹720.00` of ITC.

## Common mistakes with Credit Notes

- **Accepting a buyer's Debit Note as your GST Credit Note:** Only the supplier's Credit Note adjusts GST returns; a buyer-issued debit note has no GSTR-1 table for the seller.
- **Changing the original Tax Invoice PDF instead:** Once issued and shared or reported in GSTR-1, an invoice should never be edited silently. Always issue a Credit Note.
- **Issuing a GST Credit Note for a commercial discount without pre-supply agreement:** Under Section 15(3)(b), ad-hoc year-end discounts that do not meet pre-agreement conditions generally must be issued as **financial (commercial) credit notes** without reducing GST.
- **Missing the 30th November deadline:** Credit Notes issued after the statutory cut-off cannot reduce output GST liability.
