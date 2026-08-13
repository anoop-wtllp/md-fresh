export type Category =
  | "Frozen Vegetables"
  | "Frozen Fruits"
  | "Frozen Pastes";

export type Product = {
  id: string;
  name: string;
  image: string;
  category: Category;
  blurb: string;
  cut: string;
  shelfLife: string;
  packs: string[];
  grades: { label: string; swatch: string }[];
  isNew?: boolean;
};

export const COMPANY = {
  name: "M.D. Fresh Veg",
  shortName: "MD FRESH VEG",
  tagline: "Perfectly Preserved Freshness.",
  established: 2010,
  phone: "+91 98377 66000",
  phoneHref: "+919837766000",
  email: "mdfvcp@mdfreshveg.com",
  address: "Ram Nagar, Iglas, Aligarh, UP 202002",
  whatsapp: "https://wa.me/919837766000",
  year: 2026,
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Process", href: "/process" },
  { label: "Markets", href: "/markets" },
  { label: "Contact", href: "/contact" },
];

const GRADES = [
  { label: "Grade A", swatch: "#2e7d32" },
  { label: "Grade B", swatch: "#7ab829" },
  { label: "Custom", swatch: "#c1272d" },
];

const RETAIL = ["500 g", "1 kg", "10 kg Bulk"];
const BULK = ["1 kg", "10 kg Bulk"];
const SHELF = "24 months at −18°C";

/**
 * NOTE: the first ten SKUs are the range published on the live site. The rest
 * are additions for this build and should be confirmed against what the plant
 * actually runs before this goes to production.
 */
