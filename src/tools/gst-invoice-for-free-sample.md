---
layout: layouts/tool.njk
schemaType: SoftwareApplication
permalink: /gst-invoice-for-free-sample/
order: 1
title: "GST invoice for free sample & challan (free PDF) | GstFox"
description: "Create a free sample invoice or delivery challan under GST. Covers Section 17(5)(h) ITC reversal, Schedule I rules, and zero-value format."
h1: "GST invoice for free sample"
lede: "Generate a clean free sample document or delivery challan in your browser, with clear declarations for promotional stock."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "All tools", url: "/tools/" }
  - { label: "GST invoice for free sample", url: "/gst-invoice-for-free-sample/" }
toolConfig:
  preset: "free-sample"
  docTitle: "FREE SAMPLE / CHALLAN"
  taxMode: "zero_rated"
  defaultGst: 0
  defaultUnit: "Pcs"
  defaultNotes: "Free promotional sample — not for retail sale. No consideration charged to recipient."
  invPrefix: "SMP"
  allowZeroRate: true
  helperNote: "Configured for zero-value promotional samples to unrelated buyers. If you are transferring samples to a branch or related party under Schedule I, switch to the standard GST tax invoice generator and charge GST on open market value."
toc:
  - { id: "what-is-a-free-sample-document-under-gst", label: "What is a free sample document under GST" }
  - { id: "when-to-use-a-free-sample-challan-vs-a-tax-invoice", label: "When to use a challan vs a tax invoice" }
  - { id: "how-to-use-this-generator", label: "How to use this generator" }
  - { id: "worked-example-with-numbers", label: "Worked example with numbers" }
  - { id: "common-mistakes-with-free-samples", label: "Common mistakes with free samples" }
relatedLinks:
  - { label: "Standard GST tax invoice generator", url: "/", desc: "Use when supplying samples to related parties or charging nominal value" }
  - { label: "Bill of supply format", url: "/bill-of-supply-format/", desc: "Document exempt supplies or composition dealer sales" }
  - { label: "Mandatory fields on a GST invoice (Rule 46)", url: "/guides/mandatory-fields-gst-invoice-rule-46/", desc: "Check required fields for taxable documents" }
  - { label: "CGST/SGST vs IGST: when which applies", url: "/guides/cgst-sgst-vs-igst/", desc: "How place of supply determines tax type" }
faqs:
  - q: "Do I have to charge GST on free samples given to customers?"
    a: "Usually no, if the sample is given free of cost without consideration to an unrelated customer or distributor. Under Section 7 of the CGST Act, a supply without consideration is generally not taxable unless it falls under Schedule I (such as supplies to a related party or another branch with a distinct GSTIN)."
  - q: "Can I keep Input Tax Credit (ITC) on goods distributed as free samples?"
    a: "No. Under Section 17(5)(h) of the CGST Act, ITC is blocked on goods disposed of by way of gift or free samples. If you already claimed ITC when buying or manufacturing those goods, you must reverse that ITC in GSTR-3B."
  - q: "Should I issue a Tax Invoice or a Delivery Challan for free samples?"
    a: "When no consideration is charged to an unrelated recipient, businesses commonly move goods using a Delivery Challan under Rule 55 of the CGST Rules rather than a GST Tax Invoice. If goods move across states or above the e-way bill threshold, check whether an e-way bill is also needed."
  - q: "What if I charge a nominal amount such as ₹1 for a sample?"
    a: "If you charge even a nominal price, it becomes a supply for consideration. In that case, you should issue a normal tax invoice rather than a zero-value free sample challan and consult your CA on valuation rules if the buyer is a related party."
  - q: "Does 'Buy One Get One Free' follow the same rule as free samples?"
    a: "CBIC Circular No. 92/11/2019-GST clarified that 'Buy One Get One Free' is generally treated as a composite or bundled supply of two items for a single total price, rather than a free gift, so ITC is normally not blocked in the same way as standalone free samples. Confirm specific promotional schemes with your CA."
---

## What is a free sample document under GST

