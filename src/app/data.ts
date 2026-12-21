// Ingredient data. Each fact is sourced (backed by an entry in SOURCES),
// curated (my own suggestion), or an assumption (pantry staples on hand).
// Fields without a source stay null. See docs/data-model.md.

export type Provenance = "sourced" | "curated" | "assumption";

export const PROVENANCE_LABELS: Record<Provenance, string> = {
  sourced: "Sourced fact",
  curated: "Curated recommendation",
  assumption: "Assumption",
};

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;
export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;
export const MONTH_INITIALS = MONTHS.map((month) => month[0]);

export type SourceKind = "nutrition" | "availability" | "culinary" | "handling";

export interface Source {
  id: string;
  title: string;
  publisher: string;
  url: string;
  kind: SourceKind;
  /** What this source is used to support, in plain language. */
  supports: string;
  accessed: string;
}

const ACCESSED = "2026-11-14";
const UPDATED = "2026-12-21";

export const SOURCES = {
  "usda-fdc": {
    id: "usda-fdc",
    title: "FoodData Central (SR Legacy records)",
    publisher: "U.S. Department of Agriculture, Agricultural Research Service",
    url: "https://fdc.nal.usda.gov/",
    kind: "nutrition",
    supports:
      "Energy, protein, fiber and vitamin C per 100 g, for the specific food record linked on each ingredient.",
    accessed: ACCESSED,
  },
  "ode-availability": {
    id: "ode-availability",
    title:
      "Oregon Fruit & Vegetable Availability Chart (Oregon Harvest for Schools, updated March 2017)",
    publisher:
      "Oregon Department of Education; chart adapted from the Agri-business Council of Oregon",
    url: "https://www.oregon.gov/ode/students-and-family/childnutrition/F2S/Documents/ohfs_instructions.pdf",
    kind: "availability",
    supports:
      "Months in which Oregon-grown product is marked as available. The chart does not distinguish fresh harvest from storage.",
    accessed: ACCESSED,
  },
  "wsda-seasonality": {
    id: "wsda-seasonality",
    title:
      "Washington Grown Produce Seasonality Charts (vegetables and legumes; fruits and herbs)",
    publisher:
      "Washington State Department of Agriculture, hosted by the Office of Superintendent of Public Instruction",
    url: "https://ospi.k12.wa.us/policy-funding/child-nutrition/farm-child-nutrition-programs/harvest-season",
    kind: "availability",
    supports:
      "Months in which Washington-grown produce is marked as available. Months were read from the shaded cells of the two charts, so a bar can be off by a month at either end.",
    accessed: UPDATED,
  },
  "uw-seasonal": {
    id: "uw-seasonal",
    title: "Washington Seasonal Produce",
    publisher: "University of Washington, The Whole U",
    url: "https://thewholeu.uw.edu/wp-content/uploads/WashingtonSeasonalProduce.pdf",
    kind: "availability",
    supports: "Washington months for thyme.",
    accessed: UPDATED,
  },
  "osu-winter-veg": {
    id: "osu-winter-veg",
    title: "Winter vegetable harvest periods (PNW 548 supplement)",
    publisher: "Oregon State University Extension Service",
    url: "https://extension.oregonstate.edu/sites/default/files/documents/pnw548-supplement.pdf",
    kind: "availability",
    supports:
      "Oregon harvest months for leeks, kale and parsley, which the Oregon chart does not list. The table covers winter production west of the Cascades.",
    accessed: UPDATED,
  },
  "fox13-cranberries": {
    id: "fox13-cranberries",
    title: "State's cranberry harvest in full swing",
    publisher: "FOX 13 Seattle",
    url: "https://www.fox13seattle.com/news/states-cranberry-harvest-in-full-swing",
    kind: "availability",
    supports:
      "October and November as the harvest months for Washington cranberries.",
    accessed: UPDATED,
  },
  "ospi-nettle": {
    id: "ospi-nettle",
    title: "Nettle (Harvest of the Season plant guide)",
    publisher: "Washington Office of Superintendent of Public Instruction",
    url: "https://ospi.k12.wa.us/sites/default/files/2023-10/nettle.pdf",
    kind: "availability",
    supports:
      "February to April as the season for eating stinging nettle in the Pacific Northwest, while the plants are young.",
    accessed: UPDATED,
  },
  "foraged-found": {
    id: "foraged-found",
    title: "Spring wild foods list",
    publisher: "Foraged and Found Edibles, Seattle",
    url: "https://foragedandfoundedibles.squarespace.com/spring",
    kind: "availability",
    supports:
      "Early March to mid June as the picking window for lady fern fiddleheads.",
    accessed: UPDATED,
  },
  "nnrg-forages": {
    id: "nnrg-forages",
    title: "Kirk's Favorite Forages",
    publisher: "Northwest Natural Resource Group",
    url: "https://nnrg.org/kirks-favorite-forages",
    kind: "availability",
    supports: "Mid to late May for new Douglas-fir tips.",
    accessed: UPDATED,
  },
  "nwpb-morels": {
    id: "nwpb-morels",
    title: "A Pacific Northwesterner's Guide to Mushroom Gathering",
    publisher: "Northwest Public Broadcasting",
    url: "https://nwpb.org/?p=124305",
    kind: "availability",
    supports:
      "April and May as the main morel months. Field Kitchen extends the bar into June for higher elevations.",
    accessed: UPDATED,
  },
  "wta-chanterelles": {
    id: "wta-chanterelles",
    title: "Finding Feasts",
    publisher: "Washington Trails Association",
    url: "https://www.wta.org/magazine/finding-feasts",
    kind: "availability",
    supports:
      "Chanterelles peak in mid-October and last until the first hard freeze. Field Kitchen shows August to November.",
    accessed: UPDATED,
  },
  "gpnf-huckleberries": {
    id: "gpnf-huckleberries",
    title: "Huckleberries on the Gifford Pinchot National Forest",
    publisher: "USDA Forest Service (archived page)",
    url: "https://webarchive.library.unt.edu/eot2008/20081102002358/http://www.fs.fed.us/gpnf/recreation/huckleberries",
    kind: "availability",
    supports:
      "Mid to late August as the best picking time for huckleberries. Field Kitchen shows August and September.",
    accessed: UPDATED,
  },
  "wiki-colcannon": {
    id: "wiki-colcannon",
    title: "Colcannon",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Colcannon",
    kind: "culinary",
    supports:
      "Colcannon is a traditional Irish dish of mashed potatoes with cabbage, butter and milk; leeks or onions are recognised additions.",
    accessed: ACCESSED,
  },
  "wiki-leek-soup": {
    id: "wiki-leek-soup",
    title: "Leek soup",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Leek_soup",
    kind: "culinary",
    supports:
      "Leek soup is leeks simmered in water or stock, often with potatoes, and may be enriched with cream or butter.",
    accessed: ACCESSED,
  },
  "wiki-vichyssoise": {
    id: "wiki-vichyssoise",
    title: "Vichyssoise",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Vichyssoise",
    kind: "culinary",
    supports:
      "Vichyssoise is a chilled purée of leeks, potatoes, onions and cream.",
    accessed: ACCESSED,
  },
  "wiki-duxelles": {
    id: "wiki-duxelles",
    title: "Duxelles",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Duxelles",
    kind: "culinary",
    supports:
      "Duxelles is minced mushrooms, onions and herbs such as thyme or parsley, sautéed in butter and reduced to a paste.",
    accessed: ACCESSED,
  },
  "wiki-red-cabbage": {
    id: "wiki-red-cabbage",
    title: "Red cabbage",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Red_cabbage",
    kind: "culinary",
    supports:
      "Apples and a little vinegar are often added to cooked red cabbage for a sweet-and-sour taste; acid helps it keep its red color.",
    accessed: ACCESSED,
  },
  "wiki-crumble": {
    id: "wiki-crumble",
    title: "Crumble",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Crumble",
    kind: "culinary",
    supports:
      "A crumble or crisp is baked fruit under a flour, sugar and fat topping; apple and rhubarb are popular fillings, and oats or nuts are common additions.",
    accessed: ACCESSED,
  },
  "wiki-shrub": {
    id: "wiki-shrub",
    title: "Shrub (drink)",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Shrub_(drink)",
    kind: "culinary",
    supports:
      "A shrub is a vinegared fruit syrup (drinking vinegar) mixed with water, carbonated water or spirits, and may be infused with herbs.",
    accessed: ACCESSED,
  },
  "wiki-gremolata": {
    id: "wiki-gremolata",
    title: "Gremolata",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Gremolata",
    kind: "culinary",
    supports:
      "Gremolata is chopped parsley, lemon zest and garlic, the standard accompaniment to ossobuco.",
    accessed: ACCESSED,
  },
  "wiki-nettle-soup": {
    id: "wiki-nettle-soup",
    title: "Nettle soup",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Nettle_soup",
    kind: "culinary",
    supports:
      "Nettle soup is made from young stinging nettles and is eaten mainly in spring and early summer.",
    accessed: ACCESSED,
  },
  "wiki-urtica": {
    id: "wiki-urtica",
    title: "Urtica dioica (stinging nettle)",
    publisher: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Urtica_dioica",
    kind: "handling",
    supports:
      "Soaking stinging nettles in water or cooking them removes the stinging chemicals.",
    accessed: ACCESSED,
  },
  "splendid-fir-syrup": {
    id: "splendid-fir-syrup",
    title:
      "Spruce or Fir Tip Syrup (from Hunter, Angler, Gardener, Cook by Hank Shaw)",
    publisher: "The Splendid Table",
    url: "https://www.splendidtable.org/recipes/spruce-or-fir-tip-syrup",
    kind: "culinary",
    supports:
      "Equal volumes of water, sugar and fir or spruce tips; boil sugar and water, steep the tips off the heat, strain and bottle.",
    accessed: ACCESSED,
  },
  "umn-pickling": {
    id: "umn-pickling",
    title: "Pickling basics",
    publisher: "University of Minnesota Extension",
    url: "https://extension.umn.edu/preserve-your-own-food/pickling-basics",
    kind: "handling",
    supports:
      "Refrigerator pickles are not processed (canned) and are not shelf-stable.",
    accessed: ACCESSED,
  },
} as const satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;