export const PRODUCTS: Product[] = [
  // ---------- vegetables ----------
  {
    id: "peas",
    name: "Frozen Green Peas",
    image: "/images/prod-peas.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Shelled at the peak of harvest and IQF frozen within hours — sweetness, colour and bite held exactly as picked.",
    cut: "Whole shelled, 7–11 mm",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
  },
  {
    id: "corn",
    name: "Frozen Sweet Corn",
    image: "/images/prod-corn.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Kernels cut whole, blanched and flash-frozen free-flowing — no clumping, no added sugar, no preservatives.",
    cut: "Whole kernel",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
  },
  {
    id: "beans",
    name: "Frozen Green Beans",
    image: "/images/prod-beans.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Uniformly cut, graded and frozen individually so every portion pours out crisp and ready for the pan.",
    cut: "Cut 20–25 mm, or whole",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
  },
  {
    id: "carrot",
    name: "Frozen Carrot",
    image: "/images/prod-carrot.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Diced or sliced to spec, blanched for colour retention and locked at −18°C through the entire cold chain.",
    cut: "Dice 10 mm, slice or baton",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
  },
  {
    id: "mixed",
    name: "Frozen Mixed Vegetables",
    image: "/images/prod-mixed.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Peas, corn, carrot and beans blended to your ratio — one pack, consistent kitchen output, zero prep time.",
    cut: "Blended to your ratio",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
  },
  {
    id: "broccoli",
    name: "Frozen Broccoli Florets",
    image: "/images/prod-broccoli.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Cut to even florets and blanched briefly so the heads stay deep green and firm instead of going olive and soft.",
    cut: "Florets 30–50 mm",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "cauliflower",
    name: "Frozen Cauliflower Florets",
    image: "/images/prod-cauliflower.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Clean white florets, sorted for size and free of stalk — straight into a gravy or a bake with no trimming.",
    cut: "Florets 30–50 mm",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "okra",
    name: "Frozen Okra (Bhindi)",
    image: "/images/prod-okra.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Cut and frozen fast enough to keep the pieces separate and the texture firm — the hardest vegetable to freeze well.",
    cut: "Cut 15–20 mm, or whole",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "spinach",
    name: "Frozen Spinach (Palak)",
    image: "/images/prod-spinach.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Washed leaf, blanched and frozen as chopped portions or leaf — a year-round palak base with no grit and no waste.",
    cut: "Chopped or whole leaf",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "greenchilli",
    name: "Frozen Green Chilli",
    image: "/images/prod-greenchilli.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Whole or cut green chilli frozen at harvest heat level, so pungency stays consistent batch after batch.",
    cut: "Whole, or cut 10 mm",
    shelfLife: SHELF,
    packs: BULK,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "capsicum",
    name: "Frozen Capsicum Dices",
    image: "/images/prod-capsicum.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Green, red or yellow bell pepper diced to a single size — even colour distribution in every scoop.",
    cut: "Dice 10–15 mm, or strips",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "babycorn",
    name: "Frozen Baby Corn",
    image: "/images/prod-babycorn.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Tender young cobs graded by length, blanched and frozen whole or cut for stir-fry and continental menus.",
    cut: "Whole, halved or cut 25 mm",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "mushroom",
    name: "Frozen Button Mushroom",
    image: "/images/prod-mushroom.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Button mushrooms frozen whole or sliced — none of the browning and weight loss that comes with fresh storage.",
    cut: "Whole or sliced 5 mm",
    shelfLife: SHELF,
    packs: RETAIL,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "coriander",
    name: "Frozen Coriander, Chopped",
    image: "/images/prod-coriander.jpg",
    category: "Frozen Vegetables",
    blurb:
      "Washed, chopped and frozen loose so a kitchen can measure out exactly what it needs and keep the rest at −18°C.",
    cut: "Chopped 3–5 mm",
    shelfLife: "18 months at −18°C",
    packs: BULK,
    grades: GRADES,
    isNew: true,
  },

  // ---------- fruits ----------
  {
    id: "jamun",
    name: "Frozen Jamun",
    image: "/images/prod-jamun.jpg",
    category: "Frozen Fruits",
    blurb:
      "Black plum, de-stoned and IQF frozen at seasonal peak — a six-week fruit made available all twelve months.",
    cut: "De-stoned whole",
    shelfLife: SHELF,
    packs: BULK,
    grades: GRADES,
  },
  {
    id: "litchi",
    name: "Frozen Litchi",
    image: "/images/prod-litchi.jpg",
    category: "Frozen Fruits",
    blurb:
      "Peeled and de-seeded litchi that keeps the aroma of a freshly opened crate straight through to dessert service.",
    cut: "Peeled, de-seeded whole",
    shelfLife: SHELF,
    packs: BULK,
    grades: GRADES,
  },
  {
    id: "mango",
    name: "Frozen Mango Chunks",
    image: "/images/prod-mango.jpg",
    category: "Frozen Fruits",
    blurb:
      "Ripe mango cheeks cubed and frozen individually — pulp-grade sweetness without the seasonal price swing.",
    cut: "Cubes 15–20 mm, or slices",
    shelfLife: SHELF,
    packs: BULK,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "strawberry",
    name: "Frozen Strawberry",
    image: "/images/prod-strawberry.jpg",
    category: "Frozen Fruits",
    blurb:
      "Hulled whole berries frozen fast enough to hold their shape on thaw — for bakery, dairy and beverage lines.",
    cut: "Hulled whole, or halved",
    shelfLife: SHELF,
    packs: BULK,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "pomegranate",
    name: "Frozen Pomegranate Arils",
    image: "/images/prod-pomegranate.jpg",
    category: "Frozen Fruits",
    blurb:
      "Hand-separated arils, frozen loose so they stay whole and jewel-bright instead of bleeding into each other.",
    cut: "Whole arils",
    shelfLife: SHELF,
    packs: BULK,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "guava",
    name: "Frozen Guava",
    image: "/images/prod-guava.jpg",
    category: "Frozen Fruits",
    blurb:
      "Deseeded guava in slices or chunks — the aroma survives freezing far better than it survives cold storage.",
    cut: "Slices or chunks",
    shelfLife: SHELF,
    packs: BULK,
    grades: GRADES,
    isNew: true,
  },
  {
    id: "papaya",
    name: "Frozen Papaya Cubes",
    image: "/images/prod-papaya.jpg",
    category: "Frozen Fruits",
    blurb:
      "Ripe papaya cubed at a uniform size for fruit bowls, smoothie bases and bakery fillings.",
    cut: "Cubes 15–20 mm",
    shelfLife: SHELF,
    packs: BULK,
    grades: GRADES,
    isNew: true,
  },

  // ---------- pastes ----------
  {
    id: "tomato",
    name: "Frozen Tomato Paste",
    image: "/images/prod-tomato.jpg",
    category: "Frozen Pastes",
    blurb:
      "Ripe tomato cooked down and frozen in portion blocks — consistent acidity and colour through the year.",
    cut: "Portion blocks",
    shelfLife: "18 months at −18°C",
    packs: BULK,
    grades: GRADES,
  },
  {
    id: "garlic",
    name: "Frozen Garlic Paste",
    image: "/images/prod-garlic.jpg",
    category: "Frozen Pastes",
    blurb:
      "Peeled and ground fresh, then frozen the same day — no acidity, no bitterness, no stabilisers.",
    cut: "Fine paste",
    shelfLife: "18 months at −18°C",
    packs: BULK,
    grades: GRADES,
  },
  {
    id: "ginger",
    name: "Frozen Ginger Paste",
    image: "/images/prod-ginger.jpg",
    category: "Frozen Pastes",
    blurb:
      "Full-strength ginger frozen the day it is ground, so the heat in the pan is the heat you specified.",
    cut: "Fine paste",
    shelfLife: "18 months at −18°C",
    packs: BULK,
    grades: GRADES,
  },
];

