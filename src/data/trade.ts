// Trade facts per product, shown on product pages, category pages and /season-calendar.
// HS codes: 6-digit level, checked against the UK Trade Tariff in December 2026.
//   Shaped salt pieces follow US CBP ruling N335818 (6815.99, not 2501).
// Container loads are given only where a published figure was found; leave `load` out otherwise.
export interface TradeFacts {
  hsCode: string;
  load?: string;
}

const SALT: TradeFacts = { hsCode: "2501.00", load: "About 25 tonnes in a 20 ft container" };
const SHAPED_SALT: TradeFacts = { hsCode: "6815.99" };
const RICE: TradeFacts = { hsCode: "1006.30", load: "About 25 tonnes in a 20 ft container" };
const POTATO: TradeFacts = { hsCode: "0701.90", load: "About 24 tonnes in a 40 ft reefer container" };

export const LOAD_FALLBACK = "Depends on packing, confirmed with your quote";
export const HS_NOTE = "HS codes are a guide at 6-digit level. Your customs broker should confirm the full code for your country.";

export const TRADE_FACTS: Record<string, TradeFacts> = {
  "dark-pink-food-grade-salt": SALT,
  "light-pink-food-grade-salt": SALT,
  "white-food-grade-salt": SALT,
  "black-salt": SALT,
  "grilling-slabs": SHAPED_SALT,
  "salt-bowls-and-plates": SHAPED_SALT,
  "salt-pestle-and-mortar": SHAPED_SALT,
  "natural-pink-salt-lamps": { hsCode: "9405.21 (LED only) or 9405.29" },
  "bath-salt": { hsCode: "2501.00 plain, 3307.30 if perfumed" },
  "tea-lights-and-candle-holders": { hsCode: "9405.50 or 6815.99" },
  "rock-salt-bricks-and-tiles": SHAPED_SALT,
  "animal-licking-salt": { hsCode: "2501.00" },
  "industrial-rock-salt": SALT,
  "basmati-1121-steam": RICE,
  "basmati-1847": RICE,
  "basmati-1509-sella": RICE,
  "irri-6": RICE,
  "red-potato": POTATO,
  "white-potato": POTATO,
  "fresh-onion": { hsCode: "0703.10", load: "About 24 tonnes in a 40 ft container" },
  "turmeric-powder": { hsCode: "0910.30" },
  "turmeric-finger": { hsCode: "0910.30" },
  "red-chilli-powder": { hsCode: "0904.22" },
  mango: { hsCode: "0804.50" },
  "kinnow-orange": { hsCode: "0805.21", load: "About 24 tonnes in a 40 ft reefer container" },
};

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

export interface Season {
  name: string;
  category: string;
  slugs: string[];
  /** Month numbers (1-12) of harvest or fresh supply. */
  harvest: number[];
  /** Stored or mined goods that are normally available all year. */
  allYear: boolean;
  summary: string;
}

export const SEASONS: Season[] = [
  { name: "Himalayan salt", category: "salt", slugs: ["dark-pink-food-grade-salt", "light-pink-food-grade-salt", "white-food-grade-salt", "black-salt", "grilling-slabs", "salt-bowls-and-plates", "salt-pestle-and-mortar", "natural-pink-salt-lamps", "bath-salt", "tea-lights-and-candle-holders", "rock-salt-bricks-and-tiles", "animal-licking-salt", "industrial-rock-salt"], harvest: [], allYear: true, summary: "Mined all year, no season" },
  { name: "Basmati rice", category: "rice", slugs: ["basmati-1121-steam", "basmati-1847", "basmati-1509-sella"], harvest: [10, 11, 12], allYear: true, summary: "Harvest October to December, stored supply all year" },
  { name: "IRRI-6 rice", category: "rice", slugs: ["irri-6"], harvest: [10, 11], allYear: true, summary: "Harvest October to November, stored supply all year" },
  { name: "Potatoes", category: "potato", slugs: ["red-potato", "white-potato"], harvest: [1, 2, 3], allYear: false, summary: "Fresh harvest January to March, then cold store supply while stocks last" },
  { name: "Onions", category: "onion", slugs: ["fresh-onion"], harvest: [8, 9, 10, 11, 12, 1, 2, 3], allYear: false, summary: "Sindh crop October to March; Balochistan crop August to November" },
  { name: "Red chilli", category: "spices", slugs: ["red-chilli-powder"], harvest: [8, 9, 10], allYear: true, summary: "Harvest August to October, dried supply all year" },
  { name: "Turmeric", category: "spices", slugs: ["turmeric-powder", "turmeric-finger"], harvest: [12, 1, 2], allYear: true, summary: "Harvest December to February, dried supply all year" },
  { name: "Mangoes", category: "fruits", slugs: ["mango"], harvest: [6, 7, 8, 9], allYear: false, summary: "June to September: Sindhri first, then Chaunsa. The government sets the export start date each year" },
  { name: "Kinnow", category: "fruits", slugs: ["kinnow-orange"], harvest: [12, 1, 2, 3, 4], allYear: false, summary: "December to April" },
];

export function seasonFor(slug: string): Season | undefined {
  return SEASONS.find((s) => s.slugs.includes(slug));
}

// Short advice on each category page.
export const BUYER_NOTES: Record<string, string[]> = {
  salt: [
    "Tell us the colour, grain size and whether you need plain or iodised salt. Some countries only allow iodised salt for table use.",
    "For lamps, tell us the plug type, voltage and safety marks your market requires.",
    "Salt draws moisture from the air, so retail packs need a good seal and dry storage.",
  ],
  rice: [
    "State the variety, processing (raw, steam or sella), grain length and maximum broken percentage.",
    "If you will sell it as Basmati in Europe or the UK, confirm the exact variety name with us before ordering.",
    "For the EU and UK, agree the pesticide and mycotoxin tests before shipment.",
  ],
  potato: [
    "Tell us the size grade, skin colour and bag size your market prefers.",
    "Choose fresh crop for the January to March window. Later supply comes from cold storage, so ask about storage time.",
    "Potatoes travel in temperature-controlled containers and need a phytosanitary certificate. Some countries do not allow potato imports from Pakistan, so check your import rules first.",
  ],
  onion: [
    "Tell us the bulb diameter, colour and bag size. Well-cured onions with dry necks travel best.",
    "Prices and export rules can change quickly during the season, so quotes have a short validity.",
    "Ask for ventilated or reefer loading according to the transit time.",
  ],
  spices: [
    "State the mesh size, colour, heat level for chilli and curcumin for turmeric.",
    "Agree the laboratory tests before you order, such as aflatoxin for chilli and heavy metals for turmeric.",
    "Choose whole turmeric fingers if you grind yourself, or powder if you pack directly for retail.",
  ],
  fruits: [
    "Book early. Both fruits have a fixed season, and space on flights and in reefer containers fills up.",
    "Tell us the variety, count per carton and ripeness you need on arrival.",
    "Some markets require hot water or cold treatment, so send us your import permit conditions first.",
  ],
};
