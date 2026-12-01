---
layout: layouts/tool.njk
schemaType: SoftwareApplication
permalink: /gst-invoice-format-for-freelancers/
order: 7
title: "GST invoice format for freelancers (SAC codes) | GstFox"
description: "Create a GST invoice for freelance services with SAC codes (998314, 998391), 18% GST, bank/UPI QR details, and A4 PDF export."
h1: "GST invoice format for freelancers"
lede: "Bill Indian or corporate clients with SAC codes, automatic CGST/SGST or IGST calculation, TDS-ready taxable totals, and optional UPI QR payment."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "All tools", url: "/tools/" }
  - { label: "GST invoice format for freelancers", url: "/gst-invoice-format-for-freelancers/" }
toolConfig:
  preset: "freelancer"
  docTitle: "TAX INVOICE"
  taxMode: "auto"
  defaultGst: 18
  defaultUnit: "Hrs"
  defaultHsn: "998314"
  defaultNotes: "Payment due within 15 days. Please deduct applicable TDS only on the taxable value (excluding GST), as per CBDT Circular 23/2017."
  invPrefix: "FRL"
  helperNote: "Pre-filled with common service defaults (18% GST, SAC 998314, Hrs unit). Billing an overseas client under LUT? Switch to the Export invoice under GST tool."
toc:
  - { id: "gst-invoicing-for-indian-freelancers", label: "GST invoicing for Indian freelancers" }
  - { id: "common-sac-codes-for-freelancers", label: "Common SAC codes for freelancers" }
  - { id: "how-to-use-this-generator", label: "How to use this generator" }
  - { id: "worked-example-with-numbers", label: "Worked example with numbers" }
  - { id: "common-mistakes-freelancers-make", label: "Common mistakes freelancers make" }
relatedLinks:
  - { label: "Export invoice under GST", url: "/export-invoice-under-gst/", desc: "Bill foreign clients at 0% IGST under LUT" }
  - { label: "HSN and SAC code finder", url: "/hsn-sac-code-finder/", desc: "Search all service accounting codes (99xxxx)" }
  - { label: "CGST/SGST vs IGST: when which applies", url: "/guides/cgst-sgst-vs-igst/", desc: "Billing clients in your state vs another state" }
  - { label: "Proforma invoice generator", url: "/proforma-invoice-generator/", desc: "Send an advance quote before starting a sprint" }
faqs:
  - q: "Do all freelancers in India have to register for GST?"
    a: "No. Service providers are generally exempt from mandatory GST registration until aggregate turnover exceeds ₹20 lakh in a financial year (₹10 lakh in specified special category states). However, certain inter-state or e-commerce cases have specific rules — confirm your threshold with a CA."
  - q: "If I am not GST-registered, can I still charge GST on my invoice?"
    a: "No. Unregistered freelancers must never charge GST or display a fake GSTIN. If you are unregistered, leave Seller GSTIN blank, set GST % to 0, or use a plain commercial bill without GST lines."
  - q: "Which SAC code should software developers, designers, and writers use?"
    a: "Software, web, and app development normally falls under SAC 998314. Graphic, UI/UX, and branding design typically uses SAC 998391. Management/business consulting uses 998311/998312, digital marketing/advertising uses 998361, and IT consulting uses 998313."
  - q: "How does TDS interact with GST on a freelancer's invoice?"
    a: "Under CBDT Circular No. 23/2017, when GST is shown separately on the invoice, Indian corporate clients must deduct Income Tax TDS (for example, 10% under Section 194J) only on the base service fee, NOT on the GST component."
  - q: "When do I charge IGST instead of CGST + SGST to an Indian client?"
    a: "Compare your registered GST state with your client's Place of Supply state. If you work in Telangana and your client is registered in Karnataka, charge 18% IGST. If both are in Telangana, charge 9% CGST + 9% SGST."
  - q: "Can freelancers bill international clients without charging 18% GST?"
    a: "Yes, provided you obtain GST registration, file an annual LUT (Form RFD-11), satisfy export of service conditions under Section 2(6) of the IGST Act, and receive payment in convertible foreign exchange (or permitted INR). Use our Export invoice under GST tool for LUT invoices."