Businesses in pharmaceuticals, cosmetics, textiles, electronics, and FMCG routinely hand out promotional units to prospective buyers, doctors, retailers, or trade show visitors. Because no money is collected from the recipient, a regular tax invoice showing a payable amount does not fit the transaction.

Under Indian GST law, a document issued for free samples serves two practical purposes: it acts as a transport and stock-movement record while goods are in transit, and it creates an audit trail showing why stock left your inventory with zero sales revenue.

<div class="gov-warning-text">
  <span class="gov-warning-text__icon" aria-hidden="true">!</span>
  <strong class="gov-warning-text__text">Tax rules on free samples and Input Tax Credit reversal are strict. Confirm your treatment of Section 17(5)(h) ITC reversal and Schedule I related-party valuation with a Chartered Accountant or official CBIC circulars.</strong>
</div>

## When to use a free sample challan vs a tax invoice

Choosing the right document depends on who receives the sample and whether any consideration is involved:

- **Free samples to unrelated buyers (zero consideration):** Not a taxable supply under Section 7(1)(a). Use a Delivery Challan or free sample note showing zero payable amount, and reverse proportionate ITC under Section 17(5)(h).
- **Samples sent to your own branch in another state or a related party:** Covered by Schedule I of the CGST Act. Even without consideration, this is treated as a taxable supply. Use the [standard GST tax invoice generator](/) and charge IGST or CGST+SGST on open market value.
- **Samples billed at a promotional discounted price:** If any price is charged, use a standard tax invoice with the discount recorded clearly.

## How to use this generator

1. Fill in your business name, address, GSTIN, and state under **Seller details**.
2. Enter the recipient's name, delivery address, and GSTIN (if they have one) under **Buyer details**. Verify the **Place of supply** state.
3. Keep the document number prefix (such as `SMP-20261201-101`) or enter your internal challan series.
4. Add each sample item with its description, HSN code, quantity, and unit. Leave the rate at `0` for a pure zero-value sample note, or enter the unit cost if you only want to display reference stock value in the description.
5. Check the **Notes and terms** box. Keep the declaration stating that the goods are promotional samples not meant for sale.
6. Select **Download PDF** or **Print invoice** to save a copy for dispatch and inventory records.

## Worked example with numbers

Suppose a skincare distributor in **Hyderabad (Telangana, code 36)** sends 20 trial bottles of herbal hair oil (HSN `3305`) to a retail pharmacy in **Vijayawada (Andhra Pradesh, code 37)** as free promotional samples.

- **Original purchase cost of the 20 bottles:** ₹100 each = ₹2,000 total.
- **Input GST paid at purchase (18%):** ₹360.
- **On the free sample challan to the pharmacy:**
  - Quantity: `20 Pcs`
  - Unit price charged to recipient: `₹0.00`
  - GST charged to recipient: `₹0.00`
  - Total payable by recipient: `₹0.00` (Rupees Zero Only)
- **In the distributor's monthly GST return (GSTR-3B):** Because these 20 units were disposed of as free samples, the distributor reverses the `₹360` of Input Tax Credit under Section 17(5)(h) in Table 4(B)(2) of GSTR-3B.

If the distributor instead shipped the same 20 bottles to its own warehouse registered under a separate GSTIN in Maharashtra, Schedule I would require a tax invoice charging `18%` IGST on the open market value (`₹2,000 × 18% = ₹360` IGST), and ITC reversal under Section 17(5)(h) would not apply because output tax was paid.

## Common mistakes with free samples

- **Forgetting to reverse ITC:** Claiming purchase ITC on promotional stock and never reversing it in GSTR-3B is one of the most frequent GST audit objections.
- **Charging GST on zero-value B2C samples:** Adding GST onto a sample that has no consideration creates unnecessary tax liability when the recipient cannot even claim credit.
- **Ignoring e-way bill thresholds:** Even when goods move on a Delivery Challan without a sale, verify whether your state or inter-state consignment value triggers an e-way bill before dispatch.
- **Using the same serial number series as regular sales:** Keep a clear prefix (such as `SMP-` or `DC-`) so free sample dispatches do not create gaps or confusion in your GSTR-1 tax invoice serial reporting.
