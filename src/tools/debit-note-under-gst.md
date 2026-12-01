---
layout: layouts/tool.njk
schemaType: SoftwareApplication
permalink: /debit-note-under-gst/
order: 6
title: "GST debit note generator — Section 34 PDF format | GstFox"
description: "Create a GST Debit Note PDF referencing an original Tax Invoice to record price increases, quantity adjustments, or tax undercharges."
h1: "Debit note under GST"
lede: "Issue a GST Debit Note when the taxable value or GST charged in an earlier Tax Invoice needs to be increased."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "All tools", url: "/tools/" }
  - { label: "Debit note under GST", url: "/debit-note-under-gst/" }
toolConfig:
  preset: "debit-note"
  docTitle: "DEBIT NOTE"
  taxMode: "auto"
  defaultGst: 18
  defaultUnit: "Nos"
  defaultNotes: "Debit Note issued under Section 34(3) of the CGST Act against the original Tax Invoice referenced above."
  invPrefix: "DN"
  showOrigInvoice: true
  helperNote: "Enter the original Tax Invoice number and date under Document details. Enter only the additional taxable amount or quantity difference in Line items."
toc:
  - { id: "what-is-a-gst-debit-note", label: "What is a GST Debit Note" }
  - { id: "when-to-use-a-debit-note", label: "When to use a Debit Note" }
  - { id: "how-to-use-this-generator", label: "How to use this generator" }
  - { id: "worked-example-with-numbers", label: "Worked example with numbers" }
  - { id: "common-mistakes-with-debit-notes", label: "Common mistakes with Debit Notes" }
relatedLinks:
  - { label: "Credit note under GST", url: "/credit-note-under-gst/", desc: "Use when reducing taxable value or recording returns" }
  - { label: "Standard GST tax invoice generator", url: "/", desc: "Create a fresh Tax Invoice for new supplies" }
  - { label: "Mandatory fields on a GST invoice (Rule 46)", url: "/guides/mandatory-fields-gst-invoice-rule-46/", desc: "Check Rule 53 requirements for Debit Notes" }
  - { label: "GST invoice number rules and format", url: "/guides/gst-invoice-number-rules/", desc: "Keep a dedicated serial series for Debit Notes" }
faqs:
  - q: "When should a supplier issue a Debit Note instead of a new Tax Invoice?"
    a: "Use a Debit Note under Section 34(3) when you need to increase the price, quantity, or tax rate on a supply that was already billed on an earlier Tax Invoice. For a completely new shipment or service, issue a new Tax Invoice."
  - q: "Can a buyer claim Input Tax Credit (ITC) on a GST Debit Note?"
    a: "Yes. Under Section 16(2)(a) of the CGST Act, a valid GST Debit Note issued by a registered supplier is an eligible document for claiming ITC, provided the supplier reports it in GSTR-1 and it appears in the buyer's GSTR-2B."
  - q: "Is there a time limit for issuing a Debit Note?"
    a: "Unlike Credit Notes, Section 34(3) does not impose a 30th November cut-off date on the supplier to declare a Debit Note increasing tax liability — the supplier must pay the additional tax with interest if applicable. For the buyer's ITC claim, Section 16(4) now links the ITC time limit to the financial year of the Debit Note itself (confirm exact applicability with your CA)."
  - q: "Does 'Debit Note' also include a supplementary invoice?"
    a: "Yes. Under Explanation to Section 34, the expression 'debit note' explicitly includes a supplementary invoice."
  - q: "Must a Debit Note reference the original Tax Invoice?"
    a: "Yes. Rule 53 of the CGST Rules requires the serial number and date of the corresponding original Tax Invoice(s) to be stated on the Debit Note."
---

## What is a GST Debit Note

A **GST Debit Note** (which includes a supplementary invoice under Section 34 of the CGST Act, 2017) is issued by a supplier when the taxable value or tax charged in an earlier Tax Invoice turns out to be **less** than the actual amount payable.

Instead of cancelling and re-issuing an old invoice that has already been reported in GSTR-1, the supplier issues a Debit Note for the **difference**, pays the additional output GST in that month's return, and passes the eligible ITC on to the registered buyer.

<div class="gov-inset-text">
  <p>Under amended Section 16(4) of the CGST Act, the time limit for a buyer to claim ITC on a Debit Note is linked to the financial year in which the Debit Note is issued rather than the original invoice year. Always confirm interest liability under Section 50 and return reporting with a Chartered Accountant.</p>
</div>

## When to use a Debit Note

Issue a GST Debit Note under Section 34(3) in situations such as:

- **Under-billed unit rate or quantity:** You billed 100 units at ₹450 instead of the contracted ₹500, leaving ₹50 per unit unbilled.
- **Lower GST rate applied by mistake:** For example, an item taxable at 18% was accidentally billed at 12%, leaving a 6% tax shortfall.
- **Post-supply price escalation:** Engineering, construction, or raw-material contracts with price-variation clauses where the final rate increases after delivery.
- **Additional ancillary charges missed on the original bill:** Packing, freight, or installation charges agreed as part of the original supply but omitted from the first invoice.

## How to use this generator

1. Fill in your business details under **Seller details** and your customer's details under **Buyer details**.
2. Keep **Seller state** and **Place of supply** identical to the original Tax Invoice so the tax split (`CGST + SGST` vs `IGST`) matches.
3. Under **Document details**, enter a sequential Debit Note number (`DN-...`), today's date, the **Original invoice number**, the **Original invoice date**, and the **Reason for note**.
4. In **Line items**, enter only the **incremental difference** (for example, the extra ₹50 per unit, or the omitted freight charge) along with the applicable HSN/SAC code and GST %.
5. Select **Download PDF** to issue the Debit Note and report it in GSTR-1.

## Worked example with numbers

An electronics component supplier in **Chennai (Tamil Nadu, code 33)** billed a factory in **Coimbatore (Tamil Nadu, code 33)** for `200 Nos` of industrial relays (HSN `8536`, 18% GST) on invoice `INV-2026-411` dated `05 Oct 2026` at `₹300.00` per unit instead of the revised contract price of `₹340.00` per unit.

To recover the `₹40.00` per unit price escalation, the supplier issues Debit Note `DN-2026-008`:

- Original Invoice Reference: `INV-2026-411` (`05 Oct 2026`)
- Reason: `Contractual price escalation of ₹40/unit`
- Line Item: Industrial Relays — price difference (`8536`) — `200 Nos` × `₹40.00` = `₹8,000.00`
- CGST (`9%`): `₹720.00`
- SGST (`9%`): `₹720.00`
- **Total Debit Note Payable:** `₹9,440.00` (Rupees Nine Thousand Four Hundred Forty Only)

The supplier pays `₹1,440.00` additional GST in GSTR-3B and reports `DN-2026-008` in GSTR-1, enabling the Coimbatore buyer to claim `₹1,440.00` ITC.

## Common mistakes with Debit Notes

- **Re-entering the full original invoice value on the Debit Note:** Only enter the **difference**; entering the full amount doubles the billing and tax liability.
- **Using a Debit Note when a buyer returns goods:** Returns reduce tax and require a **Credit Note** from the seller, not a Debit Note from the seller.
- **Forgetting to check interest on short-paid tax:** If tax was undercharged in an earlier tax period due to a billing mistake, interest under Section 50 may apply from the original due date. Check with your CA.
- **Omitting the original invoice reference:** Missing the original invoice number and date breaks Rule 53 compliance and causes GSTR-1 validation errors.
