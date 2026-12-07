import type { Company } from "@/lib/types";

export const company: Company = {
  name: "Drake Passage",
  legalName: "Drake Passage (Private) Limited",
  // Do not link to SECP's verify page: it shows the applicant's personal ID number.
  cuin: "0350300",
  ntn: "J654708-3",
  phoneDisplay: "+92 345 689 7420",
  phoneE164: "923456897420",
  email: "drakepassagepvtltd@gmail.com",
  office: "Lahore, Punjab, Pakistan",
  address: "E8-Plaza Shaheen Block, Chinar Bagh, Raiwind Road, Lahore, Pakistan",
  // Latitude,longitude of E8 Plaza on Google Maps.
  mapPoint: "31.3230406,74.244746",
  hours: "Mon–Sat 09:00–18:00 PKT",
  tradeTerms: ["FOB", "CIF", "CNF", "Ex-Works"],
  paymentTerms: {
    repeatBuyers: "70% advance, 30% against BL copy",
    alternative: "LC or terms mutually agreed with the buyer",
  },
  sampleCouriers: ["DHL"],
};
