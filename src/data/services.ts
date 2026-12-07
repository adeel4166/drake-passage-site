import { company } from "@/data/company";
import { joinOr } from "@/lib/seo";

export const SERVICES: { title: string; detail: string; link?: { label: string; href: string } }[] = [
  { title: "Product sourcing", detail: "We match your specification with growers, mills and processors in the producing areas of Pakistan.", link: { label: "See our products", href: "/products" } },
  { title: "Samples", detail: `A sample is sent by ${joinOr(company.sampleCouriers)}, so you can check or test the grade before you order in bulk.`, link: { label: "Request a sample", href: "/contact?inquiry=sample" } },
  { title: "Packing and private label", detail: "Bulk bags, retail packs or packs printed with your own brand, depending on the product.", link: { label: "See private label", href: "/private-label" } },
  { title: "Inspection", detail: "We check grade and packing before dispatch. Independent inspection by SGS can be arranged on request." },
  { title: "Export documents", detail: "We prepare the invoice and packing list, and arrange the certificates your country asks for.", link: { label: "See certifications", href: "/certifications" } },
  { title: "Shipping", detail: "With CIF and CNF we book the freight to your port. With FOB we deliver the goods on board at Karachi port." },
];

export const ORDER_STEPS: { title: string; you: string; receive: string }[] = [
  { title: "Enquiry", you: "Send the product, quantity, packing and destination port.", receive: "Our questions, if any detail is missing, and the options that fit your market." },
  { title: "Quote", you: "Compare the price, packing and trade term.", receive: "A written quote with the specification, price, estimated loading schedule and validity date." },
  { title: "Sample", you: "Check the sample, or have it tested by a laboratory you choose.", receive: `A product sample by ${joinOr(company.sampleCouriers)}. Any charges are confirmed before dispatch.` },
  { title: "Contract and payment", you: `Accept the proforma invoice and arrange payment. New buyers: ${company.paymentTerms.newBuyers}, or ask for an LC or other agreed terms. Repeat buyers: ${company.paymentTerms.repeatBuyers}.`, receive: "A proforma invoice that puts every agreed detail in writing." },
  { title: "Preparation and checks", you: "Approve the artwork for private label, and tell us if you want an SGS inspection.", receive: "News of any delay we become aware of, and the inspection report if you ordered one." },
  { title: "Shipment", you: "Pass the documents to your customs broker and arrange import clearance.", receive: "The bill of lading details and the agreed set of shipping documents." },
];

// Numbers match the markers in LoadingIllustration.
export const LOADING_CHECKS: { title: string; detail: string }[] = [
  { title: "Quality", detail: "Samples are taken from the lot and compared with the agreed specification." },
  { title: "Weight and count", detail: "Bags or cartons are counted and the weight is checked." },
  { title: "Packing and labels", detail: "Bags are sound and closed, with the marks and labels you approved." },
  { title: "Container condition", detail: "The container is clean, dry, free of smell and without holes." },
  { title: "Seal", detail: "The doors are sealed and the seal number is recorded." },
];

export const DUTIES: { head: string[]; rows: string[][] } = {
  head: ["Task", "Ex-Works", "FOB", "CNF", "CIF"],
  rows: [
    ["Goods and export packing", "We do", "We do", "We do", "We do"],
    ["Transport to Karachi port", "You do", "We do", "We do", "We do"],
    ["Export customs in Pakistan", "You do", "We do", "We do", "We do"],
    ["Sea freight to your port", "You do", "You do", "We do", "We do"],
    ["Cargo insurance", "You do", "You do", "You do", "We do"],
    ["Import customs, duty and taxes", "You do", "You do", "You do", "You do"],
  ],
};

export const DOCUMENTS: { head: string[]; rows: string[][] } = {
  head: ["Document", "Issued by", "What it is for"],
  rows: [
    ["Commercial invoice and packing list", "Drake Passage", "Customs value, contents and weights"],
    ["Bill of lading", "Shipping line or its agent", "Collecting the goods at your port"],
    ["Certificate of origin", "Chamber of commerce", "Proof that the goods are from Pakistan"],
    ["Certificate of analysis (COA)", "Laboratory", "Test results for the lot"],
    ["Phytosanitary certificate", "Pakistan’s plant health authority", "Plant health clearance for rice, fruit and vegetables"],
    ["Inspection report", "SGS", "Independent check before shipment, on request"],
    ["Insurance certificate", "Insurance company", "Cargo cover on CIF orders"],
  ],
};

export const CLAIM_STEPS: string[] = [
  "Check the goods as soon as they arrive.",
  "Write to us within 24 hours for fresh fruit and vegetables, or within 15 days for all other goods.",
  "Send the invoice number, the quantity affected, and clear photos or video.",
  "If the claim is accepted, we agree a replacement, a credit or a price adjustment with you.",
];
