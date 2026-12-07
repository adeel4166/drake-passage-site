import { company } from "@/data/company";
import { joinOr, lowerFirst } from "@/lib/seo";

export const FAQS: { question: string; answer: string }[] = [
  { question: "Is Drake Passage a registered company?", answer: `Yes. ${company.legalName} is registered with the Securities and Exchange Commission of Pakistan (SECP), registration number ${company.cuin}. Our national tax number (NTN) is ${company.ntn}.` },
  { question: "What is your minimum order quantity?", answer: "Our minimum order is flexible and agreed with each buyer, based on the product, packing and destination. Tell us the quantity you need, including for a trial order, and we will suggest a practical option." },
  { question: "What are your payment terms?", answer: `Payment terms are agreed with you and written on the proforma invoice. Repeat buyers: ${lowerFirst(company.paymentTerms.repeatBuyers)}. We also accept ${company.paymentTerms.alternative}.` },
  { question: "Which trade terms do you quote?", answer: `${joinOr(company.tradeTerms)}. FOB is quoted at Karachi port, CIF and CNF to your destination port. Ex-Works means you collect from the agreed pickup point in Pakistan.` },
  { question: "Can I get a sample before ordering?", answer: `Yes. Samples may be free or charged, depending on the product and quantity. We confirm any sample and courier charges with you before dispatch by ${joinOr(company.sampleCouriers)}.` },
  { question: "How long does an order take?", answer: "Each product has its own preparation time, depending on the season, quantity and packing. We give you an estimated loading schedule with your quote, and preparation starts once your advance payment or LC is received, or as agreed in your payment terms." },
  { question: "Can you pack under our own brand?", answer: "Yes, where the product allows. Salt, rice and ground spices can be packed in retail packs with your design. See the private label page for pack types." },
  { question: "Can you supply a custom grade or grain size?", answer: "Send us your specification sheet. We will tell you what we can match and confirm it in the quote before you order." },
  { question: "Which documents come with a shipment?", answer: "Certificate of origin, certificate of analysis (COA), SGS inspection and phytosanitary certificate are available on request. Additional certificates can be arranged to meet the requirements of your destination country." },
];
