---
layout: layouts/tool.njk
schemaType: SoftwareApplication
toolType: calculator
permalink: /gst-calculator/
order: 8
title: "GST calculator India — Add or remove GST online | GstFox"
description: "Free online GST calculator for India. Add GST to base price or remove GST from inclusive MRP with instant CGST, SGST, and IGST split."
h1: "GST calculator"
lede: "Calculate GST-exclusive or GST-inclusive amounts and see the exact CGST, SGST, or IGST breakdown in your browser."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "All tools", url: "/tools/" }
  - { label: "GST calculator", url: "/gst-calculator/" }
toc:
  - { id: "how-the-gst-calculator-works", label: "How the GST calculator works" }
  - { id: "add-gst-vs-remove-gst-formulas", label: "Add GST vs remove GST formulas" }
  - { id: "worked-example-with-numbers", label: "Worked example with numbers" }
  - { id: "indian-gst-tax-slabs", label: "Indian GST tax slabs" }
  - { id: "common-gst-calculation-mistakes", label: "Common GST calculation mistakes" }
relatedLinks:
  - { label: "Free GST invoice generator", url: "/", desc: "Generate a full PDF Tax Invoice with line-item GST" }
  - { label: "CGST/SGST vs IGST: when which applies", url: "/guides/cgst-sgst-vs-igst/", desc: "Rules for intra-state and inter-state supplies" }
  - { label: "HSN and SAC code finder", url: "/hsn-sac-code-finder/", desc: "Look up indicative GST slabs by HSN/SAC code" }
faqs:
  - q: "How do I reverse-calculate GST from a GST-inclusive price?"
    a: "Divide the inclusive price by (1 + GST rate / 100) to get the base taxable value, then subtract that base value from the inclusive price. For example, at 18% GST, divide by 1.18 — do not subtract 18% directly."
  - q: "Why is subtracting 18% from ₹118 wrong?"
    a: "18% of ₹118 is ₹21.24, leaving ₹96.76, which is incorrect. Because GST was added as 18% of ₹100, reversing it requires dividing ₹118 by 1.18 to get ₹100.00 base value and ₹18.00 GST."
  - q: "How is GST split between CGST, SGST, and IGST?"
    a: "For intra-state supplies (seller state equals place of supply), the total GST rate splits equally: 9% CGST + 9% SGST for an 18% slab. For inter-state supplies, the entire 18% is charged as IGST."
  - q: "Does this calculator handle custom rates like 0.25% or 3%?"
    a: "Yes. Select a quick slab button (0%, 3%, 5%, 12%, 18%, 28%) or type any custom rate directly into the GST rate box (for example, 0.25% for rough diamonds or 1.5% for specific schemes)."
  - q: "Should my invoice show prices before GST or inclusive of GST?"
    a: "On a B2B or B2C Tax Invoice under Rule 46, item unit rates and taxable values are normally shown exclusive of GST, with CGST/SGST or IGST added below. Retail MRPs are GST-inclusive, so retailers often use Remove GST mode to extract the taxable rate."
---

## How the GST calculator works

Shopkeepers, freelancers, and accountants frequently need to move between **tax-exclusive** quotes ("₹10,000 + 18% GST") and **tax-inclusive** retail prices ("₹11,800 MRP including GST"). This calculator handles both directions instantly and shows the exact rupee split for **CGST + SGST** (intra-state) or **IGST** (inter-state).

1. Enter your **Amount** in rupees.
2. Pick a common **GST rate** (`0%`, `3%`, `5%`, `12%`, `18%`, `28%`) or enter a custom rate.
3. Choose **Add GST** (when your amount is the base price before tax) or **Remove GST** (when your amount already includes GST).
4. Choose **Intra-state** (`CGST + SGST`) or **Inter-state** (`IGST`).

## Add GST vs remove GST formulas

### Adding GST (exclusive to inclusive)

<div class="gov-inset-text">
  <p><strong>GST Amount</strong> = Base Price × (GST Rate ÷ 100)<br>
  <strong>Total Price</strong> = Base Price + GST Amount</p>
</div>

### Removing GST (inclusive to exclusive)

<div class="gov-inset-text">
  <p><strong>Base Price</strong> = Total Price ÷ (1 + GST Rate ÷ 100)<br>
  <strong>GST Amount</strong> = Total Price − Base Price</p>
</div>

## Worked example with numbers

Suppose a mobile accessories retailer in **Hyderabad** sells a Bluetooth speaker at an MRP of **₹2,360.00** (inclusive of **18% GST**) to a walk-in customer in Telangana.

- Mode: **Remove GST** (`18%`, intra-state)
- Base taxable value: `2,360 ÷ 1.18 = ₹2,000.00`
- Total GST embedded in the MRP: `2,360 − 2,000 = ₹360.00`
- **CGST (9%):** `₹180.00`
- **SGST (9%):** `₹180.00`
- **Total invoice value:** `₹2,360.00`

Now suppose the same retailer quotes a corporate client **₹2,000.00 + GST** for an inter-state order to Karnataka:

- Mode: **Add GST** (`18%`, inter-state)
- Base taxable value: `₹2,000.00`
- **IGST (18%):** `₹360.00`
- **Total invoice value:** `₹2,360.00`

## Indian GST tax slabs

| GST slab | Typical goods and services |
| --- | --- |
| `0%` | Fresh unpackaged food grains, fresh milk, fresh vegetables, printed books, basic healthcare |
| `3%` | Gold, silver, precious jewellery |
| `5%` | Packaged staple foods, basic cotton fabrics, railway/economy air transport, restaurant services (without ITC) |
| `12%` | Processed foods, certain medical devices, bicycles, business class air travel |
| `18%` | Most IT/consulting services, electronics, stationery, furniture, industrial goods |
| `28%` | Automobiles, cement, air conditioners, luxury/sin goods (some with additional Compensation Cess) |

<div class="gov-inset-text">
  <p>GST Council notifications periodically revise slab rates for specific HSN/SAC entries. Always verify the current applicable rate on the official CBIC tariff schedule or with a Chartered Accountant before invoicing.</p>
</div>

## Common GST calculation mistakes

- **Deducting the GST percentage directly from an MRP:** Multiplying an inclusive price by `0.82` instead of dividing by `1.18` understates the taxable value and overstates the tax.
- **Applying GST after adding round-off instead of before:** Always calculate GST on the taxable value (after trade discounts), then round the final grand total if using round-off.
- **Forgetting Compensation Cess on 28% items:** Certain goods like motor vehicles or aerated drinks carry a GST Compensation Cess in addition to 28% GST.