export function getSource(id: SourceId): Source {
  return SOURCES[id];
}

export const INGREDIENT_CATEGORIES = [
  "Grown",
  "Foraged",
  "Raised & caught",
  "Pantry",
] as const;
export type IngredientCategory = (typeof INGREDIENT_CATEGORIES)[number];

export const CATEGORY_NOTES: Record<IngredientCategory, string> = {
  Grown: "Fruit, vegetables, herbs and nuts from Northwest farms.",
  Foraged:
    "Buy these from a reputable seller unless you know how to identify them. Field Kitchen can’t identify wild plants or mushrooms.",
  "Raised & caught": "Meat, fish, shellfish, eggs and dairy.",
  Pantry:
    "Dry goods and spices. Salt, pepper, oil, butter, milk, flour, sugar and vinegar are assumed.",
};

/** Shown in place of a month bar when an ingredient has no season data. */
export const NO_SEASON_LABEL: Record<IngredientCategory, string | null> = {
  Grown: null,
  Foraged: null,
  "Raised & caught": "Year-round",
  Pantry: "Keeps in the cupboard",
};

export const REGIONS = { oregon: "Oregon", washington: "Washington" } as const;
export type Region = keyof typeof REGIONS;
export const REGION_IDS = Object.keys(REGIONS) as Region[];

export interface NutritionRecord {
  fdcId: number;
  /** The exact USDA record description, so the food state is visible. */
  description: string;
  energyKcal: number;
  proteinG: number;
  /** null when the USDA record does not report fiber. */
  fiberG: number | null;
  /** null when the USDA record does not report vitamin C. */
  vitaminCMg: number | null;
}

export interface Availability {
  /** Zero-based months (0 = January). */
  months: readonly number[];
  sourceId: SourceId;
}

