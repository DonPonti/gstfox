---
layout: layouts/article.njk
schemaType: Article
permalink: /guides/cgst-sgst-vs-igst/
order: 3
title: "CGST SGST vs IGST: when each GST applies | GstFox"
description: "Learn when to charge CGST+SGST versus IGST under Indian GST, how Place of Supply works, and how to handle bill-to ship-to orders."
h1: "CGST/SGST vs IGST: when which applies"
lede: "A practical guide to deciding between intra-state tax (CGST + SGST) and inter-state tax (IGST) on your invoices."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "Guides", url: "/guides/" }
  - { label: "CGST/SGST vs IGST", url: "/guides/cgst-sgst-vs-igst/" }
toc:
  - { id: "the-core-rule-supplier-location-vs-place-of-supply", label: "The core rule: supplier location vs place of supply" }
  - { id: "intra-state-supply-cgst-sgst-utgst", label: "Intra-state supply (CGST + SGST / UTGST)" }
  - { id: "inter-state-supply-igst", label: "Inter-state supply (IGST)" }
  - { id: "bill-to-ship-to-and-special-cases", label: "Bill-to ship-to and special cases" }
  - { id: "worked-examples-with-numbers", label: "Worked examples with numbers" }
relatedLinks:
  - { label: "Free GST invoice generator", url: "/", desc: "Automatically splits CGST+SGST or IGST using Place of Supply" }
  - { label: "GST calculator", url: "/gst-calculator/", desc: "Check CGST/SGST vs IGST split on any amount" }
  - { label: "GSTIN format explained", url: "/guides/gstin-format-explained/", desc: "Match 2-digit state codes on seller and buyer GSTINs" }
  - { label: "Export invoice under GST", url: "/export-invoice-under-gst/", desc: "Zero-rated inter-state rules for exports" }
faqs:
  - q: "Does the total GST amount change between CGST+SGST and IGST?"
    a: "No. For an 18% GST item worth ₹10,000, intra-state billing charges ₹900 CGST + ₹900 SGST (₹1,800 total tax), while inter-state billing charges ₹1,800 IGST. The customer pays ₹11,800 either way."
  - q: "What if the buyer is from another state but walks into my shop and picks up the goods?"
    a: "Under Section 10(1)(c) of the IGST Act, when supply does not involve movement of goods, the Place of Supply is the location of the goods at the time of delivery to the recipient. If an out-of-state customer buys over the counter in your shop in Hyderabad, Place of Supply is Telangana — so CGST + SGST applies, though the out-of-state buyer may face restrictions claiming ITC of another state's SGST."
  - q: "What happens in a Bill-To Ship-To transaction?"
    a: "Under Section 10(1)(b) of the IGST Act, if you supply goods to A on the direction of B (the third-party buyer), the Place of Supply is deemed to be the principal place of business of B (the Bill-To party), even if goods are shipped to A's address in a different state."
  - q: "What is UTGST and when does it replace SGST?"
    a: "UTGST (Union Territory GST) replaces SGST for intra-territory supplies in Union Territories without a legislature (Chandigarh, Lakshadweep, Dadra & Nagar Haveli and Daman & Diu, Andaman & Nicobar Islands, and Ladakh). Delhi, Puducherry, and Jammu & Kashmir have legislatures and charge SGST."
  - q: "Can a buyer still claim ITC if I charged CGST+SGST instead of IGST by mistake?"
    a: "No, wrong tax head creates compliance trouble. Under Section 77 of the CGST Act / Section 19 of the IGST Act, you must pay the correct tax head and claim a refund of the wrongly paid tax head (or issue a credit note / amendment where permitted) — consult a CA promptly if this happens."
---

## The core rule: supplier location vs place of supply

Indian GST is a destination-based consumption tax. Deciding whether to charge **CGST + SGST** or **IGST** does not depend on whether your company is big or small, or whether your buyer is B2B or B2C. It depends strictly on two states under Sections 7 and 8 of the IGST Act, 2017:

1. **Location of the supplier** (your registered GST state).
2. **Place of supply** (determined under Sections 10 to 13 of the IGST Act).

If both are in the **same state or union territory**, the supply is **intra-state** (`CGST + SGST` or `CGST + UTGST`). If they are in **different states, union territories, or involve import/export**, the supply is **inter-state** (`IGST`).

## Intra-state supply (CGST + SGST / UTGST)

When the supplier's state and the Place of Supply are identical, the total GST rate splits evenly into two equal halves:

- **CGST (Central Goods and Services Tax):** Goes to the Central Government.
- **SGST (State Goods and Services Tax) or UTGST:** Goes to the State or Union Territory Government.

For example, on a `12%` GST item, the invoice displays `6% CGST` and `6% SGST`.

## Inter-state supply (IGST)

When the supplier's state and the Place of Supply differ, the entire tax is collected under a single head:

- **IGST (Integrated Goods and Services Tax):** Goes to the Central Government first, which later settles the state share with the destination state where consumption occurs.

For example, on a `12%` GST item sold from Gujarat (`24`) to Maharashtra (`27`), the invoice displays `12% IGST`.

## Bill-to ship-to and special cases

Watch out for situations where the **buyer's billing state** is not the same as the **Place of Supply**:

- **Over-the-counter retail sales:** Place of supply is the shop's state where goods are handed over, even if the customer lives elsewhere.
- **Goods installed at a site (Section 10(1)(d)):** Place of supply is the site where the machinery or equipment is assembled or installed.
- **Immovable property services (Section 12(3)):** Architect, interior design, hotel, or construction services always have Place of Supply where the property is located, regardless of where the client's head office is registered.
- **Bill-To Ship-To orders (Section 10(1)(b)):** When goods are delivered to a recipient on the instruction of a third person, Place of Supply is the principal place of business of that third person (the Bill-To party).

<div class="gov-warning-text">
  <span class="gov-warning-text__icon" aria-hidden="true">!</span>
  <strong class="gov-warning-text__text">Place of Supply rules for services (Sections 12 and 13 of the IGST Act) include specific exceptions for hotels, restaurants, events, training, and cross-border digital services. Confirm complex transactions with a Chartered Accountant.</strong>
</div>

## Worked examples with numbers

### Example 1: Intra-state sale (same state)
- Seller: Nagpur Furniture Mart, **Maharashtra (27)**
- Buyer & Place of Supply: Pune Office Solutions, **Maharashtra (27)**
- Item: Office Chairs (`HSN 9401`) — `₹40,000.00` taxable value at `18%` GST
- Tax split: **CGST (9%) = `₹3,600.00`** + **SGST (9%) = `₹3,600.00`**
- Total payable: **`₹47,200.00`**

### Example 2: Inter-state sale (different states)
- Seller: Nagpur Furniture Mart, **Maharashtra (27)**
- Buyer & Place of Supply: Bhopal Tech Park, **Madhya Pradesh (23)**
- Item: Office Chairs (`HSN 9401`) — `₹40,000.00` taxable value at `18%` GST
- Tax split: **IGST (18%) = `₹7,200.00`**
- Total payable: **`₹47,200.00`**