export const CATEGORY_LIST: Category[] = [
  "Frozen Vegetables",
  "Frozen Fruits",
  "Frozen Pastes",
];

export const VEGETABLES = PRODUCTS.filter(
  (p) => p.category === "Frozen Vegetables"
);
export const FRUITS = PRODUCTS.filter((p) => p.category === "Frozen Fruits");
export const PASTES = PRODUCTS.filter((p) => p.category === "Frozen Pastes");

/** The five-SKU set driving the interactive carousel. */
export const SHOWCASE = PRODUCTS.filter((p) =>
  ["peas", "corn", "broccoli", "babycorn", "mixed"].includes(p.id)
);

export const NEW_ARRIVALS = PRODUCTS.filter((p) => p.isNew).slice(0, 5);

export const BEST_SELLERS = PRODUCTS.filter((p) =>
  [
    "peas",
    "corn",
    "mixed",
    "broccoli",
    "okra",
    "spinach",
    "babycorn",
    "mango",
    "tomato",
    "garlic",
  ].includes(p.id)
);

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Raw Material Sourcing",
    image: "/images/process-1-sourcing.jpg",
    copy: "Contract farms across the Aligarh agri-belt deliver within hours of harvest, fully traceable to the plot.",
  },
  {
    n: "02",
    title: "Sorting & Grading",
    image: "/images/process-2-sorting.jpg",
    copy: "Optical and manual grading strips out off-colour, undersize and foreign matter before anything moves on.",
  },
  {
    n: "03",
    title: "Washing, Peeling & Cutting",
    image: "/images/process-3-washing.jpg",
    copy: "Multi-stage potable water wash, then peeling and cutting to the exact size specification you order.",
  },
  {
    n: "04",
    title: "Blanching in Hot Water",
    image: "/images/process-4-blanching.jpg",
    copy: "A precisely timed hot-water blanch deactivates enzymes and fixes natural colour and texture.",
  },
  {
    n: "05",
    title: "IQF Freezing",
    image: "/images/process-5-freezing.jpg",
    copy: "Individual Quick Freezing at −30°C to −40°C for 10–12 minutes — ice crystals stay small, cell walls stay intact.",
  },
  {
    n: "06",
    title: "Frozen Storage",
    image: "/images/process-6-storage.jpg",
    copy: "Held free-flowing at −18°C and dispatched in an unbroken cold chain, anywhere in the country or overseas.",
  },
];

export const FEATURES = [
  {
    n: "01",
    icon: "MapPin",
    title: "Prime Agri-Belt Location",
    copy: "Sited inside the Aligarh growing belt, so raw material reaches the line the same day it leaves the field.",
  },
  {
    n: "02",
    icon: "Snowflake",
    title: "Advanced IQF Line",
    copy: "Individual Quick Freezing at −30°C to −40°C in 10–12 minutes keeps every piece separate and intact.",
  },
  {
    n: "03",
    icon: "Truck",
    title: "End-to-End Cold Chain",
    copy: "From the freezer tunnel to your dock, product never leaves −18°C — storage, loading and transit included.",
  },
  {
    n: "04",
    icon: "FlaskConical",
    title: "Food-Tech Led QC",
    copy: "In-house food technologists run checks at intake, post-blanch and pre-dispatch against written specs.",
  },
  {
    n: "05",
    icon: "Ship",
    title: "Export-Ready",
    copy: "Documentation, packaging and container loading built for overseas buyers and long-haul shipments.",
  },
  {
    n: "06",
    icon: "Factory",
    title: "Ready Infrastructure",
    copy: "Capacity, captive power and cold storage already in place — volumes scale without a lead-time penalty.",
  },
];