---

## GST invoicing for Indian freelancers

Independent software engineers, UI/UX designers, copywriters, marketing consultants, photographers, and solo agencies registered under GST must issue a compliant Tax Invoice for every taxable service (usually within **30 days** of supplying the service under Section 31(2) read with Rule 47).

Unlike product sellers who use HSN codes for physical goods, service providers use **6-digit Service Accounting Codes (SAC)** starting with `99`, and commonly bill by hours (`Hrs`), days (`Days`), months (`Month`), or fixed project milestones (`Unit`).

<div class="gov-inset-text">
  <p>Service turnover registration thresholds (₹20 lakh / ₹10 lakh) and TDS sections (194J vs 194C) depend on your state and exact nature of work. Confirm your registration obligation and SAC classification with a Chartered Accountant or the CBIC GST portal.</p>
</div>

## Common SAC codes for freelancers

| Service type | SAC code | Common GST rate |
| --- | --- | --- |
| Software, web, and mobile app design/development | `998314` | 18% |
| IT consulting and technical support | `998313` | 18% |
| Graphic design, UI/UX, branding, specialty design | `998391` | 18% |
| Digital marketing and advertising services | `998361` | 18% |
| Management and business consulting | `998311` | 18% |
| Content translation and interpretation | `998395` | 18% |
| Commercial photography | `998381` | 18% |
| Video production and editing | `999612` | 18% |

Need another service code? Use the [HSN and SAC code finder](/hsn-sac-code-finder/) to search and insert codes directly into your invoice.

## How to use this generator

1. Enter your business or personal trade name, address, 15-digit GSTIN, and state under **Seller details**.
2. Enter your client's company name, registered address, 15-digit GSTIN, and state under **Buyer details**.
3. Set your invoice number (for example, `FRL-2026-012`), issue date, and payment due date.
4. Add each deliverable or retainer line item with its **SAC code** (`998314`, `998391`, etc.), quantity, unit (`Hrs`, `Month`, or `Unit`), rate, and `18%` GST.
5. Add your bank account details and UPI ID so clients can pay quickly by NEFT/IMPS or scan your UPI QR code.
6. Keep the TDS reminder note in **Notes and terms**, check the A4 preview, and select **Download PDF**.

## Worked example with numbers

A freelance full-stack developer registered in **Pune (Maharashtra, code 27)** bills a SaaS startup in **Bengaluru (Karnataka, code 29)** for November frontend and API work under SAC `998314` (`18%` GST).

- Line 1: Frontend React engineering — `60 Hrs` × `₹1,500.00` = `₹90,000.00`
- Line 2: API integration & deployment — `1 Unit` × `₹25,000.00` = `₹25,000.00`
- Taxable subtotal: `₹1,15,000.00`
- IGST (`18%`, Maharashtra to Karnataka): `₹20,700.00`
- **Total Invoice Value:** `₹1,35,700.00` (Rupees One Lakh Thirty Five Thousand Seven Hundred Only)

If the client deducts `10%` TDS under Section 194J, TDS applies only on `₹1,15,000.00` (`₹11,500.00`), so the net bank transfer to the freelancer is `₹1,35,700.00 − ₹11,500.00 = ₹1,24,200.00`.

## Common mistakes freelancers make

- **Using an HSN product code instead of a 99xxxx SAC code:** Always pick a `99xxxx` SAC code for services.
- **Letting clients deduct TDS on the GST-inclusive total:** State your base taxable value clearly and keep the CBDT Circular 23/2017 note on your invoice.
- **Forgetting the 30-day invoicing window:** Under Rule 47, service tax invoices should generally be issued within 30 days of completing the service.
- **Charging GST to foreign clients without checking LUT:** Before zero-rating overseas income, ensure your LUT is filed for the current financial year.
