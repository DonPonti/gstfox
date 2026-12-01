# Content to Verify Before Publishing

The following GST rules, thresholds, and rates referenced across GstFox pages are nuanced or periodically updated by CBIC notifications and GST Council decisions. Confirm each item with a qualified Chartered Accountant (CA) or the official CBIC / GST portal (`cbic.gov.in`, `gst.gov.in`) before final publication.

## 1. Free Sample Invoices (`/gst-invoice-for-free-sample/`)
- **Section 7 & Schedule I (CGST Act):** Confirm the exact wording around zero-consideration samples to unrelated recipients vs. supplies to related/distinct persons (branch transfers) requiring open-market valuation.
- **Section 17(5)(h) ITC Reversal:** Confirm Table 4(B)(2) GSTR-3B reporting reference for reversing Input Tax Credit on goods disposed of as free samples.
- **CBIC Circular No. 92/11/2019-GST:** Verify the "Buy One Get One Free" bundled-supply distinction in FAQs.
- **Rule 55 Delivery Challan & E-way Bill:** Confirm state-specific e-way bill thresholds when transporting free samples on a Delivery Challan.

## 2. Export Invoices under GST (`/export-invoice-under-gst/`)
- **Section 16(3)/(4) IGST Act & Rule 96A:** Confirm current eligibility restrictions on "export with payment of IGST" vs. mandatory LUT route (Form GST RFD-11) for notified goods/services.
- **Section 2(6) IGST Act:** Confirm export-of-service conditions, including permitted INR receipts via Special Rupee Vostro Accounts where applicable.
- **Rule 46 Export Endorsement:** Confirm exact mandatory endorsement phrase on LUT export invoices (`SUPPLY MEANT FOR EXPORT... WITHOUT PAYMENT OF INTEGRATED TAX`).
- **GSTR-1 Table 6A:** Confirm WOPAY / WPAY reporting categories.

## 3. Bill of Supply (`/bill-of-supply-format/` & `/guides/tax-invoice-vs-bill-of-supply-vs-proforma/`)
- **Section 10 & Rule 49:** Verify composition tax rates cited as examples (`1%` traders/manufacturers, `5%` restaurants) and mandatory declaration wording (*"composition taxable person, not eligible to collect tax on supplies"*).
- **₹200 threshold (Section 31(3)(c)):** Confirm conditions where a Bill of Supply need not be issued below ₹200.
- **Rule 46A:** Confirm Invoice-cum-Bill of Supply applicability for mixed taxable + exempt B2C supplies.

## 4. Proforma Invoice (`/proforma-invoice-generator/`)
- **Advance receipts (Notification No. 66/2017-Central Tax & Section 13):** Confirm that advances on services trigger Receipt Voucher (Rule 50) GST liability while ordinary goods advances generally remain exempt from GST at receipt stage.

## 5. Credit Note & Debit Note (`/credit-note-under-gst/` & `/debit-note-under-gst/`)
- **Section 34(2) Credit Note Cut-off:** Confirm the statutory deadline (*30th November following the end of the financial year in which supply was made, or filing of relevant annual return, whichever is earlier*).
- **Section 16(4) Debit Note ITC Delinking:** Confirm that the ITC time limit on Debit Notes follows the financial year of the Debit Note rather than the original invoice.
- **Section 15(3)(b) Post-Supply Discounts:** Confirm pre-supply agreement and ITC reversal requirements distinguishing GST Credit Notes from financial/commercial credit notes.
- **GSTR-1 Table 9B:** Confirm reporting table reference for Credit/Debit notes.

## 6. Freelancer GST Invoices (`/gst-invoice-format-for-freelancers/`)
- **Registration thresholds:** Verify ₹20 lakh / ₹10 lakh (special category states) aggregate turnover thresholds for service providers, plus inter-state exemption under Notification No. 10/2017-Integrated Tax.
- **Rule 47 (30-day invoicing window):** Confirm 30-day time limit for issuing service tax invoices.
- **CBDT Circular No. 23/2017:** Confirm Income Tax TDS calculation excluding separately indicated GST (Section 194J / 194C).

## 7. HSN/SAC Codes & Slabs (`/hsn-sac-code-finder/` & `/gst-calculator/`)
- **CBIC Notification No. 78/2020-Central Tax:** Verify 4-digit vs 6-digit mandatory HSN rules (up to ₹5 crore vs above ₹5 crore aggregate turnover) and any newer CBIC notifications.
- **204 Indicative HSN/SAC Entries (`src/_data/hsnSacCodes.json`):** Review indicative GST slab rates (`0%`, `3%`, `5%`, `12%`, `18%`, `28%`) against the latest GST Council rate rationalisation changes (for example, pre-packaged food grains, garments/footwear value thresholds, and restaurant slabs).

## 8. Mandatory Fields, E-Invoicing & GSTIN (`/guides/mandatory-fields-gst-invoice-rule-46/`, `/guides/gstin-format-explained/`, `/guides/gst-invoice-number-rules/`)
- **Rule 48(4) E-Invoicing Threshold:** Verify the current ₹5 crore AATO mandatory e-invoicing (IRN) threshold and B2C Dynamic QR threshold (₹500 crore).
- **Rule 46 B2C ₹50,000 threshold & Table 13 GSTR-1:** Confirm current reporting details for B2C address rules and cancelled invoice counts.
- **GST State Codes (`src/_data/states.json` & `invoice-calc.js`):** Confirm active state codes `01–24`, `26`, `27`, `29–38`, `97` (Other Territory), `99` (Centre Jurisdiction) and exclusion of legacy codes `25` and `28`.
