export interface Certificate {
  name: string;
  shows: string;
  issuedBy: string;
  when: string;
  check: string;
  checkLink?: { label: string; href: string };
}

// Names are passed to the enquiry form (/contact?inquiry=certificate&name=...).
export const CERTIFICATES: Certificate[] = [
  {
    name: "Certificate of origin",
    shows: "That the goods are from Pakistan.",
    issuedBy: "A chamber of commerce in Pakistan",
    when: "For each shipment, once the invoice is final",
    check: "Ask the chamber named on it to confirm the certificate number.",
  },
  {
    name: "Certificate of analysis (COA)",
    shows: "Laboratory results for your lot, such as purity, moisture or residues.",
    issuedBy: "A testing laboratory",
    when: "After the lot is sampled and tested",
    check: "Match the lot number with your packing, and contact the laboratory with the report number.",
  },
  {
    name: "SGS inspection",
    shows: "An independent check of the points you choose, such as quality, weight and packing.",
    issuedBy: "SGS",
    when: "After the inspection, before or during loading",
    check: "Send the PDF to SGS, who will confirm whether it is genuine.",
    checkLink: { label: "Verify an SGS document", href: "https://www.sgs.com/en/verify-sgs-documents" },
  },
  {
    name: "Phytosanitary certificate",
    shows: "That plants and plant products meet the plant health rules of your country.",
    issuedBy: "Pakistan’s government plant health authority",
    when: "Before export, after the official check",
    check: "Your own plant health authority can confirm it. Some countries receive it electronically.",
  },
];

export const TESTS: { head: string[]; rows: string[][] } = {
  head: ["Product", "Tests buyers often ask for", "Documents often needed"],
  rows: [
    ["Edible and bath salt", "Sodium chloride, moisture, insoluble matter, heavy metals", "Certificate of origin, COA"],
    ["Salt lamps", "Electrical safety of the cord, plug and bulb holder", "Certificate of origin, safety documents for your market"],
    ["Rice", "Moisture, broken grains, purity, pesticide residues, aflatoxin", "Certificate of origin, phytosanitary, COA, fumigation"],
    ["Potatoes and onions", "Size, defects, pesticide residues", "Certificate of origin, phytosanitary"],
    ["Spices", "Aflatoxin, moisture, heavy metals, salmonella, illegal dyes. Curcumin for turmeric", "Certificate of origin, COA, phytosanitary where required"],
    ["Mangoes and Kinnow", "Pesticide residues, size, sugar level (Brix)", "Certificate of origin, phytosanitary, treatment record where required"],
  ],
};

export const ARRANGE_STEPS: { title: string; detail: string }[] = [
  { title: "Ask your customs broker", detail: "Get the full list of documents and tests for your product and country." },
  { title: "Send us the list", detail: "We tell you what can be arranged, the cost and the time, before you confirm the order." },
  { title: "Check the drafts", detail: "Check names, weights and descriptions before the final documents are issued." },
];

export const WARNING_SIGNS: string[] = [
  "The lot number, container number or weight does not match your shipment.",
  "The certificate is dated before your goods were produced or packed.",
  "The company name is different from the one on your proforma invoice.",
  "The laboratory or inspection company cannot confirm the report.",
];