export interface Ingredient {
  id: string;
  name: string;
  /** Where the food comes from. Sets the tile color and the grouping. */
  category: IngredientCategory;
  color: string;
  image: string;
  /** Months by region, or null where no source lists the ingredient. */
  availability: Record<Region, Availability | null>;
  /** USDA nutrition record, or null if there isn't one. */
  nutrition: NutritionRecord | null;
  /** Optional handling or sourcing note shown with the ingredient. */
  note?: string;
}

export const INGREDIENTS: Ingredient[] = [
  {
    id: "potato",
    name: "Potatoes",
    category: "Grown",
    color: "#c8a165",
    image: "/ingredients/potato.jpg",
    availability: {
      oregon: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: {
        months: [0, 1, 2, 3, 4, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 170026,
      description: "Potatoes, flesh and skin, raw",
      energyKcal: 77,
      proteinG: 2.05,
      fiberG: 2.1,
      vitaminCMg: 19.7,
    },
  },
  {
    id: "onion",
    name: "Onions",
    category: "Grown",
    color: "#e0c27a",
    image: "/ingredients/onion.jpg",
    availability: {
      oregon: {
        months: [0, 1, 2, 3, 7, 8, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: {
        months: [0, 1, 2, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 170000,
      description: "Onions, raw",
      energyKcal: 40,
      proteinG: 1.1,
      fiberG: 1.7,
      vitaminCMg: 7.4,
    },
  },
  {
    id: "leek",
    name: "Leeks",
    category: "Grown",
    color: "#8fae6b",
    image: "/ingredients/leek.jpg",
    availability: {
      oregon: {
        months: [0, 1, 2, 3, 10, 11],
        sourceId: "osu-winter-veg",
      },
      washington: {
        months: [0, 1, 2, 3, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169246,
      description: "Leeks, (bulb and lower leaf-portion), raw",
      energyKcal: 61,
      proteinG: 1.5,
      fiberG: 1.8,
      vitaminCMg: 12,
    },
  },
  {
    id: "garlic",
    name: "Garlic",
    category: "Grown",
    color: "#d9cbb3",
    image: "/ingredients/garlic.jpg",
    availability: {
      oregon: {
        months: [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169230,
      description: "Garlic, raw",
      energyKcal: 149,
      proteinG: 6.36,
      fiberG: 2.1,
      vitaminCMg: 31.2,
    },
  },
  {
    id: "carrot",
    name: "Carrots",
    category: "Grown",
    color: "#e76f51",
    image: "/ingredients/carrot.jpg",
    availability: {
      oregon: {
        months: [6, 7, 8, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 170393,
      description: "Carrots, raw",
      energyKcal: 41,
      proteinG: 0.93,
      fiberG: 2.8,
      vitaminCMg: 5.9,
    },
  },
  {
    id: "beet",
    name: "Beets",
    category: "Grown",
    color: "#8e2c48",
    image: "/ingredients/beet.jpg",
    availability: {
      oregon: {
        months: [6, 7],
        sourceId: "ode-availability",
      },
      washington: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169145,
      description: "Beets, raw",
      energyKcal: 43,
      proteinG: 1.61,
      fiberG: 2.8,
      vitaminCMg: 4.9,
    },
  },
  {
    id: "cabbage",
    name: "Cabbage",
    category: "Grown",
    color: "#9cbf7f",
    image: "/ingredients/cabbage.jpg",
    availability: {
      oregon: {
        months: [6, 7, 8, 9],
        sourceId: "ode-availability",
      },
      washington: {
        months: [6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169975,
      description: "Cabbage, raw",
      energyKcal: 25,
      proteinG: 1.28,
      fiberG: 2.5,
      vitaminCMg: 36.6,
    },
    note: "Green or red. Braised cabbage with apple calls for red cabbage.",
  },
  {
    id: "kale",
    name: "Kale",
    category: "Grown",
    color: "#4f7f52",
    image: "/ingredients/kale.jpg",
    availability: {
      oregon: {
        months: [0, 1, 2, 3, 8, 9, 10, 11],
        sourceId: "osu-winter-veg",
      },
      washington: {
        months: [0, 1, 2, 3, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 168421,
      description: "Kale, raw",
      energyKcal: 35,
      proteinG: 2.92,
      fiberG: 4.1,
      vitaminCMg: 93.4,
    },
  },
  {
    id: "mushroom",
    name: "Mushrooms",
    category: "Grown",
    color: "#a4836a",
    image: "/ingredients/mushroom.jpg",
    availability: {
      oregon: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169251,
      description: "Mushrooms, white, raw",
      energyKcal: 22,
      proteinG: 3.09,
      fiberG: 1,
      vitaminCMg: 2.1,
    },
    note: "Cultivated button or cremini mushrooms.",
  },
  {
    id: "tomato",
    name: "Tomatoes",
    category: "Grown",
    color: "#951b0d",
    image: "/ingredients/tomato.jpg",
    availability: {
      oregon: {
        months: [6, 7, 8, 9],
        sourceId: "ode-availability",
      },
      washington: {
        months: [6, 7, 8, 9, 10],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 170457,
      description: "Tomatoes, red, ripe, raw, year round average",
      energyKcal: 18,
      proteinG: 0.88,
      fiberG: 1.2,
      vitaminCMg: 13.7,
    },
  },
  {
    id: "corn",
    name: "Sweet corn",
    category: "Grown",
    color: "#aa843b",
    image: "/ingredients/corn.jpg",
    availability: {
      oregon: {
        months: [7, 8, 9],
        sourceId: "ode-availability",
      },
      washington: {
        months: [6, 7, 8, 9],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169998,
      description: "Corn, sweet, yellow, raw",
      energyKcal: 86,
      proteinG: 3.27,
      fiberG: 2,
      vitaminCMg: 6.8,
    },
  },
  {
    id: "squash",
    name: "Winter squash",
    category: "Grown",
    color: "#977346",
    image: "/ingredients/squash.jpg",
    availability: {
      oregon: {
        months: [5, 6, 7, 8, 9, 10],
        sourceId: "ode-availability",
      },
      washington: {
        months: [0, 1, 2, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169295,
      description: "Squash, winter, butternut, raw",
      energyKcal: 45,
      proteinG: 1,
      fiberG: 2,
      vitaminCMg: 21,
    },
    note: "Butternut, acorn, kabocha or delicata. The Oregon chart has one row for all squash.",
  },
  {
    id: "pepper",
    name: "Peppers",
    category: "Grown",
    color: "#c1420a",
    image: "/ingredients/pepper.jpg",
    availability: {
      oregon: {
        months: [7, 8, 9],
        sourceId: "ode-availability",
      },
      washington: {
        months: [6, 7, 8, 9],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 170108,
      description: "Peppers, sweet, red, raw",
      energyKcal: 26,
      proteinG: 0.99,
      fiberG: 2.1,
      vitaminCMg: 127.7,
    },
  },
  {
    id: "zucchini",
    name: "Zucchini",
    category: "Grown",
    color: "#61763a",
    image: "/ingredients/zucchini.jpg",
    availability: {
      oregon: {
        months: [5, 6, 7, 8, 9, 10],
        sourceId: "ode-availability",
      },
      washington: {
        months: [5, 6, 7, 8, 9],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169291,
      description: "Squash, summer, zucchini, includes skin, raw",
      energyKcal: 17,
      proteinG: 1.21,
      fiberG: 1,
      vitaminCMg: 17.9,
    },
    note: "The Oregon chart has one row for all squash.",
  },
  {
    id: "cucumber",
    name: "Cucumbers",
    category: "Grown",
    color: "#5b9143",
    image: "/ingredients/cucumber.jpg",
    availability: {
      oregon: {
        months: [6, 7, 8, 9],
        sourceId: "ode-availability",
      },
      washington: {
        months: [5, 6, 7, 8, 9],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 168409,
      description: "Cucumber, with peel, raw",
      energyKcal: 15,
      proteinG: 0.65,
      fiberG: 0.5,
      vitaminCMg: 2.8,
    },
  },
  {
    id: "greenbean",
    name: "Green beans",
    category: "Grown",
    color: "#6f934c",
    image: "/ingredients/greenbean.jpg",
    availability: {
      oregon: {
        months: [6, 7, 8],
        sourceId: "ode-availability",
      },
      washington: {
        months: [6, 7, 8, 9],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169961,
      description: "Beans, snap, green, raw",
      energyKcal: 31,
      proteinG: 1.83,
      fiberG: 2.7,
      vitaminCMg: 12.2,
    },
  },
  {
    id: "pea",
    name: "Peas",
    category: "Grown",
    color: "#9f9a50",
    image: "/ingredients/pea.jpg",
    availability: {
      oregon: {
        months: [7, 8],
        sourceId: "ode-availability",
      },
      washington: {
        months: [6, 7, 8, 9],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 170419,
      description: "Peas, green, raw",
      energyKcal: 81,
      proteinG: 5.42,
      fiberG: 5.7,
      vitaminCMg: 40,
    },
  },
  {
    id: "spinach",
    name: "Spinach",
    category: "Grown",
    color: "#4abd28",
    image: "/ingredients/spinach.jpg",
    availability: {
      oregon: {
        months: [5, 6, 7, 8, 9],
        sourceId: "ode-availability",
      },
      washington: {
        months: [3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 168462,
      description: "Spinach, raw",
      energyKcal: 23,
      proteinG: 2.86,
      fiberG: 2.2,
      vitaminCMg: 28.1,
    },
  },
  {
    id: "broccoli",
    name: "Broccoli",
    category: "Grown",
    color: "#8ea873",
    image: "/ingredients/broccoli.jpg",
    availability: {
      oregon: {
        months: [5, 6, 7, 8, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: {
        months: [5, 6, 7, 8, 9, 10],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 170379,
      description: "Broccoli, raw",
      energyKcal: 34,
      proteinG: 2.82,
      fiberG: 2.6,
      vitaminCMg: 89.2,
    },
  },
  {
    id: "cauliflower",
    name: "Cauliflower",
    category: "Grown",
    color: "#7a7861",
    image: "/ingredients/cauliflower.jpg",
    availability: {
      oregon: {
        months: [4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: {
        months: [5, 6, 7, 8, 9, 10],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169986,
      description: "Cauliflower, raw",
      energyKcal: 25,
      proteinG: 1.92,
      fiberG: 2,
      vitaminCMg: 48.2,
    },
  },
  {
    id: "asparagus",
    name: "Asparagus",
    category: "Grown",
    color: "#61732d",
    image: "/ingredients/asparagus.jpg",
    availability: {
      oregon: {
        months: [3, 4, 5],
        sourceId: "ode-availability",
      },
      washington: {
        months: [3, 4, 5],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 168389,
      description: "Asparagus, raw",
      energyKcal: 20,
      proteinG: 2.2,
      fiberG: 2.1,
      vitaminCMg: 5.6,
    },
  },
  {
    id: "apple",
    name: "Apples",
    category: "Grown",
    color: "#c0392b",
    image: "/ingredients/apple.jpg",
    availability: {
      oregon: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 171688,
      description: "Apples, raw, with skin",
      energyKcal: 52,
      proteinG: 0.26,
      fiberG: 2.4,
      vitaminCMg: 4.6,
    },
  },
  {
    id: "pear",
    name: "Pears",
    category: "Grown",
    color: "#b5a642",
    image: "/ingredients/pear.jpg",
    availability: {
      oregon: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169118,
      description: "Pears, raw",
      energyKcal: 57,
      proteinG: 0.36,
      fiberG: 3.1,
      vitaminCMg: 4.3,
    },
  },
  {
    id: "blueberry",
    name: "Blueberries",
    category: "Grown",
    color: "#3d4f8f",
    image: "/ingredients/blueberry.jpg",
    availability: {
      oregon: {
        months: [6, 7, 8],
        sourceId: "ode-availability",
      },
      washington: {
        months: [6, 7, 8],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 171711,
      description: "Blueberries, raw",
      energyKcal: 57,
      proteinG: 0.74,
      fiberG: 2.4,
      vitaminCMg: 9.7,
    },
  },
  {
    id: "strawberry",
    name: "Strawberries",
    category: "Grown",
    color: "#d62839",
    image: "/ingredients/strawberry.jpg",
    availability: {
      oregon: {
        months: [4, 5, 6, 7],
        sourceId: "ode-availability",
      },
      washington: {
        months: [4, 5, 6, 7, 8],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 167762,
      description: "Strawberries, raw",
      energyKcal: 32,
      proteinG: 0.67,
      fiberG: 2,
      vitaminCMg: 58.8,
    },
  },
  {
    id: "raspberry",
    name: "Raspberries",
    category: "Grown",
    color: "#97121a",
    image: "/ingredients/raspberry.jpg",
    availability: {
      oregon: {
        months: [5, 6, 7, 8],
        sourceId: "ode-availability",
      },
      washington: {
        months: [5, 6, 7],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 167755,
      description: "Raspberries, raw",
      energyKcal: 52,
      proteinG: 1.2,
      fiberG: 6.5,
      vitaminCMg: 26.2,
    },
  },
  {
    id: "blackberry",
    name: "Blackberries",
    category: "Grown",
    color: "#0f0d0c",
    image: "/ingredients/blackberry.jpg",
    availability: {
      oregon: {
        months: [5, 6, 7],
        sourceId: "ode-availability",
      },
      washington: {
        months: [5, 6, 7],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 173946,
      description: "Blackberries, raw",
      energyKcal: 43,
      proteinG: 1.39,
      fiberG: 5.3,
      vitaminCMg: 21,
    },
  },
  {
    id: "cherry",
    name: "Cherries",
    category: "Grown",
    color: "#630604",
    image: "/ingredients/cherry.jpg",
    availability: {
      oregon: {
        months: [5, 6, 7],
        sourceId: "ode-availability",
      },
      washington: {
        months: [5, 6, 7],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 171719,
      description: "Cherries, sweet, raw",
      energyKcal: 63,
      proteinG: 1.06,
      fiberG: 2.1,
      vitaminCMg: 7,
    },
  },
  {
    id: "plum",
    name: "Plums",
    category: "Grown",
    color: "#a42d49",
    image: "/ingredients/plum.jpg",
    availability: {
      oregon: {
        months: [7, 8],
        sourceId: "ode-availability",
      },
      washington: {
        months: [5, 6, 7, 8],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169949,
      description: "Plums, raw",
      energyKcal: 46,
      proteinG: 0.7,
      fiberG: 1.4,
      vitaminCMg: 9.5,
    },
  },
  {
    id: "cranberry",
    name: "Cranberries",
    category: "Grown",
    color: "#b03337",
    image: "/ingredients/cranberry.jpg",
    availability: {
      oregon: {
        months: [0, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: {
        months: [9, 10],
        sourceId: "fox13-cranberries",
      },
    },
    nutrition: {
      fdcId: 171722,
      description: "Cranberries, raw",
      energyKcal: 46,
      proteinG: 0.46,
      fiberG: 3.6,
      vitaminCMg: 14,
    },
  },
  {
    id: "rhubarb",
    name: "Rhubarb",
    category: "Grown",
    color: "#c44569",
    image: "/ingredients/rhubarb.jpg",
    availability: {
      oregon: {
        months: [2, 3, 4, 5, 6, 7],
        sourceId: "ode-availability",
      },
      washington: {
        months: [3, 4, 5, 6, 7],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 167758,
      description: "Rhubarb, raw",
      energyKcal: 21,
      proteinG: 0.9,
      fiberG: 1.8,
      vitaminCMg: 8,
    },
    note: "Use the stalks only.",
  },
  {
    id: "hazelnut",
    name: "Hazelnuts",
    category: "Grown",
    color: "#bc6c25",
    image: "/ingredients/hazelnut.jpg",
    availability: {
      oregon: {
        months: [0, 1, 2, 3, 4, 5, 6, 9, 10, 11],
        sourceId: "ode-availability",
      },
      washington: null,
    },
    nutrition: {
      fdcId: 170581,
      description: "Nuts, hazelnuts or filberts",
      energyKcal: 628,
      proteinG: 15,
      fiberG: 9.7,
      vitaminCMg: 6.3,
    },
    note: "Tree nut.",
  },
  {
    id: "parsley",
    name: "Parsley",
    category: "Grown",
    color: "#5a8f3e",
    image: "/ingredients/parsley.jpg",
    availability: {
      oregon: {
        months: [0, 1, 2, 3, 8, 9, 10, 11],
        sourceId: "osu-winter-veg",
      },
      washington: {
        months: [0, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 170416,
      description: "Parsley, fresh",
      energyKcal: 36,
      proteinG: 2.97,
      fiberG: 3.3,
      vitaminCMg: 133,
    },
  },
  {
    id: "thyme",
    name: "Thyme",
    category: "Grown",
    color: "#7d8f69",
    image: "/ingredients/thyme.jpg",
    availability: {
      oregon: null,
      washington: {
        months: [4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "uw-seasonal",
      },
    },
    nutrition: {
      fdcId: 173470,
      description: "Thyme, fresh",
      energyKcal: 101,
      proteinG: 5.56,
      fiberG: 14,
      vitaminCMg: 160,
    },
  },
  {
    id: "dill",
    name: "Dill",
    category: "Grown",
    color: "#9aae5b",
    image: "/ingredients/dill.jpg",
    availability: {
      oregon: null,
      washington: {
        months: [6, 7, 8, 9],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 172233,
      description: "Dill weed, fresh",
      energyKcal: 43,
      proteinG: 3.46,
      fiberG: 2.1,
      vitaminCMg: 85,
    },
  },
  {
    id: "mint",
    name: "Mint",
    category: "Grown",
    color: "#2b4b21",
    image: "/ingredients/mint.jpg",
    availability: {
      oregon: null,
      washington: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 173475,
      description: "Spearmint, fresh",
      energyKcal: 44,
      proteinG: 3.29,
      fiberG: 6.8,
      vitaminCMg: 13.3,
    },
  },
  {
    id: "rosemary",
    name: "Rosemary",
    category: "Grown",
    color: "#737e59",
    image: "/ingredients/rosemary.jpg",
    availability: {
      oregon: null,
      washington: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 173473,
      description: "Rosemary, fresh",
      energyKcal: 131,
      proteinG: 3.31,
      fiberG: 14.1,
      vitaminCMg: 21.8,
    },
  },
  {
    id: "sage",
    name: "Sage",
    category: "Grown",
    color: "#86a77d",
    image: "/ingredients/sage.jpg",
    availability: {
      oregon: null,
      washington: {
        months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: null,
    note: "There is no USDA record for fresh sage, so no nutrition is shown.",
  },
  {
    id: "chives",
    name: "Chives",
    category: "Grown",
    color: "#628e3c",
    image: "/ingredients/chives.jpg",
    availability: {
      oregon: null,
      washington: {
        months: [3, 4, 5, 6, 7, 8],
        sourceId: "wsda-seasonality",
      },
    },
    nutrition: {
      fdcId: 169994,
      description: "Chives, raw",
      energyKcal: 30,
      proteinG: 3.27,
      fiberG: 2.5,
      vitaminCMg: 58.1,
    },
  },
  {
    id: "nettle",
    name: "Stinging Nettle",
    category: "Foraged",
    color: "#3f6b3a",
    image: "/ingredients/nettle.jpg",
    availability: {
      oregon: {
        months: [1, 2, 3],
        sourceId: "ospi-nettle",
      },
      washington: {
        months: [1, 2, 3],
        sourceId: "ospi-nettle",
      },
    },
    nutrition: {
      fdcId: 169819,
      description: "Stinging Nettles, blanched (Northern Plains Indians)",
      energyKcal: 42,
      proteinG: 2.71,
      fiberG: 6.9,
      vitaminCMg: null,
    },
    note: "Handle raw nettles with gloves and cook before eating. Buy from a reputable supplier; Field Kitchen does not identify wild plants.",
  },
  {
    id: "douglas-fir",
    name: "Douglas Fir Tips",
    category: "Foraged",
    color: "#606c38",
    image: "/ingredients/douglas-fir.jpg",
    availability: {
      oregon: {
        months: [4],
        sourceId: "nnrg-forages",
      },
      washington: {
        months: [4],
        sourceId: "nnrg-forages",
      },
    },
    nutrition: null,
    note: "Culinary use here is limited to infusions such as syrup. Only use tips a reputable supplier has identified as Douglas-fir.",
  },
  {
    id: "chanterelle",
    name: "Chanterelles",
    category: "Foraged",
    color: "#e9a23b",
    image: "/ingredients/chanterelle.jpg",
    availability: {
      oregon: {
        months: [7, 8, 9, 10],
        sourceId: "wta-chanterelles",
      },
      washington: {
        months: [7, 8, 9, 10],
        sourceId: "wta-chanterelles",
      },
    },
    nutrition: {
      fdcId: 168422,
      description: "Mushrooms, Chanterelle, raw",
      energyKcal: 32,
      proteinG: 1.49,
      fiberG: 3.8,
      vitaminCMg: null,
    },
    note: "Wild mushroom. Buy from a reputable supplier; Field Kitchen does not identify wild mushrooms.",
  },
  {
    id: "huckleberry",
    name: "Huckleberries",
    category: "Foraged",
    color: "#6a0572",
    image: "/ingredients/huckleberry.jpg",
    availability: {
      oregon: {
        months: [7, 8],
        sourceId: "gpnf-huckleberries",
      },
      washington: {
        months: [7, 8],
        sourceId: "gpnf-huckleberries",
      },
    },
    nutrition: null,
    note: "Wild berry. Buy from a reputable supplier.",
  },
  {
    id: "morel",
    name: "Morels",
    category: "Foraged",
    color: "#657f42",
    image: "/ingredients/morel.jpg",
    availability: {
      oregon: {
        months: [3, 4, 5],
        sourceId: "nwpb-morels",
      },
      washington: {
        months: [3, 4, 5],
        sourceId: "nwpb-morels",
      },
    },
    nutrition: {
      fdcId: 168423,
      description: "Mushrooms, morel, raw",
      energyKcal: 31,
      proteinG: 3.12,
      fiberG: 2.8,
      vitaminCMg: null,
    },
    note: "Wild mushroom. Cook it through and never eat it raw. Buy from a reputable seller unless you can tell it from a false morel.",
  },
  {
    id: "fiddlehead",
    name: "Fiddleheads",
    category: "Foraged",
    color: "#745d39",
    image: "/ingredients/fiddlehead.jpg",
    availability: {
      oregon: {
        months: [2, 3, 4, 5],
        sourceId: "foraged-found",
      },
      washington: {
        months: [2, 3, 4, 5],
        sourceId: "foraged-found",
      },
    },
    nutrition: {
      fdcId: 169405,
      description: "Fiddlehead ferns, raw",
      energyKcal: 34,
      proteinG: 4.55,
      fiberG: null,
      vitaminCMg: 26.6,
    },
    note: "Young lady fern tips. Boil for 10 to 15 minutes before any other cooking. Buy from a reputable seller.",
  },
  {
    id: "egg",
    name: "Eggs",
    category: "Raised & caught",
    color: "#c68f64",
    image: "/ingredients/egg.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 171287,
      description: "Egg, whole, raw, fresh",
      energyKcal: 143,
      proteinG: 12.56,
      fiberG: 0,
      vitaminCMg: 0,
    },
  },
  {
    id: "cream",
    name: "Cream",
    category: "Raised & caught",
    color: "#a7a287",
    image: "/ingredients/cream.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 170859,
      description: "Cream, fluid, heavy whipping",
      energyKcal: 340,
      proteinG: 2.84,
      fiberG: 0,
      vitaminCMg: 0.6,
    },
  },
  {
    id: "cheddar",
    name: "Cheddar",
    category: "Raised & caught",
    color: "#e7bb6f",
    image: "/ingredients/cheddar.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 173414,
      description:
        "Cheese, cheddar (Includes foods for USDA's Food Distribution Program)",
      energyKcal: 403,
      proteinG: 22.87,
      fiberG: 0,
      vitaminCMg: 0,
    },
  },
  {
    id: "yogurt",
    name: "Yogurt",
    category: "Raised & caught",
    color: "#c5c0ae",
    image: "/ingredients/yogurt.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 171284,
      description: "Yogurt, plain, whole milk",
      energyKcal: 61,
      proteinG: 3.47,
      fiberG: 0,
      vitaminCMg: 0.5,
    },
  },
  {
    id: "chicken",
    name: "Chicken",
    category: "Raised & caught",
    color: "#7c5028",
    image: "/ingredients/chicken.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 171447,
      description: "Chicken, broilers or fryers, meat and skin, raw",
      energyKcal: 215,
      proteinG: 18.6,
      fiberG: 0,
      vitaminCMg: 1.6,
    },
  },
  {
    id: "beef",
    name: "Beef",
    category: "Raised & caught",
    color: "#ab6159",
    image: "/ingredients/beef.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 174036,
      description: "Beef, ground, 80% lean meat / 20% fat, raw",
      energyKcal: 254,
      proteinG: 17.17,
      fiberG: 0,
      vitaminCMg: 0,
    },
    note: "Ground beef for chili, or a steak cut for stir-frying. The nutrition record shown is for ground beef.",
  },
  {
    id: "pork",
    name: "Pork shoulder",
    category: "Raised & caught",
    color: "#824040",
    image: "/ingredients/pork.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 167843,
      description: "Pork, fresh, shoulder, whole, separable lean and fat, raw",
      energyKcal: 236,
      proteinG: 17.18,
      fiberG: 0,
      vitaminCMg: 0.7,
    },
  },
  {
    id: "bacon",
    name: "Bacon",
    category: "Raised & caught",
    color: "#733326",
    image: "/ingredients/bacon.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 168277,
      description: "Pork, cured, bacon, unprepared",
      energyKcal: 393,
      proteinG: 13.66,
      fiberG: 0,
      vitaminCMg: 0,
    },
  },
  {
    id: "salmon",
    name: "Salmon",
    category: "Raised & caught",
    color: "#e57618",
    image: "/ingredients/salmon.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 175136,
      description: "Fish, salmon, coho, wild, raw",
      energyKcal: 146,
      proteinG: 21.62,
      fiberG: 0,
      vitaminCMg: 1,
    },
    note: "The nutrition record shown is for wild coho.",
  },
  {
    id: "crab",
    name: "Dungeness crab",
    category: "Raised & caught",
    color: "#978f68",
    image: "/ingredients/crab.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 171968,
      description: "Crustaceans, crab, dungeness, raw",
      energyKcal: 86,
      proteinG: 17.41,
      fiberG: 0,
      vitaminCMg: 3.5,
    },
    note: "Sold live, cooked whole, or as picked meat.",
  },
  {
    id: "oyster",
    name: "Oysters",
    category: "Raised & caught",
    color: "#7a6a51",
    image: "/ingredients/oyster.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 174219,
      description: "Mollusks, oyster, Pacific, raw",
      energyKcal: 81,
      proteinG: 9.45,
      fiberG: 0,
      vitaminCMg: 8,
    },
    note: "Raw shellfish carries a risk of illness. Check state shellfish safety closures before harvesting your own.",
  },
  {
    id: "clam",
    name: "Clams",
    category: "Raised & caught",
    color: "#b2aa9e",
    image: "/ingredients/clam.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 174214,
      description: "Mollusks, clam, mixed species, raw",
      energyKcal: 86,
      proteinG: 14.67,
      fiberG: 0,
      vitaminCMg: 0,
    },
    note: "Check state shellfish safety closures before harvesting your own.",
  },
  {
    id: "rice",
    name: "Rice",
    category: "Pantry",
    color: "#a68f70",
    image: "/ingredients/rice.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 169756,
      description: "Rice, white, long-grain, regular, raw, unenriched",
      energyKcal: 365,
      proteinG: 7.13,
      fiberG: 1.3,
      vitaminCMg: 0,
    },
    note: "The nutrition record shown is for dry white rice.",
  },
  {
    id: "pasta",
    name: "Pasta",
    category: "Pantry",
    color: "#be912e",
    image: "/ingredients/pasta.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 168927,
      description: "Pasta, dry, unenriched",
      energyKcal: 371,
      proteinG: 13.04,
      fiberG: 3.2,
      vitaminCMg: 0,
    },
    note: "Any dried shape.",
  },
  {
    id: "lentil",
    name: "Lentils",
    category: "Pantry",
    color: "#ab6d46",
    image: "/ingredients/lentil.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 172420,
      description: "Lentils, raw",
      energyKcal: 352,
      proteinG: 24.63,
      fiberG: 10.7,
      vitaminCMg: 4.5,
    },
  },
  {
    id: "bean",
    name: "Dried beans",
    category: "Pantry",
    color: "#ab807b",
    image: "/ingredients/bean.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 175199,
      description:
        "Beans, pinto, mature seeds, raw (Includes foods for USDA's Food Distribution Program)",
      energyKcal: 347,
      proteinG: 21.42,
      fiberG: 15.5,
      vitaminCMg: 6.3,
    },
    note: "Any dried bean. Soak overnight before cooking.",
  },
  {
    id: "oat",
    name: "Oats",
    category: "Pantry",
    color: "#9d7d5e",
    image: "/ingredients/oat.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 169705,
      description: "Oats (Includes foods for USDA's Food Distribution Program)",
      energyKcal: 389,
      proteinG: 16.89,
      fiberG: 10.6,
      vitaminCMg: 0,
    },
  },
  {
    id: "bread",
    name: "Bread",
    category: "Pantry",
    color: "#c09679",
    image: "/ingredients/bread.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 172675,
      description: "Bread, french or vienna (includes sourdough)",
      energyKcal: 272,
      proteinG: 10.75,
      fiberG: 2.2,
      vitaminCMg: 0,
    },
  },
  {
    id: "honey",
    name: "Honey",
    category: "Pantry",
    color: "#a06c2f",
    image: "/ingredients/honey.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 169640,
      description: "Honey",
      energyKcal: 304,
      proteinG: 0.3,
      fiberG: 0.2,
      vitaminCMg: 0.5,
    },
  },
  {
    id: "lemon",
    name: "Lemons",
    category: "Pantry",
    color: "#e0ac0e",
    image: "/ingredients/lemon.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 167746,
      description: "Lemons, raw, without peel",
      energyKcal: 29,
      proteinG: 1.1,
      fiberG: 2.8,
      vitaminCMg: 53,
    },
    note: "Not grown in the Northwest.",
  },
  {
    id: "ginger",
    name: "Ginger",
    category: "Pantry",
    color: "#796651",
    image: "/ingredients/ginger.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 169231,
      description: "Ginger root, raw",
      energyKcal: 80,
      proteinG: 1.82,
      fiberG: 2,
      vitaminCMg: 5,
    },
    note: "Not grown commercially in the Northwest.",
  },
  {
    id: "soy",
    name: "Soy sauce",
    category: "Pantry",
    color: "#d8dfe3",
    image: "/ingredients/soy.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 174277,
      description: "Soy sauce made from soy and wheat (shoyu)",
      energyKcal: 53,
      proteinG: 8.14,
      fiberG: 0.8,
      vitaminCMg: 0,
    },
  },
  {
    id: "chili",
    name: "Chili flakes",
    category: "Pantry",
    color: "#36567e",
    image: "/ingredients/chili.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 170932,
      description: "Spices, pepper, red or cayenne",
      energyKcal: 318,
      proteinG: 12.01,
      fiberG: 27.2,
      vitaminCMg: 76.4,
    },
  },
  {
    id: "cumin",
    name: "Cumin",
    category: "Pantry",
    color: "#3d3129",
    image: "/ingredients/cumin.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 170923,
      description: "Spices, cumin seed",
      energyKcal: 375,
      proteinG: 17.81,
      fiberG: 10.5,
      vitaminCMg: 7.7,
    },
  },
  {
    id: "cinnamon",
    name: "Cinnamon",
    category: "Pantry",
    color: "#ce8356",
    image: "/ingredients/cinnamon.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 171320,
      description: "Spices, cinnamon, ground",
      energyKcal: 247,
      proteinG: 3.99,
      fiberG: 53.1,
      vitaminCMg: 3.8,
    },
  },
  {
    id: "paprika",
    name: "Smoked paprika",
    category: "Pantry",
    color: "#c0461d",
    image: "/ingredients/paprika.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 171329,
      description: "Spices, paprika",
      energyKcal: 282,
      proteinG: 14.14,
      fiberG: 34.9,
      vitaminCMg: 0.9,
    },
  },
  {
    id: "mustard",
    name: "Mustard seed",
    category: "Pantry",
    color: "#bb6817",
    image: "/ingredients/mustard.jpg",
    availability: {
      oregon: null,
      washington: null,
    },
    nutrition: {
      fdcId: 170929,
      description: "Spices, mustard seed, ground",
      energyKcal: 508,
      proteinG: 26.08,
      fiberG: 12.2,
      vitaminCMg: 7.1,
    },
  },
];

export type IngredientId = string;

const INGREDIENT_INDEX = new Map(
  INGREDIENTS.map((ingredient) => [ingredient.id, ingredient]),
);

export function getIngredient(id: IngredientId): Ingredient {
  const ingredient = INGREDIENT_INDEX.get(id);
  if (!ingredient) throw new Error(`Unknown ingredient: ${id}`);
  return ingredient;
}

export function isAvailableInMonth(
  ingredient: Ingredient,
  month: number,
  region: Region,
): boolean {
  return Boolean(ingredient.availability[region]?.months.includes(month));
}

export type ForagingTopic = "mushrooms" | "berries" | "plants";

export interface ForagingResource {
  title: string;
  publisher: string;
  url: string;
  region: Region;
  topics: readonly ForagingTopic[];
  detail: string;
}

/** Official pages with harvest maps, limits and permits for public land. */
export const FORAGING_RESOURCES: readonly ForagingResource[] = [
  {
    title: "Mushroom permits and harvest area maps",
    publisher: "Siuslaw National Forest",
    url: "https://www.fs.usda.gov/r06/siuslaw/permits/mushroom-permits",
    region: "oregon",
    topics: ["mushrooms"],
    detail:
      "Printable and georeferenced maps of where picking is allowed, by ranger district.",
  },
  {
    title: "Mushrooms and district mushroom maps",
    publisher: "Mt. Hood National Forest",
    url: "https://www.fs.usda.gov/r06/mthood/forest-products/mushrooms",
    region: "oregon",
    topics: ["mushrooms"],
    detail:
      "Maps of open and closed areas. One gallon a day for personal use without a permit.",
  },
  {
    title: "Special forest products",
    publisher: "Mt. Hood National Forest",
    url: "https://www.fs.usda.gov/r06/mthood/forest-products/special-forest-products",
    region: "oregon",
    topics: ["berries", "plants"],
    detail:
      "What can be gathered for personal use without a permit, and the limits.",
  },
  {
    title: "Mushrooms",
    publisher: "Olympic National Forest",
    url: "https://fs.usda.gov/r06/olympic/forest-products/mushrooms",
    region: "washington",
    topics: ["mushrooms"],
    detail: "Personal-use gathering rules and limits.",
  },
  {
    title: "Berries and free-use berry permits",
    publisher: "Gifford Pinchot National Forest",
    url: "https://www.fs.usda.gov/r06/giffordpinchot/forest-products/nonwood-products/special-forest-products-berries",
    region: "washington",
    topics: ["berries"],
    detail:
      "The free permit needed for huckleberry picking, and where picking is reserved.",
  },
];

export const FORAGING_TOPIC: Record<string, ForagingTopic> = {
  chanterelle: "mushrooms",
  morel: "mushrooms",
  huckleberry: "berries",
  nettle: "plants",
  "douglas-fir": "plants",
  fiddlehead: "plants",
};

export function fdcUrl(fdcId: number): string {
  return `https://fdc.nal.usda.gov/food-details/${fdcId}/nutrients`;
}
