import { company } from "@/data/company";
import { joinOr } from "@/lib/seo";

// Change this date whenever the wording below, or the payment terms in company.ts, changes.
export const TERMS_UPDATED = "7 December 2026";

export const TERMS: { id: string; title: string; points: string[] }[] = [
  {
    id: "orders",
    title: "Orders and contract",
    points: [
      `These terms apply to goods and samples supplied by ${company.legalName} (“we”, “us”) to the buyer (“you”).`,
      "An enquiry sent through this website, by email or on WhatsApp is not an order. An order becomes binding when we issue a proforma invoice or sales contract and you accept it in writing.",
      "If the proforma invoice or signed contract says something different from this page, the proforma invoice or contract applies.",
      "Changes to a confirmed order must be agreed in writing and may affect the price and the loading schedule.",
    ],
  },
  {
    id: "prices",
    title: "Quotations and prices",
    points: [
      "Each quotation is valid until the date written on it. After that date we may need to revise the price.",
      "Prices cover only the goods, packing and trade term stated in the quotation. Anything else is quoted separately.",
    ],
  },
  {
    id: "minimum-order",
    title: "Minimum order",
    points: [
      "The minimum order is flexible and agreed with each buyer, based on the product, packing and destination.",
    ],
  },
  {
    id: "payment",
    title: "Payment",
    points: [
      `New buyers: ${company.paymentTerms.newBuyers}.`,
      `Repeat buyers: ${company.paymentTerms.repeatBuyers}.`,
      "We also accept payment by letter of credit (LC), or on other terms mutually agreed with the buyer. The method agreed for your order is written on the proforma invoice.",
      "An LC must be opened by a bank acceptable to us, on wording agreed before it is issued.",
      "Each party pays the charges of its own bank, unless agreed otherwise.",
      `Pay only to the bank account shown on our proforma invoice. If you receive a message changing our bank details, call us on ${company.phoneDisplay} before you pay.`,
      "Ownership of the goods passes to you when we have received full payment.",
    ],
  },
  {
    id: "trade-terms",
    title: "Trade terms, risk and insurance",
    points: [
      `We quote ${joinOr(company.tradeTerms)}, read according to Incoterms® 2020. CNF has the same meaning as CFR.`,
      "FOB, CIF and CNF: risk passes to you when the goods are loaded on board the vessel at Karachi port, or another port named in the proforma invoice.",
      "Ex-Works: risk passes to you when the goods are made available for collection at the pickup point in Pakistan named in the proforma invoice.",
      "CIF includes the minimum cargo insurance required by Incoterms® 2020. Wider cover can be quoted on request. With FOB, CNF and Ex-Works, cargo insurance is arranged by you.",
    ],
  },
  {
    id: "samples",
    title: "Samples",
    points: [
      `Samples may be free or charged, depending on the product and quantity. We confirm any sample and courier charges with you before dispatch by ${joinOr(company.sampleCouriers)}.`,
      "A sample shows the general quality and type of the product. The specification agreed in writing is the standard for the order.",
    ],
  },
  {
    id: "quality",
    title: "Quality and specifications",
    points: [
      "We supply goods to the specification written in the proforma invoice or contract.",
      "Our products are natural. Small differences in colour, size, shape, grain and moisture are normal and are not a defect when they are within the agreed specification.",
      "Photos and product details on this website are for general guidance.",
      "After delivery, the goods must be stored and handled in suitable conditions. We are not responsible for damage caused by poor storage or handling.",
    ],
  },
  {
    id: "packing",
    title: "Packing and private label",
    points: [
      "Goods are packed as stated in the proforma invoice.",
      "For private label orders, you supply or approve the artwork, label text and barcode before printing. You are responsible for their accuracy and for meeting the label rules of your market.",
      "You confirm that you have the right to use any brand name, logo or design you send us, and you are responsible for any third-party claim about it.",
      "Changes requested after artwork approval may add cost and time.",
    ],
  },
  {
    id: "inspection",
    title: "Inspection and documents",
    points: [
      "Pre-shipment inspection by SGS can be arranged on request. The inspection scope and who pays for it are agreed before the order is confirmed.",
      "Certificate of origin, certificate of analysis (COA) and phytosanitary certificate are available on request. Additional certificates can be arranged to meet the requirements of your destination country.",
      "Tell us which documents your customs authority needs before you confirm the order.",
      "Import permits, customs clearance, duties and taxes in the destination country are your responsibility, as are port storage and demurrage charges there.",
    ],
  },
  {
    id: "schedule",
    title: "Loading schedule and delivery",
    points: [
      "Each product has its own preparation time, depending on the season, quantity and packing. The loading schedule in your quotation is an estimate, not a guaranteed date.",
      "Preparation starts once the agreed advance payment or an acceptable LC is received, or as the agreed payment terms provide. For private label orders, we also need your approved artwork.",
      "Sailing and arrival dates are set by the shipping line and can change. We will tell you about any delay we become aware of.",
    ],
  },
  {
    id: "claims",
    title: "Claims",
    points: [
      "Check the goods as soon as they arrive.",
      "Fresh fruit and vegetables: send your claim in writing within 24 hours of receiving the goods.",
      "All other goods: send your claim in writing within 15 days of receiving the goods.",
      "Include the invoice number, the quantity affected, and clear photos or video of the goods, packing and labels. For larger claims we may ask for a report from an independent surveyor.",
      "Keep the goods available for inspection, and do not return or dispose of them before we have replied, unless food safety or local law requires it.",
      "If a claim is accepted, we will agree a replacement, a credit or a price adjustment with you.",
      "Loss or damage in transit after risk has passed to you should be claimed from the carrier or the cargo insurer. We will provide the shipping documents you need.",
    ],
  },
  {
    id: "cancellation",
    title: "Cancellation and refunds",
    points: [
      "Cancellation requests must be made in writing.",
      "Before preparation starts: we refund your advance, less bank charges.",
      "After preparation starts: we refund your advance, less bank charges and the costs already incurred for your order, such as processing, printed packing and freight bookings.",
      "After the goods are shipped, the order cannot be cancelled.",
      "If we are unable to supply the goods, we refund the advance paid for the goods not supplied.",
    ],
  },
  {
    id: "legal",
    title: "Liability, events beyond control and disputes",
    points: [
      "Neither party is responsible for delay or failure caused by events beyond its reasonable control, such as natural disasters, crop failure, war, strikes, port closures, shipping disruption or government restrictions. The affected party must inform the other promptly, and both will agree a new schedule or cancel the affected part of the order. Payment for goods already shipped remains due.",
      "To the extent the law allows, our total liability for an order is limited to the invoice value of the goods concerned, and we are not liable for indirect losses such as loss of profit.",
      "We will first try to settle any dispute by discussion in good faith. These terms and our orders are governed by the laws of Pakistan, and unresolved disputes go to the courts of Lahore.",
    ],
  },
  {
    id: "website",
    title: "Website use and changes",
    points: [
      "The text, photos and design of this website may not be copied for commercial use without our permission.",
      "We may update these terms. The version on this page on the date your order is confirmed applies to that order.",
    ],
  },
];
