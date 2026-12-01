---
layout: layouts/article.njk
schemaType: Article
permalink: /guides/mandatory-fields-gst-invoice-rule-46/
order: 1
title: "Mandatory fields on a GST invoice (Rule 46) | GstFox"
description: "Complete checklist of the 16+ mandatory fields required on an Indian GST tax invoice under Rule 46 of the CGST Rules, 2017."
h1: "Mandatory fields on a GST invoice (Rule 46)"
lede: "A plain-English checklist of every field required on a standard Indian GST tax invoice under Rule 46 of the CGST Rules, 2017."
date: 2026-08-20
updated: 2026-12-01
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "Guides", url: "/guides/" }
  - { label: "Mandatory fields (Rule 46)", url: "/guides/mandatory-fields-gst-invoice-rule-46/" }
toc:
  - { id: "visual-layout-of-a-rule-46-invoice", label: "Visual layout of a Rule 46 invoice" }
  - { id: "complete-rule-46-field-checklist", label: "Complete Rule 46 field checklist" }
  - { id: "b2c-invoices-and-the-50000-rule", label: "B2C invoices and the ₹50,000 rule" }
  - { id: "e-invoicing-irn-and-qr-code-rules", label: "E-invoicing (IRN) and QR code rules" }
  - { id: "worked-example-of-a-compliant-invoice", label: "Worked example of a compliant invoice" }
relatedLinks:
  - { label: "Free GST invoice generator", url: "/", desc: "Build a Rule 46 formatted Tax Invoice PDF" }
  - { label: "GST invoice number rules and format", url: "/guides/gst-invoice-number-rules/", desc: "Rules for the 16-character serial number" }
  - { label: "HSN and SAC code finder", url: "/hsn-sac-code-finder/", desc: "Look up required HSN/SAC codes" }
  - { label: "Tax invoice vs bill of supply vs proforma", url: "/guides/tax-invoice-vs-bill-of-supply-vs-proforma/", desc: "When Rule 46 applies vs Rule 49" }
faqs:
  - q: "Is a customer's GSTIN mandatory on every GST invoice?"
    a: "No. Customer GSTIN is mandatory only when the buyer is GST-registered (B2B supplies). For unregistered consumers (B2C supplies), leave GSTIN blank, but capture buyer name, address, and state code if the taxable value is ₹50,000 or more (or if requested by the buyer below ₹50,000)."
  - q: "Can I use a digital or uploaded signature image instead of a physical wet signature?"
    a: "Yes. Rule 46 allows either a physical signature or a digital signature. Note that under the Information Technology Act, a formal Digital Signature Certificate (DSC) differs from a scanned signature image, though many small businesses include an authorised signatory block or DSC depending on internal audit requirements."
  - q: "Is a separate 'Reverse Charge: Yes/No' declaration required?"
    a: "Yes. Rule 46(p) requires the invoice to state whether tax is payable on a reverse charge basis (RCM). If your normal supplies are forward charge, stating 'Tax payable on reverse charge: No' or adding an RCM note avoids ambiguity."
  - q: "When is a Dynamic QR code required on B2C invoices?"
    a: "B2C Dynamic QR code requirements apply only to very large taxpayers whose aggregate turnover exceeds the specified threshold (currently ₹500 crore under CBIC notifications). Small businesses below that threshold do not need a B2C Dynamic QR code, though adding a voluntary UPI QR makes customer payments easier."
  - q: "What happens if an invoice is missing a mandatory Rule 46 field?"
    a: "A buyer may be denied Input Tax Credit under Section 16(2)(a) if the invoice lacks essential details such as supplier GSTIN, taxable value, tax charged, description, or place of supply."
---

## Visual layout of a Rule 46 invoice

Every regular GST taxpayer issuing a taxable supply of goods or services must follow **Rule 46 of the Central Goods and Services Tax (CGST) Rules, 2017**. The diagram below shows how the mandatory blocks sit on a standard A4 invoice.

{% image "src/assets/img/rule-46-layout.png", "Diagram showing the six sections of a Rule 46 GST tax invoice: supplier details, document header, recipient and place of supply, itemised HSN/SAC table, declarations and signature, and CGST/SGST or IGST tax breakup.", "(max-width: 720px) 100vw, 720px", "lazy" %}

