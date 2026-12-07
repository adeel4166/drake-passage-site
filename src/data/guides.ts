export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  sources?: { label: string; url: string }[];
  related: { label: string; href: string }[];
}

export const GUIDES_UPDATED = "7 December 2026";

// scripts/check-static.mjs reads the slugs below: keep `slug: "..."` at the start of its own line.
export const GUIDES: Guide[] = [
  {
    slug: "fob-cif-cnf-ex-works",
    title: "FOB, CIF, CNF and Ex-Works explained",
    description: "What each trade term includes when you buy from Pakistan: who pays the freight, who insures the goods, and when the risk becomes yours.",
    intro: "The same product can have four different prices, depending on the trade term. Before you compare quotes, check what each one includes.",
    sections: [
      {
        heading: "The four terms side by side",
        table: {
          head: ["Term", "Sea freight", "Cargo insurance", "Risk passes to you"],
          rows: [
            ["Ex-Works", "You", "You arrange", "When the goods are ready for collection in Pakistan"],
            ["FOB", "You", "You arrange", "When the goods are on board at the port in Pakistan"],
            ["CNF (CFR)", "Seller", "You arrange", "When the goods are on board at the port in Pakistan"],
            ["CIF", "Seller", "Seller arranges", "When the goods are on board at the port in Pakistan"],
          ],
        },
      },
      {
        heading: "The point many buyers miss",
        paragraphs: [
          "With CNF and CIF the seller pays the freight to your port, but the risk still passes to you when the goods are loaded in Pakistan. If the goods are damaged at sea, the claim goes to the insurer or the carrier.",
          "That is why CNF without insurance is risky. If you buy on CNF, arrange your own cargo cover before the ship sails.",
        ],
      },
      {
        heading: "Which one should you choose?",
        bullets: [
          "First order and no freight forwarder: CIF is the simplest.",
          "You have your own forwarder with good rates: FOB gives you control of the shipping line and the cost.",
          "You have your own insurance policy: CNF avoids paying for cover twice.",
          "You have an agent in Pakistan who handles export customs: Ex-Works.",
        ],
      },
      {
        heading: "Costs that are not in any of these prices",
        paragraphs: ["Import duty, taxes, customs clearance, port charges at your side and delivery to your warehouse are yours under all four terms. Ask your customs broker for these before you fix your selling price."],
      },
      {
        heading: "Compare quotes fairly",
        paragraphs: ["Ask every supplier for the same term, the same port and the same packing. Make sure the quote names the port and says Incoterms 2020, for example “CIF Jebel Ali, Incoterms 2020”. FOB, CNF and CIF are sea terms, so for air shipments ask us for a suitable term."],
      },
    ],
    sources: [
      { label: "International Trade Administration: Know your Incoterms", url: "https://www.trade.gov/know-your-incoterms" },
      { label: "UPS: Incoterms 2020", url: "https://www.ups.com/us/en/supplychain/resources/incoterms-2020" },
    ],
    related: [{ label: "Our terms and conditions", href: "/terms" }, { label: "How an order works", href: "/services" }],
  },
  {
    slug: "steam-vs-sella-rice",
    title: "Raw, steam or sella: which rice to buy",
    description: "The difference between raw white, steam and sella (parboiled) rice, how each one cooks, and what to write in your rice specification.",
    intro: "One variety of paddy can be sold as three different products. The processing changes the colour, the cooking and the price, so it matters as much as the variety name.",
    sections: [
      {
        heading: "The difference at a glance",
        table: {
          head: ["Type", "How it is made", "Colour", "Cooking"],
          rows: [
            ["Raw (white)", "Milled without heat treatment", "White", "Softest, strongest natural aroma, breaks more easily"],
            ["Steam", "Paddy is steamed, dried, then milled", "Creamy white", "Firmer, less breakage, grains stay separate"],
            ["Sella (parboiled)", "Paddy is soaked, steamed, dried, then milled", "Creamy to golden", "Hardest grain, non-sticky, longest cooking time"],
          ],
        },
      },
      {
        heading: "Match it to your customer",
        bullets: [
          "Home cooks who want aroma: raw or steam.",
          "Restaurants cooking biryani: steam or sella.",
          "Caterers holding rice hot for hours: sella.",
          "Price-sensitive everyday rice: IRRI-6, chosen by broken percentage.",
        ],
      },
      {
        heading: "What to write in your specification",
        bullets: [
          "Variety and crop year",
          "Processing: raw, steam or sella, and the colour you expect",
          "Average grain length in millimetres",
          "Maximum moisture, broken grains, and damaged or discoloured grains",
          "Purity, meaning how much of the lot is the named variety",
          "Bag type, bag size and labelling",
        ],
      },
      {
        heading: "Selling it as Basmati in Europe",
        paragraphs: ["The European Code of Practice lists the varieties that can be called Basmati and allows up to 7% of other rice. Laboratories can check the variety by DNA test. If your market is the EU or UK, confirm the variety name in writing before you order."],
      },
      {
        heading: "Test before you commit",
        paragraphs: ["Cook the sample the way your customer will. Measure the grain before and after cooking, and check aroma, stickiness and broken grains. Keep part of the sample to compare with the shipment."],
      },
    ],
    sources: [{ label: "European Code of Practice for Basmati Rice (effective 1 May 2024)", url: "https://ricenewstoday.com/wp-content/uploads/2025/09/EUROPEANCODE-OF-PRACTICE-FOR-BASMATI-RICE.pdf" }],
    related: [{ label: "Our rice", href: "/products/rice" }, { label: "Season calendar", href: "/season-calendar" }],
  },
  {
    slug: "himalayan-salt-grain-sizes",
    title: "Himalayan salt grain sizes and what they are for",
    description: "Fine, medium and coarse Himalayan salt: the size in millimetres, the best use for each, and what to check before you order salt for retail.",
    intro: "“Fine” and “coarse” mean different things to different sellers. Order by millimetres, and you will get the salt you expect.",
    sections: [
      {
        heading: "Edible salt sizes",
        table: {
          head: ["Grade", "Size", "Best for"],
          rows: [
            ["Fine", "0–1 mm", "Table shakers, cooking, baking, food factories"],
            ["Medium", "1–3 mm", "Seasoning blends, meat rubs, cooking"],
            ["Coarse", "2–5 mm", "Grinders, finishing salt, gift jars"],
          ],
        },
      },
      {
        heading: "Bath salt sizes",
        table: {
          head: ["Grade", "Size", "Best for"],
          rows: [
            ["Fine", "0.5–1 mm", "Scrubs, quick dissolving"],
            ["Medium", "2–5 mm", "Bath soaks, blends with oils"],
            ["Coarse", "5–10 mm", "Decorative jars, foot soaks"],
          ],
        },
      },
      {
        heading: "Choosing the colour",
        paragraphs: ["The pink colour comes from natural iron oxide. Because it is natural, the shade changes from one part of the mine to another. If your brand needs an even colour, approve a sample and agree a light and a dark limit. Finer salt always looks paler than coarse salt from the same rock."],
      },
      {
        heading: "Check before you order for retail",
        bullets: [
          "Iodine: natural rock salt is not iodised. Some countries require iodised salt for table use.",
          "Anti-caking agent: without one, fine salt can form lumps in humid climates.",
          "Grinders: test the salt in your own grinder, because pieces that are too large will jam it.",
          "Health claims: many markets restrict claims about minerals on the label.",
          "Purity: ask for the sodium chloride and moisture figures on the certificate of analysis.",
        ],
      },
    ],
    related: [{ label: "Our Himalayan salt", href: "/products/salt" }, { label: "Private label packing", href: "/private-label" }],
  },
  {
    slug: "import-documents-from-pakistan",
    title: "Documents you need to import food from Pakistan",
    description: "A checklist of import documents for rice, salt, spices, fruit and vegetables from Pakistan, with the extra checks made in the EU and UK.",
    intro: "Missing paperwork can hold a container at the port, and storage is charged by the day. Agree the document list before you confirm the order.",
    sections: [
      {
        heading: "The basic set",
        table: {
          head: ["Document", "What it does"],
          rows: [
            ["Commercial invoice", "Shows the goods and the price. Customs uses it to work out duty"],
            ["Packing list", "Shows packages, weights and marks. Customs may check the cargo against it"],
            ["Bill of lading", "The carrier’s contract. You normally need an original to collect the goods"],
            ["Certificate of origin", "Confirms the goods are from Pakistan. It may be needed for a lower duty rate"],
          ],
        },
      },
      {
        heading: "Extra documents by product",
        table: {
          head: ["Product", "Often needed"],
          rows: [
            ["Rice", "Phytosanitary certificate, fumigation certificate, certificate of analysis"],
            ["Fruit, potatoes, onions", "Phytosanitary certificate, import permit, treatment record where required"],
            ["Spices", "Certificate of analysis, including aflatoxin where required"],
            ["Edible salt", "Certificate of analysis"],
            ["Salt lamps", "Electrical safety documents for your market"],
          ],
        },
      },
      {
        heading: "Extra checks in the EU and UK",
        bullets: [
          "EU: 30% of spice mix consignments from Pakistan are checked for aflatoxins under Regulation (EU) 2026/1206.",
          "EU: Pakistani rice was listed for 10% checks for aflatoxins and ochratoxin A in April 2026.",
          "Great Britain: rice and spice mixes from Pakistan are on the list of foods with import restrictions, updated on 23 November 2026.",
          "These lists change often. Check the current rule with your customs broker before each shipment.",
        ],
      },
      {
        heading: "A simple order of work",
        bullets: [
          "Ask your customs broker for the full document list for your product and country.",
          "Send us the list with your enquiry.",
          "Check the draft documents before the ship sails, when mistakes are easy to correct.",
          "Make sure names, weights and product descriptions match on every document.",
        ],
      },
    ],
    sources: [
      { label: "International Trade Administration: Common export documents", url: "https://www.trade.gov/common-export-documents" },
      { label: "Regulation (EU) 2026/1206", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32026R1206" },
      { label: "TDAP: EU agri-food regulations, April 2026", url: "https://tdap.gov.pk/wp-content/uploads/2026/04/AGRINFO-Pakistan-webinar-April-15-2026.pdf" },
      { label: "GOV.UK: Foodstuffs with GB import restrictions", url: "https://www.gov.uk/government/publications/foodstuffs-with-gb-import-restrictions/foodstuffs-with-gb-import-restrictions" },
    ],
    related: [{ label: "Certificates we can arrange", href: "/certifications" }, { label: "Ask about your country", href: "/contact" }],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
