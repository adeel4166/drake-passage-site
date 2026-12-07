// Products shown on /private-label. The packing lines come from each product's
// own packagingOptions, so this page and the product pages cannot disagree.
export const PRIVATE_LABEL_PRODUCTS = [
  { title: "Edible salt", slug: "light-pink-food-grade-salt", category: "salt", href: "/products/salt", image: "/images/products/light-pink-food-grade-salt.jpg" },
  { title: "Bath salt", slug: "bath-salt", category: "salt", href: "/products/salt/bath-salt", image: "/images/products/bath-salt.jpg" },
  { title: "Salt lamps", slug: "natural-pink-salt-lamps", category: "salt", href: "/products/salt/natural-pink-salt-lamps", image: "/images/products/natural-pink-salt-lamps.jpg" },
  { title: "Basmati rice", slug: "basmati-1121-steam", category: "rice", href: "/products/rice", image: "/images/categories/rice.jpg" },
  { title: "Turmeric powder", slug: "turmeric-powder", category: "spices", href: "/products/spices/turmeric-powder", image: "/images/products/turmeric-powder.jpg" },
  { title: "Red chilli powder", slug: "red-chilli-powder", category: "spices", href: "/products/spices/red-chilli-powder", image: "/images/products/red-chilli-powder.jpg" },
] as const;

export const PRIVATE_LABEL_STEPS = [
  { title: "Choose the product", detail: "Tell us the product, grade and grain size you want to sell." },
  { title: "Choose the pack", detail: "Pick the pack type and size, such as a pouch, bag, jar or gift box." },
  { title: "Send your artwork", detail: "Send your logo, label design, barcode and the label text your market requires." },
  { title: "Approve the sample", detail: "Check the product and packing before you confirm the order." },
  { title: "Packing and checks", detail: "We pack to the approved sample and check grade and packing before dispatch." },
  { title: "Shipment", detail: "Goods are shipped on the agreed trade terms, with the export documents your import needs." },
];