## Complete Rule 46 field checklist

Under Rule 46, a GST Tax Invoice must contain the following particulars:

1. **Supplier details:** Legal or trade name, full business address, and 15-character GSTIN.
2. **Consecutive serial number:** Not exceeding 16 characters, in one or multiple series, containing alphabets, numerals, or hyphen/slash (`-`, `/`), unique for a financial year.
3. **Date of issue:** The invoice date.
4. **Registered recipient details (B2B):** Name, address, and GSTIN (or UIN) of the buyer.
5. **Unregistered recipient details (B2C):** Name, address, delivery address, and state name/code where taxable value is ₹50,000 or more (or below ₹50,000 if the buyer requests it to be recorded).
6. **HSN or SAC code:** 4 digits or 6 digits depending on aggregate turnover in the preceding financial year.
7. **Description of goods or services:** Clear commercial description.
8. **Quantity and unit:** Applicable for goods (for example, `10 Nos` or `25 Kg`).
9. **Total value of supply:** Gross line value before tax and discount.
10. **Taxable value:** Value after subtracting any trade discount.
11. **Rate of tax:** Separate rate for CGST, SGST/UTGST, IGST, or Cess.
12. **Amount of tax charged:** Separate rupee amounts for CGST and SGST/UTGST, or IGST.
13. **Place of supply and state name/code:** Mandatory for inter-state supplies, and good practice on all invoices.
14. **Delivery address:** Required if different from the billing address.
15. **Reverse charge status:** Declaration of whether tax is payable on reverse charge basis.
16. **Signature or digital signature:** Signature of the supplier or authorised representative (optional where an e-invoice or electronic invoice complying with IT Act requirements is issued).

<div class="gov-inset-text">
  <p>Export invoices under Rule 46 require an additional endorsement stating whether IGST is paid or the supply is made under LUT without payment of IGST. Check the <a href="/export-invoice-under-gst/">Export invoice under GST</a> page for exact wording.</p>
</div>

## B2C invoices and the ₹50,000 rule

When selling to an unregistered retail customer (B2C) for **less than ₹50,000**, you do not strictly need the customer's name and address on the invoice unless the customer requests it. However, if the supply is an **e-commerce or telecom/online service** (OIDAR/notified cases) or **₹50,000 or above**, Rule 46 requires recording the recipient's name, address, delivery address, state name, and state code.

Also remember the consolidated B2C invoice facility (Rule 46 proviso): for small unregistered B2C supplies below ₹200 per transaction where the customer does not ask for an invoice, a consolidated invoice may be issued at the close of each day (subject to statutory conditions).

## E-invoicing (IRN) and QR code rules

Rule 46 applies to all GST taxpayers, whereas **e-invoicing (Rule 48(4))** applies to B2B and export invoices only if a business's Aggregate Annual Turnover (AATO) crosses the government-notified threshold (₹5 crore in recent notifications — always verify the current threshold on the CBIC or IRP portal).

If e-invoicing applies to your business, you must upload invoice JSON data to an official Invoice Registration Portal (IRP) to obtain an **Invoice Reference Number (IRN)** and **signed QR code**. Standard PDF generators like GstFox do not connect to the IRP.

## Worked example of a compliant invoice

Consider an intra-state sale from **Warangal Textiles (GSTIN `36...`, Telangana)** to **Deccan Apparel (GSTIN `36...`, Telangana)**:

- Invoice No: `WT-2026-0142` (12 characters, unique for FY 2026–27)
- Item: Woven Cotton Shirting (`HSN 5208`), `100 Mtr` @ `₹250.00/Mtr` = `₹25,000.00`
- Trade discount (`5%`): `₹1,250.00`
- Taxable value: `₹23,750.00`
- CGST (`2.5%`): `₹593.75`
- SGST (`2.5%`): `₹593.75`
- Round off: `+₹0.50`
- **Total payable:** `₹24,938.00` (Rupees Twenty Four Thousand Nine Hundred Thirty Eight Only)
- Reverse charge: `No`
- Place of supply: `Telangana (36)`

Every required Rule 46 field is present, allowing the buyer to reconcile GSTR-2B and claim ITC without dispute.