export const MARKETS = [
  {
    icon: "UtensilsCrossed",
    title: "HORECA",
    copy: "Hotels, restaurants and catering kitchens running consistent portions year-round.",
  },
  {
    icon: "Factory",
    title: "Food Processors",
    copy: "Ready-meal, snack and sauce manufacturers buying to a fixed specification.",
  },
  {
    icon: "Store",
    title: "Retail & Distribution",
    copy: "Retail packs and distributor volumes for modern trade and general trade.",
  },
  {
    icon: "Globe",
    title: "Exports",
    copy: "Overseas buyers served with export-grade packing and container-ready loads.",
  },
];

/** First entry renders as the tall bento card; the rest stack beside it. */
export const CATEGORIES = [
  {
    title: "Frozen Vegetables",
    copy: "Fourteen SKUs from peas to button mushroom",
    image: "/images/cutveg-closeup.jpg",
  },
  {
    title: "Frozen Fruits",
    copy: "Mango, litchi, jamun, strawberry and more",
    image: "/images/prod-mango.jpg",
  },
  {
    title: "Frozen Pastes",
    copy: "Tomato, garlic and ginger in portion blocks",
    image: "/images/prod-tomato.jpg",
  },
  {
    title: "Bulk & Private Label",
    copy: "10 kg bulk packs and your own brand",
    image: "/images/prod-packaging.jpg",
  },
];

export const MARQUEE_IMAGES = [
  "/images/farmer.jpg",
  "/images/process-1-sourcing.jpg",
  "/images/cutveg-closeup.jpg",
  "/images/process-3-washing.jpg",
  "/images/process-5-freezing.jpg",
  "/images/prod-coldstore.jpg",
  "/images/hero-cutveg.jpg",
  "/images/process-6-storage.jpg",
];

export const PACKAGING = [
  {
    title: "Retail Packs",
    size: "500 g · 1 kg",
    copy: "Printed laminate pouches with your artwork, barcode and nutrition panel — shelf-ready for modern trade.",
  },
  {
    title: "Bulk Cartons",
    size: "10 kg",
    copy: "Food-grade liner inside a five-ply carton. The standard format for kitchens and processing lines.",
  },
  {
    title: "Private Label",
    size: "Your brand",
    copy: "We run your specification and your packaging. Minimums, artwork and lead times agreed up front.",
  },
];

export const QUALITY_CHECKS = [
  {
    stage: "At intake",
    copy: "Every consignment is checked for variety, maturity, damage and foreign matter before it is accepted off the vehicle.",
  },
  {
    stage: "After blanching",
    copy: "Blanch time and temperature are logged per batch, with enzyme activity checked so colour and texture hold through storage.",
  },
  {
    stage: "Post-freezing",
    copy: "Core temperature, free-flow behaviour and piece size are verified as product leaves the IQF tunnel.",
  },
  {
    stage: "Before dispatch",
    copy: "Pack weights, seal integrity and cold-store temperature records are reviewed against the order specification.",
  },
];

export const FAQS = [
  {
    q: "What actually makes IQF different from ordinary freezing?",
    a: "Speed. In a slow freeze, water inside the vegetable has time to form large ice crystals that rupture cell walls — which is why badly frozen produce turns limp and weeps on thaw. Our tunnel takes product to core temperature in 10–12 minutes at −30°C to −40°C, so crystals stay microscopic and the cell structure survives intact. It also means every piece freezes separately rather than into a block.",
  },
  {
    q: "How long does the product keep?",
    a: "Vegetables and fruits carry 24 months from date of packing, pastes and chopped herbs 18 months, provided the product is held at −18°C throughout. Shelf life assumes an unbroken cold chain — repeated thaw and refreeze will shorten it regardless of the printed date.",
  },
  {
    q: "What is the minimum order?",
    a: "One tonne for standard SKUs in 10 kg bulk packs. Private label and custom cut sizes carry a higher minimum because they involve a dedicated run; we agree that with you before production is scheduled.",
  },
  {
    q: "Can you cut to our specification?",
    a: "Yes — dice, slice, baton, floret size and blend ratios are all set per order rather than fixed. Send us the spec you already use with your current supplier and we will match it.",
  },
  {
    q: "Do you do private label?",
    a: "We do. You supply artwork and pack format, we run your product and pack it under your brand. Retail laminate pouches and bulk cartons are both available.",
  },
  {
    q: "How is the product shipped?",
    a: "In refrigerated transport at −18°C, domestically and to port. Export loads are packed and documented for container shipment; we will confirm what a given destination needs before dispatch.",
  },
];
