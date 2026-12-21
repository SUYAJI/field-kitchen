import type { IngredientId, SourceId } from "./data";

export const PREPARATION_CATEGORIES = [
  "Dish",
  "Side",
  "Dessert",
  "Drink",
  "Preserve",
  "Component",
] as const;
export type PreparationCategory = (typeof PREPARATION_CATEGORIES)[number];

/**
 * A slot in a preparation. Any one of `options` satisfies it, which is how
 * substitutions (carrots or beets, any berry) are expressed.
 */
export interface PreparationComponent {
  label: string;
  options: readonly IngredientId[];
  optional?: boolean;
}

export interface PreparationBasis {
  /**
   * established: an existing dish or technique described by the cited sources.
   * curated: a combination designed for Field Kitchen; sources, if any, only
   * support specific handling statements.
   */
  kind: "established" | "curated";
  note?: string;
  sourceIds: readonly SourceId[];
}

/** A full recipe on another site, with amounts and timings. */
export interface RecipeLink {
  title: string;
  publisher: string;
  url: string;
  /** Some publishers show recipes to members only. */
  membership?: boolean;
}

export interface Preparation {
  id: string;
  name: string;
  category: PreparationCategory;
  technique: string;
  summary: string;
  components: readonly PreparationComponent[];
  /** Staples assumed to be on hand. Always listed. */
  pantry: readonly string[];
  method: readonly string[];
  why?: string;
  basis: PreparationBasis;
  /** Tested recipes to cook from. The method above is only an outline. */
  recipes?: readonly RecipeLink[];
  safetyNote?: string;
}

// Methods are short outlines without amounts. `recipes` links to tested
// recipes that have them.
export const PREPARATIONS: readonly Preparation[] = [
  {
    id: "colcannon",
    name: "Colcannon",
    category: "Side",
    technique: "Boil & mash",
    summary:
      "Irish mashed potatoes folded with buttered cabbage. A hearty side made from two storage staples.",
    components: [
      {
        label: "Potatoes",
        options: ["potato"],
      },
      {
        label: "Cabbage",
        options: ["cabbage"],
      },
      {
        label: "Leeks or onion",
        options: ["leek", "onion"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Milk", "Salt", "Black pepper"],
    method: [
      "Boil peeled potatoes in salted water until tender, then drain and let them steam dry.",
      "Shred the cabbage and cook it in butter until tender, with sliced leek or onion if using.",
      "Warm milk with butter and mash it into the potatoes.",
      "Fold in the cabbage and season with salt and pepper.",
    ],
    why: "Colcannon is traditionally just potatoes, butter, milk and cabbage, so it suits a kitchen holding storage produce. Leeks or onions are a recognised addition.",
    basis: {
      kind: "established",
      note: "Established Irish dish.",
      sourceIds: ["wiki-colcannon"],
    },
    recipes: [
      {
        title: "Colcannon",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/15955-colcannon",
        membership: true,
      },
      {
        title: "Colcannon",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/colcannon",
      },
    ],
  },
  {
    id: "leek-potato-soup",
    name: "Leek & potato soup",
    category: "Dish",
    technique: "Simmer & purée",
    summary:
      "A smooth, inexpensive soup. Serve it hot, or chilled as a vichyssoise-style special.",
    components: [
      {
        label: "Leeks",
        options: ["leek"],
      },
      {
        label: "Potatoes",
        options: ["potato"],
      },
      {
        label: "Onion",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Thyme",
        options: ["thyme"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Stock or water", "Salt", "Cream (optional)"],
    method: [
      "Clean the leeks thoroughly and slice the white and pale green parts.",
      "Soften the leeks, and onion if using, in butter without browning.",
      "Add diced potatoes, stock or water and thyme; simmer until the potatoes are soft.",
      "Blend smooth or leave chunky, enrich with cream if you like, and season.",
      "For a cold special, chill the purée and finish with cream, as in vichyssoise.",
    ],
    why: "Leeks simmered with potatoes is a long-established soup found in many cuisines. The potatoes give body, so cream is optional.",
    basis: {
      kind: "established",
      note: "Established soup; vichyssoise is its chilled form.",
      sourceIds: ["wiki-leek-soup", "wiki-vichyssoise"],
    },
    recipes: [
      {
        title: "Rustic Potato-Leek Soup",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/5932-rustic-potato-leek-soup",
        membership: true,
      },
      {
        title: "Leek & potato soup (Vichyssoise)",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/leek-potato-soup",
      },
    ],
  },
  {
    id: "duxelles",
    name: "Mushroom duxelles",
    category: "Component",
    technique: "Sauté & reduce",
    summary:
      "Mushrooms, onion and herbs cooked down to a savoury paste for toast, sandwiches, omelettes or pastry.",
    components: [
      {
        label: "Mushrooms",
        options: ["mushroom", "chanterelle"],
      },
      {
        label: "Onion",
        options: ["onion"],
      },
      {
        label: "Thyme or parsley",
        options: ["thyme", "parsley"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Salt", "Black pepper"],
    method: [
      "Finely chop the mushrooms and onion by hand, or pulse them in a food processor.",
      "Cook in butter over medium heat, stirring, until the liquid evaporates and the mixture becomes a paste.",
      "Stir in chopped thyme or parsley and season with salt and pepper.",
      "Cool quickly and refrigerate until needed.",
    ],
    why: "A classic French way to concentrate mushrooms into a paste. One batch can supply several menu items.",
    basis: {
      kind: "established",
      note: "Established French preparation.",
      sourceIds: ["wiki-duxelles"],
    },
  },
  {
    id: "braised-red-cabbage",
    name: "Braised red cabbage with apple",
    category: "Side",
    technique: "Braise",
    summary:
      "Sweet-and-sour red cabbage, slowly braised with apples and a splash of vinegar.",
    components: [
      {
        label: "Red cabbage",
        options: ["cabbage"],
      },
      {
        label: "Apples",
        options: ["apple"],
      },
      {
        label: "Onion",
        options: ["onion"],
        optional: true,
      },
    ],
    pantry: ["Vinegar", "Sugar", "Butter", "Salt"],
    method: [
      "Shred red cabbage, slice the onion, and peel and slice the apples.",
      "Soften the onion in butter, then add the cabbage, apples, a splash of vinegar and a little sugar.",
      "Cover and braise gently, stirring occasionally, until very tender.",
      "Adjust the sweet–sour balance with vinegar and sugar, and season.",
    ],
    why: "Apples and a little vinegar are a traditional addition that gives red cabbage a sweet-and-sour taste. The acid also helps the cabbage keep its red color.",
    basis: {
      kind: "established",
      note: "Established preparation of red cabbage.",
      sourceIds: ["wiki-red-cabbage"],
    },
    recipes: [
      {
        title: "Braised Red Cabbage with Apple, Bacon, and Shallots",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/13325-braised-red-cabbage-with-apple-bacon-and-shallots",
        membership: true,
      },
      {
        title: "Braised red cabbage with hard cider & apples",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/braised-red-cabbage-cider-apples",
      },
    ],
  },
  {
    id: "fruit-crisp",
    name: "Fruit crisp with hazelnut topping",
    category: "Dessert",
    technique: "Bake",
    summary:
      "Whatever fruit is on hand, baked under a crumbly oat topping with chopped hazelnuts.",
    components: [
      {
        label: "Fruit",
        options: [
          "apple",
          "pear",
          "rhubarb",
          "blueberry",
          "strawberry",
          "huckleberry",
        ],
      },
      {
        label: "Hazelnuts for the topping",
        options: ["hazelnut"],
        optional: true,
      },
    ],
    pantry: ["Flour", "Rolled oats", "Butter", "Sugar"],
    method: [
      "Cut the fruit into even pieces (leave berries whole), toss with a little sugar and spread in a baking dish.",
      "Rub flour, oats, sugar and cold butter together into a crumbly topping; stir in chopped hazelnuts if using.",
      "Scatter the topping over the fruit and bake until golden on top and bubbling underneath.",
    ],
    why: "A crisp turns whatever fruit is on hand into a dessert. Apple and rhubarb are popular fillings, and oats or nuts are common additions to the topping.",
    basis: {
      kind: "established",
      note: "Established dessert. Hazelnuts are this edition’s choice of nut.",
      sourceIds: ["wiki-crumble"],
    },
    recipes: [
      {
        title: "Fruit Crisp",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/905-fruit-crisp",
        membership: true,
      },
      {
        title: "Apple crisp",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/apple-crisp",
      },
    ],
  },
  {
    id: "berry-shrub",
    name: "Berry shrub",
    category: "Drink",
    technique: "Macerate",
    summary:
      "A vinegared berry syrup. Top it with sparkling water for a house soda, or use it in cocktails.",
    components: [
      {
        label: "Berries",
        options: ["blueberry", "strawberry", "huckleberry"],
      },
      {
        label: "Thyme",
        options: ["thyme"],
        optional: true,
      },
    ],
    pantry: ["Vinegar", "Sugar", "Sparkling water"],
    method: [
      "Crush the berries with sugar, add thyme if using, and leave until juicy.",
      "Stir in vinegar until the sugar dissolves, then strain.",
      "Refrigerate the syrup. Mix with sparkling water or spirits to serve.",
    ],
    why: "A shrub is a vinegared fruit syrup used for soft drinks and cocktails, and is often infused with herbs. It is a good use for very ripe berries.",
    basis: {
      kind: "established",
      note: "Established drink base (drinking vinegar).",
      sourceIds: ["wiki-shrub"],
    },
    recipes: [
      {
        title: "Mixed Berry Shrub Syrup",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/13455-mixed-berry-shrub-syrup",
        membership: true,
      },
      {
        title: "Any-Berry Shrub",
        publisher: "Bon Appétit",
        url: "https://www.bonappetit.com/recipe/any-berry-shrub",
      },
    ],
  },
  {
    id: "pickled-roots",
    name: "Refrigerator pickled carrots or beets with dill",
    category: "Preserve",
    technique: "Quick pickle",
    summary:
      "Crisp, tangy carrot or beet pickles for plates, boards and sandwiches.",
    components: [
      {
        label: "Carrots or beets",
        options: ["carrot", "beet"],
      },
      {
        label: "Dill",
        options: ["dill"],
        optional: true,
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
    ],
    pantry: ["Vinegar", "Water", "Salt", "Sugar"],
    method: [
      "Cut carrots or beets into sticks or coins and pack into clean jars with dill and garlic.",
      "Bring vinegar, water, salt and sugar to a boil and pour over the vegetables.",
      "Cool, cover and refrigerate before serving.",
    ],
    why: "Quick pickles add acidity and crunch to a plate and use up surplus roots. Dill and garlic are this edition’s suggested aromatics.",
    basis: {
      kind: "curated",
      note: "Curated combination. Storage guidance is sourced.",
      sourceIds: ["umn-pickling"],
    },
    safetyNote:
      "Refrigerator pickles are not shelf-stable: keep them refrigerated. For canned pickles, follow a tested recipe.",
    recipes: [
      {
        title: "Quick Pickled Carrots",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/12999-quick-pickled-carrots",
        membership: true,
      },
      {
        title: "Quick Pickled Carrots",
        publisher: "Serious Eats",
        url: "https://www.seriouseats.com/quick-pickled-carrot-ribbons-recipe-11715035",
      },
    ],
  },
  {
    id: "gremolata",
    name: "Gremolata",
    category: "Component",
    technique: "Chop",
    summary:
      "Parsley, garlic and lemon zest. A fresh finish for braises, soups and roasted vegetables.",
    components: [
      {
        label: "Parsley",
        options: ["parsley"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
      },
    ],
    pantry: ["Lemon"],
    method: [
      "Finely chop flat-leaf parsley and garlic.",
      "Mix with finely grated lemon zest.",
      "Scatter over braises, soups or roasted vegetables just before serving.",
    ],
    why: "Gremolata is the traditional finish for ossobuco. Its raw herbs and zest contrast with rich, slow-cooked food.",
    basis: {
      kind: "established",
      note: "Established Italian garnish.",
      sourceIds: ["wiki-gremolata"],
    },
    recipes: [
      {
        title: "Gremolata",
        publisher: "Epicurious",
        url: "https://www.epicurious.com/recipes/food/views/gremolata-13446",
      },
    ],
  },
  {
    id: "kale-apple-salad",
    name: "Kale, apple & hazelnut salad",
    category: "Side",
    technique: "Raw",
    summary: "Thinly sliced kale with crisp fruit and toasted hazelnuts.",
    components: [
      {
        label: "Kale",
        options: ["kale"],
      },
      {
        label: "Apples or pears",
        options: ["apple", "pear"],
      },
      {
        label: "Hazelnuts",
        options: ["hazelnut"],
        optional: true,
      },
    ],
    pantry: ["Olive oil", "Cider vinegar or lemon", "Salt"],
    method: [
      "Strip the kale from its stems, slice thinly and massage briefly with oil and a pinch of salt.",
      "Add thinly sliced apple or pear.",
      "Dress with vinegar or lemon and oil, then top with toasted, chopped hazelnuts.",
    ],
    why: "Crisp fruit and toasted nuts balance kale’s firm leaves, and every part can be prepped ahead.",
    basis: {
      kind: "curated",
      note: "Curated combination. Not based on a cited recipe.",
      sourceIds: [],
    },
  },
  {
    id: "roasted-roots",
    name: "Roasted root vegetables",
    category: "Side",
    technique: "Roast",
    summary:
      "Potatoes, carrots or beets roasted until browned and tender. Add thyme or garlic if you have them.",
    components: [
      {
        label: "Potatoes, carrots or beets",
        options: ["potato", "carrot", "beet"],
      },
      {
        label: "Onion",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
      {
        label: "Thyme",
        options: ["thyme"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Salt", "Black pepper"],
    method: [
      "Cut the vegetables into even pieces. Roast beets on a separate tray so their color doesn’t bleed.",
      "Toss with oil, salt and black pepper. Add onion, thyme or whole garlic cloves if available.",
      "Roast in a hot oven, turning once, until browned and tender.",
      "Serve as they are, or finish with gremolata or a splash of vinegar.",
    ],
    why: "Roasting turns any mix of roots into a dependable side, and the method scales from one tray to a full service.",
    basis: {
      kind: "curated",
      note: "Curated basic technique. Not based on a cited recipe.",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Perfect Roasted Root Vegetables",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/7207-perfect-roasted-root-vegetables",
        membership: true,
      },
      {
        title: "Roasted root vegetables",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/roasted-root-vegetables",
      },
    ],
  },
  {
    id: "nettle-soup",
    name: "Nettle soup",
    category: "Dish",
    technique: "Simmer & purée",
    summary:
      "A traditional spring soup of young nettles, thickened with potato.",
    components: [
      {
        label: "Stinging nettle",
        options: ["nettle"],
      },
      {
        label: "Potatoes",
        options: ["potato"],
        optional: true,
      },
      {
        label: "Onion or leeks",
        options: ["onion", "leek"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Stock", "Salt"],
    method: [
      "Wearing gloves, pick over young nettle tops and wash them.",
      "Soften the onion or leek in butter, add diced potato and stock, and simmer until tender.",
      "Add the nettles and simmer briefly until wilted, then blend and season.",
    ],
    why: "Nettle soup is eaten mainly in spring and early summer. Soaking or cooking removes the sting. Potato as a thickener is this edition’s suggestion.",
    basis: {
      kind: "established",
      note: "Established soup. Handling statement is sourced.",
      sourceIds: ["wiki-nettle-soup", "wiki-urtica"],
    },
    safetyNote:
      "Handle raw nettles with gloves and cook before eating. Buy from a reputable supplier; Field Kitchen does not identify wild plants.",
    recipes: [
      {
        title: "Nettle Soup",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/14075-nettle-soup",
        membership: true,
      },
      {
        title: "Nettle soup",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/nettle-soup",
      },
    ],
  },
  {
    id: "fir-tip-syrup",
    name: "Douglas fir tip syrup",
    category: "Drink",
    technique: "Infuse",
    summary: "A resinous spring syrup for sodas, lemonades and cocktails.",
    components: [
      {
        label: "Douglas fir tips",
        options: ["douglas-fir"],
      },
    ],
    pantry: ["Sugar", "Water", "Lemon juice (optional)"],
    method: [
      "Use equal volumes of water, sugar and fresh tips. The cited recipe uses 2 cups of each.",
      "Bring the water and sugar to a boil, turn off the heat, stir in the tips (and lemon juice, if using), cover and cool.",
      "Steep longer for a stronger flavour, then strain and bottle. Keep refrigerated.",
      "Mix into sodas, lemonades or cocktails.",
    ],
    why: "A simple syrup turns a short-season spring ingredient into a drink base a bar or café can work with.",
    basis: {
      kind: "established",
      note: "Ratio and method from the cited recipe.",
      sourceIds: ["splendid-fir-syrup"],
    },
    safetyNote:
      "Only use tips a reputable supplier has identified as Douglas-fir. Field Kitchen does not identify wild plants.",
  },
  {
    id: "tomato-soup",
    name: "Tomato soup",
    category: "Dish",
    technique: "Simmer & purée",
    summary:
      "Tomatoes and onion cooked down and blended smooth, with cream if you want it richer.",
    components: [
      {
        label: "Tomatoes",
        options: ["tomato"],
      },
      {
        label: "Onions",
        options: ["onion"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
      {
        label: "Cream",
        options: ["cream"],
        optional: true,
      },
    ],
    pantry: ["Butter or oil", "Stock or water", "Salt", "Sugar (a pinch)"],
    method: [
      "Soften sliced onion and garlic in butter.",
      "Add chopped tomatoes and stock and simmer until the tomatoes collapse.",
      "Blend, then season and stir in cream if using.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Classic Tomato Soup",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/6358-classic-tomato-soup",
        membership: true,
      },
      {
        title: "Tomato soup",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/tomato-soup",
      },
    ],
  },
  {
    id: "shakshuka",
    name: "Shakshuka",
    category: "Dish",
    technique: "Simmer",
    summary:
      "Eggs poached in a spiced tomato and pepper sauce, eaten from the pan with bread.",
    components: [
      {
        label: "Tomatoes",
        options: ["tomato"],
      },
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "Peppers",
        options: ["pepper"],
        optional: true,
      },
      {
        label: "Onions",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Cumin",
        options: ["cumin"],
        optional: true,
      },
      {
        label: "Smoked paprika",
        options: ["paprika"],
        optional: true,
      },
    ],
    pantry: ["Olive oil", "Salt", "Black pepper"],
    method: [
      "Cook sliced onion and peppers in oil until soft, then add cumin and paprika.",
      "Add chopped tomatoes and simmer until thick.",
      "Make wells in the sauce, crack in the eggs, cover, and cook until the whites set.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Shakshuka",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/12003-shakshuka",
        membership: true,
      },
      {
        title: "Shakshuka",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/shakshuka",
      },
    ],
  },
  {
    id: "spanish-tortilla",
    name: "Spanish tortilla",
    category: "Dish",
    technique: "Fry & set",
    summary:
      "A thick potato and onion omelet cooked slowly in olive oil and served in wedges, warm or cold.",
    components: [
      {
        label: "Potatoes",
        options: ["potato"],
      },
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "Onions",
        options: ["onion"],
      },
    ],
    pantry: ["Olive oil", "Salt"],
    method: [
      "Cook thinly sliced potatoes and onion gently in plenty of olive oil until tender, then drain.",
      "Mix them into beaten eggs and season.",
      "Cook in an oiled pan until set underneath, flip onto a plate, slide back, and finish the other side.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Spanish Tortilla with Roasted Red Peppers and Peas",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/4795-spanish-tortilla-with-roasted-red-peppers-and-peas",
        membership: true,
      },
      {
        title: "Spanish tortilla",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/spanish-tortilla",
      },
    ],
  },
  {
    id: "frittata",
    name: "Frittata",
    category: "Dish",
    technique: "Bake",
    summary:
      "Eggs baked with whatever vegetable you have. Good for using up a small amount of something.",
    components: [
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "A vegetable",
        options: ["spinach", "zucchini", "asparagus", "broccoli", "mushroom"],
      },
      {
        label: "Cheddar",
        options: ["cheddar"],
        optional: true,
      },
      {
        label: "Chives",
        options: ["chives"],
        optional: true,
      },
    ],
    pantry: ["Olive oil or butter", "Salt", "Black pepper"],
    method: [
      "Cook the vegetable in an ovenproof pan until tender and any liquid has gone.",
      "Pour over beaten eggs, with cheese and chives if using.",
      "Cook on the stove until the edges set, then finish in the oven.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Broccoli and Feta Frittata",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/9258-broccoli-and-feta-frittata",
        membership: true,
      },
      {
        title: "Ham, mushroom & spinach frittata",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/ham-mushroom-spinach-frittata",
      },
    ],
  },
  {
    id: "clam-chowder",
    name: "Clam chowder",
    category: "Dish",
    technique: "Simmer",
    summary:
      "Clams and potatoes in a milky broth, with bacon and onion if you have them.",
    components: [
      {
        label: "Clams",
        options: ["clam"],
      },
      {
        label: "Potatoes",
        options: ["potato"],
      },
      {
        label: "Bacon",
        options: ["bacon"],
        optional: true,
      },
      {
        label: "Onions",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Cream",
        options: ["cream"],
        optional: true,
      },
      {
        label: "Thyme",
        options: ["thyme"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Flour", "Milk", "Salt", "Black pepper"],
    method: [
      "Steam the clams open in a little water, then strain and keep the liquid.",
      "Cook bacon and onion, stir in flour, and add the clam liquid, milk and diced potatoes.",
      "Simmer until the potatoes are tender, then add the clam meat and cream.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    safetyNote:
      "Throw away clams with broken shells and any that stay shut after cooking.",
    recipes: [
      {
        title: "New England Clam Chowder",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/839-new-england-clam-chowder",
        membership: true,
      },
      {
        title: "Clam chowder",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/clam-chowder",
      },
    ],
  },
  {
    id: "steamed-clams",
    name: "Steamed clams",
    category: "Dish",
    technique: "Steam",
    summary:
      "Clams steamed open with garlic. The liquid they give up is the sauce.",
    components: [
      {
        label: "Clams",
        options: ["clam"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
      },
      {
        label: "Parsley",
        options: ["parsley"],
        optional: true,
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
    ],
    pantry: ["Butter or olive oil", "White wine or water"],
    method: [
      "Scrub the clams and soak them in salted water to purge grit.",
      "Soften garlic in butter, add the clams and a splash of wine, and cover.",
      "Cook until the shells open, then add parsley and lemon.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    safetyNote:
      "Throw away clams with broken shells and any that stay shut after cooking.",
    recipes: [
      {
        title: "Clams Steamed in White Wine",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/8368-clams-steamed-in-white-wine",
        membership: true,
      },
    ],
  },
  {
    id: "seared-salmon",
    name: "Pan-seared salmon",
    category: "Dish",
    technique: "Sear",
    summary:
      "Salmon fillets cooked mostly on the skin side so the skin crisps and the middle stays moist.",
    components: [
      {
        label: "Salmon",
        options: ["salmon"],
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
      {
        label: "Dill",
        options: ["dill"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Salt", "Black pepper"],
    method: [
      "Dry the fillets well and season them.",
      "Cook skin side down in a hot oiled pan, pressing lightly, until the flesh is cooked most of the way up.",
      "Turn for the last minute and serve with lemon and dill.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Pan-Seared Salmon",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/8797-pan-seared-salmon",
        membership: true,
      },
      {
        title: "Crispy Pan-Seared Salmon Fillets",
        publisher: "Serious Eats",
        url: "https://www.seriouseats.com/crispy-pan-seared-salmon-fillets-recipe",
      },
    ],
  },
  {
    id: "salmon-chowder",
    name: "Salmon chowder",
    category: "Dish",
    technique: "Simmer",
    summary:
      "A potato and leek soup with chunks of salmon added at the end so they don't overcook.",
    components: [
      {
        label: "Salmon",
        options: ["salmon"],
      },
      {
        label: "Potatoes",
        options: ["potato"],
      },
      {
        label: "Leeks",
        options: ["leek"],
        optional: true,
      },
      {
        label: "Cream",
        options: ["cream"],
        optional: true,
      },
      {
        label: "Dill",
        options: ["dill"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Stock or water", "Milk", "Salt"],
    method: [
      "Soften sliced leek in butter, then add diced potatoes and stock.",
      "Simmer until the potatoes are tender and add milk or cream.",
      "Add the salmon in chunks and cook gently for a few minutes, then finish with dill.",
    ],
    basis: {
      kind: "curated",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Salmon Chowder",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/100470-salmon-chowder",
        membership: true,
      },
      {
        title: "Easy, Creamy One-Pot Salmon Chowder",
        publisher: "Serious Eats",
        url: "https://www.seriouseats.com/easy-creamy-one-pot-weeknight-salmon-chowder-recipe",
      },
    ],
  },
  {
    id: "crab-cakes",
    name: "Crab cakes",
    category: "Dish",
    technique: "Pan-fry",
    summary:
      "Crab meat held together with egg and breadcrumbs and fried until brown.",
    components: [
      {
        label: "Dungeness crab",
        options: ["crab"],
      },
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "Bread",
        options: ["bread"],
      },
      {
        label: "Parsley",
        options: ["parsley"],
        optional: true,
      },
      {
        label: "Mustard seed",
        options: ["mustard"],
        optional: true,
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
    ],
    pantry: ["Mayonnaise", "Oil", "Salt", "Black pepper"],
    method: [
      "Mix the crab gently with egg, breadcrumbs, mayonnaise, mustard and parsley.",
      "Shape into cakes and chill them so they hold together.",
      "Fry in oil until browned on both sides and serve with lemon.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Best Crab Cakes",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/6946-best-crab-cakes",
        membership: true,
      },
      {
        title: "Crab cakes with dill mayonnaise",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/crab-cakes-dill-mayonnaise",
      },
    ],
  },
  {
    id: "oysters-half-shell",
    name: "Oysters on the half shell",
    category: "Dish",
    technique: "Raw",
    summary: "Fresh oysters opened and served cold with lemon.",
    components: [
      {
        label: "Oysters",
        options: ["oyster"],
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
    ],
    pantry: ["Ice", "Vinegar and shallot for mignonette (optional)"],
    method: [
      "Scrub the oysters and keep them cold.",
      "Open each one with an oyster knife and cut the muscle free, keeping the liquid in the shell.",
      "Serve on ice with lemon.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    safetyNote:
      "Raw oysters carry a risk of foodborne illness. Buy from a licensed seller, keep them cold, and check Washington or Oregon shellfish safety closures before harvesting your own.",
    recipes: [
      {
        title: "Oysters on the Half Shell with Mignonette Sauce",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/3961-oysters-on-the-half-shell-with-mignonette-sauce",
        membership: true,
      },
      {
        title: "How to Serve Raw Oysters at Home",
        publisher: "Serious Eats",
        url: "https://www.seriouseats.com/how-to-serve-oysters-on-the-half-shell",
      },
    ],
  },
  {
    id: "roast-chicken",
    name: "Roast chicken",
    category: "Dish",
    technique: "Roast",
    summary: "A whole chicken roasted with lemon, garlic and herbs.",
    components: [
      {
        label: "Chicken",
        options: ["chicken"],
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
      {
        label: "Thyme",
        options: ["thyme"],
        optional: true,
      },
      {
        label: "Rosemary",
        options: ["rosemary"],
        optional: true,
      },
    ],
    pantry: ["Butter or oil", "Salt", "Black pepper"],
    method: [
      "Dry the chicken, season it well, and put lemon, garlic and herbs in the cavity.",
      "Roast in a hot oven until the thickest part of the thigh reaches 165°F.",
      "Rest before carving.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Weeknight Roast Chicken",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/6682-weeknight-roast-chicken",
        membership: true,
      },
      {
        title: "Classic roast chicken & gravy",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/classic-roast-chicken-gravy",
      },
    ],
  },
  {
    id: "chicken-rice-soup",
    name: "Chicken & rice soup",
    category: "Dish",
    technique: "Simmer",
    summary: "Chicken simmered into a broth, with rice cooked in it.",
    components: [
      {
        label: "Chicken",
        options: ["chicken"],
      },
      {
        label: "Rice",
        options: ["rice"],
      },
      {
        label: "Carrots",
        options: ["carrot"],
        optional: true,
      },
      {
        label: "Onions",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Ginger",
        options: ["ginger"],
        optional: true,
      },
    ],
    pantry: ["Water", "Salt", "Black pepper"],
    method: [
      "Simmer chicken pieces with onion, carrot and ginger until cooked through.",
      "Lift out the chicken, shred it, and cook the rice in the broth.",
      "Return the chicken and season.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Chicken and Rice Soup",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/7296-chicken-and-rice-soup",
        membership: true,
      },
      {
        title: "One-Pot Chicken and Rice Soup",
        publisher: "Simply Recipes",
        url: "https://www.simplyrecipes.com/recipes/one_pot_chicken_and_rice_soup/",
      },
    ],
  },
  {
    id: "fried-rice",
    name: "Fried rice",
    category: "Dish",
    technique: "Stir-fry",
    summary:
      "Cooked rice stir-fried with egg and whatever vegetables you have. Day-old rice works best.",
    components: [
      {
        label: "Rice",
        options: ["rice"],
      },
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "Peas",
        options: ["pea"],
        optional: true,
      },
      {
        label: "Carrots",
        options: ["carrot"],
        optional: true,
      },
      {
        label: "Soy sauce",
        options: ["soy"],
        optional: true,
      },
      {
        label: "Ginger",
        options: ["ginger"],
        optional: true,
      },
      {
        label: "Bacon",
        options: ["bacon"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Salt"],
    method: [
      "Scramble the eggs in a hot pan and set them aside.",
      "Stir-fry the vegetables and ginger, then add the cold rice and break it up.",
      "Add soy sauce, return the egg, and toss until hot.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Simple Fried Rice",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/14576-simple-fried-rice",
        membership: true,
      },
      {
        title: "Easy egg-fried rice",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/egg-fried-rice",
      },
    ],
  },
  {
    id: "lentil-soup",
    name: "Lentil soup",
    category: "Dish",
    technique: "Simmer",
    summary: "Lentils simmered with onion until soft. It needs no soaking.",
    components: [
      {
        label: "Lentils",
        options: ["lentil"],
      },
      {
        label: "Onions",
        options: ["onion"],
      },
      {
        label: "Carrots",
        options: ["carrot"],
        optional: true,
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
      {
        label: "Cumin",
        options: ["cumin"],
        optional: true,
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
    ],
    pantry: ["Olive oil", "Stock or water", "Salt"],
    method: [
      "Soften chopped onion, carrot and garlic in oil with cumin.",
      "Add lentils and stock and simmer until the lentils are tender.",
      "Season and finish with lemon.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Hearty Lentil Soup",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/1395-hearty-lentil-soup",
        membership: true,
      },
      {
        title: "Lentil soup",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/lentil-soup",
      },
    ],
  },
  {
    id: "chili",
    name: "Chili",
    category: "Dish",
    technique: "Simmer",
    summary: "Ground beef, beans and tomatoes simmered with chili and cumin.",
    components: [
      {
        label: "Ground beef",
        options: ["beef"],
      },
      {
        label: "Dried beans",
        options: ["bean"],
      },
      {
        label: "Tomatoes",
        options: ["tomato"],
      },
      {
        label: "Onions",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Peppers",
        options: ["pepper"],
        optional: true,
      },
      {
        label: "Cumin",
        options: ["cumin"],
        optional: true,
      },
      {
        label: "Chili flakes",
        options: ["chili"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Salt", "Water or stock"],
    method: [
      "Brown the beef with chopped onion and peppers.",
      "Add cumin, chili flakes, tomatoes and cooked or canned beans.",
      "Simmer until thick and season.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Best Ground Beef Chili",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/8564-best-ground-beef-chili",
        membership: true,
      },
      {
        title: "Mexican beef chili",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/mexican-beef-chilli",
      },
    ],
  },
  {
    id: "braised-pork-apples",
    name: "Braised pork with apples",
    category: "Dish",
    technique: "Braise",
    summary:
      "Pork shoulder cooked slowly until tender, with apples and onion in the pot.",
    components: [
      {
        label: "Pork shoulder",
        options: ["pork"],
      },
      {
        label: "Apples",
        options: ["apple"],
      },
      {
        label: "Onions",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Sage",
        options: ["sage"],
        optional: true,
      },
      {
        label: "Mustard seed",
        options: ["mustard"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Cider or stock", "Salt", "Black pepper"],
    method: [
      "Brown the pork in a heavy pot and set it aside.",
      "Soften onion and apples in the same pot, add cider, mustard and sage, and return the pork.",
      "Cover and cook in a low oven until the pork pulls apart.",
    ],
    basis: {
      kind: "curated",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Cider-Braised Pork Roast",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/8598-cider-braised-pork-roast",
        membership: true,
      },
      {
        title: "Mustardy pork & apples",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/mustardy-pork-apples",
      },
    ],
  },
  {
    id: "pasta-tomato",
    name: "Pasta with tomato sauce",
    category: "Dish",
    technique: "Simmer",
    summary: "A quick sauce of tomatoes and garlic tossed with pasta.",
    components: [
      {
        label: "Pasta",
        options: ["pasta"],
      },
      {
        label: "Tomatoes",
        options: ["tomato"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
      {
        label: "Onions",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Chili flakes",
        options: ["chili"],
        optional: true,
      },
    ],
    pantry: ["Olive oil", "Salt"],
    method: [
      "Soften garlic and onion in olive oil.",
      "Add chopped tomatoes and cook until they break down into a sauce.",
      "Toss with cooked pasta and a little of its cooking water.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "One-Pot Pasta with Quick Tomato Sauce",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/15393-one-pot-pasta-with-quick-tomato-sauce",
        membership: true,
      },
      {
        title: "Fast and Easy Pasta With Blistered Cherry Tomato Sauce",
        publisher: "Serious Eats",
        url: "https://www.seriouseats.com/fast-easy-pasta-blistered-cherry-tomato-sauce-recipe",
      },
    ],
  },
  {
    id: "carbonara",
    name: "Pasta carbonara",
    category: "Dish",
    technique: "Toss",
    summary: "Pasta coated in a sauce of eggs and cheese, with crisp bacon.",
    components: [
      {
        label: "Pasta",
        options: ["pasta"],
      },
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "Bacon",
        options: ["bacon"],
      },
    ],
    pantry: ["Parmesan or pecorino", "Black pepper", "Salt"],
    method: [
      "Cook the bacon until crisp and keep the fat.",
      "Whisk eggs with grated cheese and plenty of black pepper.",
      "Toss hot pasta with the bacon off the heat, then stir in the egg mixture with a little pasta water.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Foolproof Spaghetti Carbonara",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/7325-foolproof-spaghetti-carbonara",
        membership: true,
      },
      {
        title: "Ultimate spaghetti carbonara recipe",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/ultimate-spaghetti-carbonara-recipe",
      },
    ],
  },
  {
    id: "mac-and-cheese",
    name: "Mac and cheese",
    category: "Dish",
    technique: "Bake",
    summary:
      "Pasta in a cheddar sauce, baked with a breadcrumb top if you like.",
    components: [
      {
        label: "Pasta",
        options: ["pasta"],
      },
      {
        label: "Cheddar",
        options: ["cheddar"],
      },
      {
        label: "Mustard seed",
        options: ["mustard"],
        optional: true,
      },
      {
        label: "Bread",
        options: ["bread"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Flour", "Milk", "Salt"],
    method: [
      "Cook the pasta until just tender.",
      "Make a white sauce with butter, flour and milk, then melt in the cheddar and mustard.",
      "Mix with the pasta, top with breadcrumbs, and bake until bubbling.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Classic Macaroni and Cheese",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/1433-classic-macaroni-and-cheese",
        membership: true,
      },
      {
        title: "Easy mac and cheese",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/macaroni-cheese-4-easy-steps",
      },
    ],
  },
  {
    id: "mushroom-risotto",
    name: "Mushroom risotto",
    category: "Dish",
    technique: "Stir & simmer",
    summary:
      "Rice stirred with stock until creamy, with mushrooms cooked in at the start.",
    components: [
      {
        label: "Rice",
        options: ["rice"],
      },
      {
        label: "Mushrooms or chanterelles or morels",
        options: ["mushroom", "chanterelle", "morel"],
      },
      {
        label: "Onions",
        options: ["onion"],
      },
      {
        label: "Thyme",
        options: ["thyme"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Stock", "Parmesan", "Salt"],
    method: [
      "Brown the mushrooms in butter, then soften chopped onion with them.",
      "Stir in the rice, then add hot stock a ladle at a time, stirring.",
      "When the rice is tender, finish with butter and parmesan.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    safetyNote:
      "If you use chanterelles or morels, buy them from a reputable seller and cook them through.",
    recipes: [
      {
        title: "Mushroom Risotto",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/922-mushroom-risotto",
        membership: true,
      },
      {
        title: "Mushroom risotto",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/mushroom-risotto",
      },
    ],
  },
  {
    id: "ratatouille",
    name: "Ratatouille",
    category: "Dish",
    technique: "Stew",
    summary: "Tomatoes, zucchini and peppers stewed in olive oil until soft.",
    components: [
      {
        label: "Tomatoes",
        options: ["tomato"],
      },
      {
        label: "Zucchini",
        options: ["zucchini"],
      },
      {
        label: "Peppers",
        options: ["pepper"],
      },
      {
        label: "Onions",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
      {
        label: "Thyme",
        options: ["thyme"],
        optional: true,
      },
    ],
    pantry: ["Olive oil", "Salt", "Black pepper"],
    method: [
      "Cook the onion, peppers and zucchini in olive oil until they start to soften.",
      "Add garlic, tomatoes and thyme.",
      "Simmer gently until everything is tender and the liquid has reduced.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Ratatouille",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/465-ratatouille",
        membership: true,
      },
      {
        title: "Ratatouille",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/ratatouille",
      },
    ],
  },
  {
    id: "pea-mint-soup",
    name: "Pea & mint soup",
    category: "Dish",
    technique: "Simmer & purée",
    summary: "A fast green soup. The peas only need a few minutes.",
    components: [
      {
        label: "Peas",
        options: ["pea"],
      },
      {
        label: "Mint",
        options: ["mint"],
      },
      {
        label: "Onions",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Cream",
        options: ["cream"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Stock or water", "Salt"],
    method: [
      "Soften chopped onion in butter.",
      "Add peas and stock and simmer for a few minutes.",
      "Add mint, blend, and season. Serve hot or cold.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Creamy Pea Soup",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/3531-creamy-pea-soup",
        membership: true,
      },
      {
        title: "Pea & mint soup",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/pea-mint-soup",
      },
    ],
  },
  {
    id: "beef-broccoli",
    name: "Beef & broccoli",
    category: "Dish",
    technique: "Stir-fry",
    summary:
      "Sliced beef and broccoli stir-fried with soy, ginger and garlic, served over rice.",
    components: [
      {
        label: "Ground beef",
        options: ["beef"],
      },
      {
        label: "Broccoli",
        options: ["broccoli"],
      },
      {
        label: "Soy sauce",
        options: ["soy"],
        optional: true,
      },
      {
        label: "Ginger",
        options: ["ginger"],
        optional: true,
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
      {
        label: "Rice",
        options: ["rice"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Cornstarch (optional)", "Sugar (a pinch)"],
    method: [
      "Brown the beef in a hot pan and set it aside.",
      "Stir-fry the broccoli with ginger and garlic, adding a splash of water to steam it.",
      "Return the beef, add soy sauce, and toss until glazed.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Beef and Broccoli Stir-Fry",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/10573-beef-and-broccoli-stir-fry",
        membership: true,
      },
      {
        title: "Easy beef and broccoli",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/beef-stir-fry-broccoli-oyster-sauce",
      },
    ],
  },
  {
    id: "honey-mustard-chicken",
    name: "Honey mustard chicken",
    category: "Dish",
    technique: "Roast",
    summary: "Chicken pieces roasted under a honey and mustard glaze.",
    components: [
      {
        label: "Chicken",
        options: ["chicken"],
      },
      {
        label: "Honey",
        options: ["honey"],
      },
      {
        label: "Mustard seed",
        options: ["mustard"],
      },
    ],
    pantry: ["Oil", "Salt", "Black pepper"],
    method: [
      "Mix honey and mustard with a little oil.",
      "Coat the chicken pieces and arrange them skin side up in a roasting pan.",
      "Roast until browned and the thickest part reaches 165°F.",
    ],
    basis: {
      kind: "curated",
      sourceIds: [],
    },
    recipes: [
      {
        title:
          "Sheet-Pan Honey Mustard–Glazed Chicken with Roasted Sweet Potato Salad",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/13196-sheet-pan-honey-mustard-glazed-chicken-with-roasted-sweet-potato-salad",
        membership: true,
      },
      {
        title: "Honey & mustard chicken thighs with spring vegetables",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/honey-mustard-chicken-thighs-spring-veg",
      },
    ],
  },
  {
    id: "bean-kale-soup",
    name: "Bean & kale soup",
    category: "Dish",
    technique: "Simmer",
    summary: "Dried beans cooked until creamy, with kale added near the end.",
    components: [
      {
        label: "Dried beans",
        options: ["bean"],
      },
      {
        label: "Kale",
        options: ["kale"],
      },
      {
        label: "Onions",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
      {
        label: "Carrots",
        options: ["carrot"],
        optional: true,
      },
      {
        label: "Bacon",
        options: ["bacon"],
        optional: true,
      },
    ],
    pantry: ["Olive oil", "Water or stock", "Salt"],
    method: [
      "Soak the beans overnight, then simmer until tender.",
      "Soften onion, garlic and carrot in oil, with bacon if using, and add to the beans.",
      "Add shredded kale and cook until it wilts.",
    ],
    basis: {
      kind: "curated",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Kale and White Bean Soup",
        publisher: "Bon Appétit",
        url: "https://www.bonappetit.com/recipe/kale-white-bean-soup",
      },
    ],
  },
  {
    id: "french-toast",
    name: "French toast",
    category: "Dish",
    technique: "Pan-fry",
    summary:
      "Bread soaked in egg and milk and fried in butter. Stale bread soaks better.",
    components: [
      {
        label: "Bread",
        options: ["bread"],
      },
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "Cinnamon",
        options: ["cinnamon"],
        optional: true,
      },
      {
        label: "Blueberries",
        options: ["blueberry"],
        optional: true,
      },
      {
        label: "Strawberries",
        options: ["strawberry"],
        optional: true,
      },
    ],
    pantry: ["Milk", "Butter", "Sugar", "Salt"],
    method: [
      "Whisk eggs with milk, a little sugar and cinnamon.",
      "Soak slices of bread until they are wet through.",
      "Fry in butter until browned on both sides and serve with berries.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Everyday French Toast",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/11430-everyday-french-toast",
        membership: true,
      },
      {
        title: "French toast",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/french-toast",
      },
    ],
  },
  {
    id: "overnight-oats",
    name: "Overnight oats",
    category: "Dish",
    technique: "Soak",
    summary: "Oats left in yogurt overnight so they soften without cooking.",
    components: [
      {
        label: "Oats",
        options: ["oat"],
      },
      {
        label: "Yogurt",
        options: ["yogurt"],
      },
      {
        label: "Blueberries",
        options: ["blueberry"],
        optional: true,
      },
      {
        label: "Raspberries",
        options: ["raspberry"],
        optional: true,
      },
      {
        label: "Honey",
        options: ["honey"],
        optional: true,
      },
      {
        label: "Hazelnuts",
        options: ["hazelnut"],
        optional: true,
      },
    ],
    pantry: ["Milk", "Salt (a pinch)"],
    method: [
      "Stir oats into yogurt and milk.",
      "Refrigerate overnight.",
      "Top with berries, honey or hazelnuts.",
    ],
    basis: {
      kind: "curated",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Overnight oats",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/overnight-oats",
      },
    ],
  },
  {
    id: "sauteed-morels",
    name: "Sautéed morels",
    category: "Side",
    technique: "Sauté",
    summary:
      "Morels cooked in butter until their liquid is gone and they start to brown.",
    components: [
      {
        label: "Morels",
        options: ["morel"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
      {
        label: "Thyme",
        options: ["thyme"],
        optional: true,
      },
      {
        label: "Cream",
        options: ["cream"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Salt", "Black pepper"],
    method: [
      "Halve the morels and rinse out any grit, then dry them.",
      "Cook in butter over medium heat until the liquid they release has evaporated.",
      "Add garlic and thyme, and cream if using, and cook a few minutes more.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    safetyNote:
      "Morels must be cooked through and never eaten raw. Buy from a reputable seller unless you know how to tell them from false morels.",
    recipes: [
      {
        title: "Sautéed Morel Mushrooms",
        publisher: "Serious Eats",
        url: "https://www.seriouseats.com/sauteed-morel-mushrooms",
      },
    ],
  },
  {
    id: "sauteed-fiddleheads",
    name: "Sautéed fiddleheads",
    category: "Side",
    technique: "Blanch & sauté",
    summary:
      "Young fern tips boiled first, then finished in a pan with garlic.",
    components: [
      {
        label: "Fiddlehead ferns",
        options: ["fiddlehead"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
    ],
    pantry: ["Butter or oil", "Salt"],
    method: [
      "Rub off the brown papery scales and rinse well.",
      "Boil in salted water for 10 to 15 minutes and drain.",
      "Sauté with garlic and finish with lemon.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    safetyNote:
      "Fiddleheads cause illness if undercooked. Boil them for 10 to 15 minutes before sautéing, and buy from a reputable seller.",
    recipes: [
      {
        title: "Steamed Fiddleheads with Horseradish Scallion Sauce",
        publisher: "Bon Appétit",
        url: "https://www.bonappetit.com/recipe/epi-syn-steamed-fiddleheads-with-horseradish-scallion-sauce-11926",
      },
    ],
  },
  {
    id: "creamed-spinach",
    name: "Creamed spinach",
    category: "Side",
    technique: "Simmer",
    summary: "Spinach wilted and stirred into reduced cream.",
    components: [
      {
        label: "Spinach",
        options: ["spinach"],
      },
      {
        label: "Cream",
        options: ["cream"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Salt", "Nutmeg (optional)"],
    method: [
      "Wilt the spinach, then squeeze out as much water as you can and chop it.",
      "Simmer cream with garlic until slightly thick.",
      "Stir in the spinach and season.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Creamed Spinach",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/13439-creamed-spinach",
        membership: true,
      },
      {
        title: "Creamed spinach",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/creamed-spinach",
      },
    ],
  },
  {
    id: "roasted-brassica",
    name: "Roasted broccoli or cauliflower",
    category: "Side",
    technique: "Roast",
    summary: "Florets roasted at high heat until the edges char.",
    components: [
      {
        label: "Broccoli or cauliflower",
        options: ["broccoli", "cauliflower"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
      {
        label: "Chili flakes",
        options: ["chili"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Salt"],
    method: [
      "Cut into florets, toss with oil and salt, and spread on a hot tray.",
      "Roast until tender and browned at the edges.",
      "Finish with garlic, lemon or chili.",
    ],
    basis: {
      kind: "curated",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Roasted Broccoli",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/4032-roasted-broccoli",
        membership: true,
      },
      {
        title: "Roasted broccoli",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/roasted-broccoli",
      },
    ],
  },
  {
    id: "blistered-green-beans",
    name: "Blistered green beans",
    category: "Side",
    technique: "Sear",
    summary:
      "Green beans cooked in a very hot pan until they blister, then tossed with garlic.",
    components: [
      {
        label: "Green beans",
        options: ["greenbean"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
      },
      {
        label: "Soy sauce",
        options: ["soy"],
        optional: true,
      },
      {
        label: "Ginger",
        options: ["ginger"],
        optional: true,
      },
      {
        label: "Chili flakes",
        options: ["chili"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Salt"],
    method: [
      "Heat oil in a wide pan until very hot.",
      "Cook the beans without moving them much until they blister and soften.",
      "Add garlic, with soy, ginger or chili if using, and toss briefly.",
    ],
    basis: {
      kind: "curated",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Blistered Green Beans with Lemon, Yogurt, and Nigella Seeds",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/17205-blistered-green-beans-with-lemon-yogurt-and-nigella-seeds",
        membership: true,
      },
      {
        title: "Stir-fried garlic green beans",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/stir-fried-garlic-green-beans",
      },
    ],
  },
  {
    id: "cucumber-salad",
    name: "Cucumber salad",
    category: "Side",
    technique: "Raw",
    summary: "Sliced cucumber, salted to draw out water, then dressed.",
    components: [
      {
        label: "Cucumbers",
        options: ["cucumber"],
      },
      {
        label: "Dill",
        options: ["dill"],
        optional: true,
      },
      {
        label: "Yogurt",
        options: ["yogurt"],
        optional: true,
      },
      {
        label: "Mint",
        options: ["mint"],
        optional: true,
      },
    ],
    pantry: ["Vinegar", "Salt", "Sugar (a pinch)"],
    method: [
      "Slice the cucumbers thinly and salt them for 15 minutes.",
      "Drain and squeeze gently.",
      "Dress with vinegar and dill, or with yogurt and mint.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Cucumber-Dill Salad",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/12372-cucumber-dill-salad",
        membership: true,
      },
      {
        title: "Easy Cucumber Salad",
        publisher: "Simply Recipes",
        url: "https://www.simplyrecipes.com/recipes/cucumber_salad/",
      },
    ],
  },
  {
    id: "asparagus-egg",
    name: "Roasted asparagus with egg",
    category: "Side",
    technique: "Roast",
    summary:
      "Roasted asparagus with a soft egg on top that works as the sauce.",
    components: [
      {
        label: "Asparagus",
        options: ["asparagus"],
      },
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
      {
        label: "Chives",
        options: ["chives"],
        optional: true,
      },
    ],
    pantry: ["Olive oil", "Salt", "Black pepper"],
    method: [
      "Snap off the woody ends, toss the spears with oil, and roast until tender.",
      "Fry or poach the eggs so the yolks stay runny.",
      "Put the eggs on the asparagus and finish with lemon and chives.",
    ],
    basis: {
      kind: "curated",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Broiled Asparagus With Fried Egg and Gorgonzola",
        publisher: "Serious Eats",
        url: "https://www.seriouseats.com/broiled-asparagus-with-fried-egg-and-gorgonzola-recipe-11741586",
      },
    ],
  },
  {
    id: "zucchini-fritters",
    name: "Zucchini fritters",
    category: "Side",
    technique: "Pan-fry",
    summary:
      "Grated zucchini bound with egg and flour and fried in small cakes.",
    components: [
      {
        label: "Zucchini",
        options: ["zucchini"],
      },
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "Cheddar",
        options: ["cheddar"],
        optional: true,
      },
      {
        label: "Mint",
        options: ["mint"],
        optional: true,
      },
      {
        label: "Yogurt",
        options: ["yogurt"],
        optional: true,
      },
    ],
    pantry: ["Flour", "Oil", "Salt"],
    method: [
      "Grate the zucchini, salt it, and squeeze out the water.",
      "Mix with egg and flour, and cheese or mint if using.",
      "Fry spoonfuls in oil until browned on both sides. Serve with yogurt.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Zucchini Fritters",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/3852-zucchini-fritters",
        membership: true,
      },
      {
        title: "Zucchini Fritters",
        publisher: "Simply Recipes",
        url: "https://www.simplyrecipes.com/recipes/zucchini_fritters/",
      },
    ],
  },
  {
    id: "rosemary-potatoes",
    name: "Rosemary roast potatoes",
    category: "Side",
    technique: "Roast",
    summary:
      "Potatoes parboiled, roughed up, and roasted with rosemary until crisp.",
    components: [
      {
        label: "Potatoes",
        options: ["potato"],
      },
      {
        label: "Rosemary",
        options: ["rosemary"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Salt"],
    method: [
      "Boil potato chunks until the outsides soften, then drain and shake them in the pot.",
      "Roast in hot oil, turning once.",
      "Add rosemary and garlic for the last 15 minutes.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "The Best Crispy Roast Potatoes Ever",
        publisher: "Serious Eats",
        url: "https://www.seriouseats.com/the-best-roast-potatoes-ever-recipe",
      },
    ],
  },
  {
    id: "garlic-bread",
    name: "Garlic bread",
    category: "Side",
    technique: "Bake",
    summary: "Bread spread with garlic butter and baked.",
    components: [
      {
        label: "Bread",
        options: ["bread"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
      },
      {
        label: "Parsley",
        options: ["parsley"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Salt"],
    method: [
      "Mash chopped garlic and parsley into soft butter.",
      "Slice the bread without cutting all the way through and spread the butter between the slices.",
      "Wrap in foil and bake, then open the foil to crisp the top.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Really Good Garlic Bread",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/9530-really-good-garlic-bread",
        membership: true,
      },
      {
        title: "Garlic bread",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/garlic-bread-toasts",
      },
    ],
  },
  {
    id: "tzatziki",
    name: "Tzatziki",
    category: "Component",
    technique: "Mix",
    summary:
      "Yogurt with grated cucumber and garlic. A dip, or a sauce for grilled meat and fritters.",
    components: [
      {
        label: "Yogurt",
        options: ["yogurt"],
      },
      {
        label: "Cucumbers",
        options: ["cucumber"],
      },
      {
        label: "Garlic",
        options: ["garlic"],
      },
      {
        label: "Dill",
        options: ["dill"],
        optional: true,
      },
      {
        label: "Mint",
        options: ["mint"],
        optional: true,
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
    ],
    pantry: ["Olive oil", "Salt"],
    method: [
      "Grate the cucumber, salt it, and squeeze out the water.",
      "Stir it into the yogurt with crushed garlic.",
      "Add dill or mint, lemon, and a little olive oil.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Tzatziki Sauce",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/3853-tzatziki-sauce",
        membership: true,
      },
      {
        title: "Tzatziki",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/tzatziki",
      },
    ],
  },
  {
    id: "granola",
    name: "Granola",
    category: "Component",
    technique: "Bake",
    summary: "Oats baked with honey until golden and crisp.",
    components: [
      {
        label: "Oats",
        options: ["oat"],
      },
      {
        label: "Honey",
        options: ["honey"],
      },
      {
        label: "Hazelnuts",
        options: ["hazelnut"],
        optional: true,
      },
      {
        label: "Cinnamon",
        options: ["cinnamon"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Salt"],
    method: [
      "Mix oats with honey, oil and a pinch of salt, with cinnamon and chopped hazelnuts if using.",
      "Spread on a tray and bake at a low heat, stirring once.",
      "Cool on the tray so it sets into clusters.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Classic Granola",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/691-classic-granola",
        membership: true,
      },
      {
        title: "Homemade granola",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/good-you-granola",
      },
    ],
  },
  {
    id: "applesauce",
    name: "Applesauce",
    category: "Preserve",
    technique: "Simmer",
    summary: "Apples cooked until they fall apart.",
    components: [
      {
        label: "Apples",
        options: ["apple"],
      },
      {
        label: "Cinnamon",
        options: ["cinnamon"],
        optional: true,
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
    ],
    pantry: ["Water", "Sugar (to taste)"],
    method: [
      "Peel, core and chop the apples.",
      "Cook with a splash of water, covered, until soft.",
      "Mash or blend, and add sugar, cinnamon or lemon to taste.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Applesauce",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/11191-applesauce",
        membership: true,
      },
      {
        title: "Applesauce",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/bramley-apple-sauce",
      },
    ],
  },
  {
    id: "berry-jam",
    name: "Berry jam",
    category: "Preserve",
    technique: "Boil",
    summary: "A small batch of jam to keep in the fridge.",
    components: [
      {
        label: "Berries",
        options: [
          "raspberry",
          "blackberry",
          "strawberry",
          "blueberry",
          "huckleberry",
        ],
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
    ],
    pantry: ["Sugar"],
    method: [
      "Crush the berries with sugar and lemon juice.",
      "Boil, stirring, until a drop sets on a cold plate.",
      "Pour into a clean jar, cool, and refrigerate.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    safetyNote:
      "This is a refrigerator jam. For jars that keep at room temperature, follow a tested canning recipe.",
    recipes: [
      {
        title: "Blackberry jam",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/blackberry-jam",
      },
    ],
  },
  {
    id: "cranberry-sauce",
    name: "Cranberry sauce",
    category: "Preserve",
    technique: "Simmer",
    summary: "Cranberries simmered with sugar until they pop and thicken.",
    components: [
      {
        label: "Cranberries",
        options: ["cranberry"],
      },
      {
        label: "Cinnamon",
        options: ["cinnamon"],
        optional: true,
      },
      {
        label: "Ginger",
        options: ["ginger"],
        optional: true,
      },
    ],
    pantry: ["Sugar", "Water"],
    method: [
      "Simmer the cranberries with sugar and water.",
      "Cook until most have burst and the sauce thickens.",
      "Add cinnamon or ginger if using, then cool.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Simple Cranberry Sauce",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/1504-simple-cranberry-sauce",
        membership: true,
      },
      {
        title: "Really simple cranberry sauce",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/really-simple-cranberry-sauce",
      },
    ],
  },
  {
    id: "cherry-clafoutis",
    name: "Cherry clafoutis",
    category: "Dessert",
    technique: "Bake",
    summary: "Cherries baked in a thin pancake-like batter.",
    components: [
      {
        label: "Cherries",
        options: ["cherry"],
      },
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "Cream",
        options: ["cream"],
        optional: true,
      },
    ],
    pantry: ["Flour", "Sugar", "Milk", "Butter"],
    method: [
      "Butter a baking dish and scatter in the cherries.",
      "Whisk eggs, sugar, flour and milk, with cream if using, into a thin batter and pour it over.",
      "Bake until puffed and set.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Cherry Clafouti",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/8422-cherry-clafouti",
        membership: true,
      },
      {
        title: "Clafoutis",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/fruit-almond-clafoutis",
      },
    ],
  },
  {
    id: "plum-cake",
    name: "Plum cake",
    category: "Dessert",
    technique: "Bake",
    summary: "A simple butter cake with halved plums pressed into the top.",
    components: [
      {
        label: "Plums",
        options: ["plum"],
      },
      {
        label: "Eggs",
        options: ["egg"],
      },
      {
        label: "Cinnamon",
        options: ["cinnamon"],
        optional: true,
      },
    ],
    pantry: ["Flour", "Sugar", "Butter", "Baking powder"],
    method: [
      "Beat butter and sugar, then add the eggs, flour and baking powder.",
      "Spread in a pan and press halved plums into the top, cut side up.",
      "Sprinkle with sugar and cinnamon and bake until golden.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Rustic Plum Cake",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/3758-rustic-plum-cake",
        membership: true,
      },
      {
        title: "Plum cake",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/gingery-plum-cake",
      },
    ],
  },
  {
    id: "baked-apples",
    name: "Baked apples",
    category: "Dessert",
    technique: "Bake",
    summary:
      "Whole cored apples baked until soft, with a filling in the middle.",
    components: [
      {
        label: "Apples",
        options: ["apple"],
      },
      {
        label: "Oats",
        options: ["oat"],
        optional: true,
      },
      {
        label: "Honey",
        options: ["honey"],
        optional: true,
      },
      {
        label: "Cinnamon",
        options: ["cinnamon"],
        optional: true,
      },
      {
        label: "Hazelnuts",
        options: ["hazelnut"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Sugar"],
    method: [
      "Core the apples and score the skin around the middle.",
      "Fill with butter and sugar, with oats, honey, cinnamon or hazelnuts if using.",
      "Bake with a little water in the dish until soft.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Best Baked Apples",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/5029-best-baked-apples",
        membership: true,
      },
      {
        title: "Baked Apples",
        publisher: "Simply Recipes",
        url: "https://www.simplyrecipes.com/recipes/baked_apples/",
      },
    ],
  },
  {
    id: "mint-tea",
    name: "Mint tea",
    category: "Drink",
    technique: "Infuse",
    summary: "Fresh mint steeped in hot water.",
    components: [
      {
        label: "Mint",
        options: ["mint"],
      },
      {
        label: "Honey",
        options: ["honey"],
        optional: true,
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
    ],
    pantry: ["Water"],
    method: [
      "Bruise a handful of mint leaves.",
      "Pour over hot water and steep for five minutes.",
      "Sweeten with honey or add lemon.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Moroccan Mint Tea",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/15572-moroccan-mint-tea",
        membership: true,
      },
      {
        title: "Fresh mint tea",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/fresh-mint-tea",
      },
    ],
  },
  {
    id: "ginger-tea",
    name: "Ginger, honey & lemon tea",
    category: "Drink",
    technique: "Infuse",
    summary:
      "Sliced ginger simmered in water, with lemon and honey added in the cup.",
    components: [
      {
        label: "Ginger",
        options: ["ginger"],
      },
      {
        label: "Lemons",
        options: ["lemon"],
      },
      {
        label: "Honey",
        options: ["honey"],
        optional: true,
      },
    ],
    pantry: ["Water"],
    method: [
      "Slice the ginger thinly.",
      "Simmer in water for 10 minutes.",
      "Strain and add lemon juice and honey.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Lemon & ginger tea",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/lemon-ginger-tea",
      },
    ],
  },
  {
    id: "corn-chowder",
    name: "Corn chowder",
    category: "Dish",
    technique: "Simmer",
    summary:
      "Corn and potatoes in a milky soup. Simmering the stripped cobs in it adds flavor.",
    components: [
      {
        label: "Sweet corn",
        options: ["corn"],
      },
      {
        label: "Potatoes",
        options: ["potato"],
      },
      {
        label: "Bacon",
        options: ["bacon"],
        optional: true,
      },
      {
        label: "Onions",
        options: ["onion"],
        optional: true,
      },
      {
        label: "Cream",
        options: ["cream"],
        optional: true,
      },
      {
        label: "Thyme",
        options: ["thyme"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Milk", "Stock or water", "Salt"],
    method: [
      "Cut the kernels from the cobs.",
      "Soften onion in butter, with bacon if using, then add diced potatoes, the cobs and stock, and simmer.",
      "Remove the cobs, add the kernels and milk or cream, and cook a few minutes more.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Corn Chowder",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/6602-corn-chowder",
        membership: true,
      },
      {
        title: "Corn chowder",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/corn-chowder-garlic-croutons",
      },
    ],
  },
  {
    id: "corn-on-the-cob",
    name: "Corn on the cob",
    category: "Side",
    technique: "Boil or grill",
    summary: "Fresh corn, boiled or grilled, with butter.",
    components: [
      {
        label: "Sweet corn",
        options: ["corn"],
      },
      {
        label: "Chili flakes",
        options: ["chili"],
        optional: true,
      },
      {
        label: "Lemons",
        options: ["lemon"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Salt"],
    method: [
      "Husk the corn.",
      "Boil for a few minutes, or grill, turning, until lightly charred.",
      "Serve with butter and salt, with chili and lemon if you like.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Steamed Corn on the Cob",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/1138-steamed-corn-on-the-cob",
        membership: true,
      },
      {
        title: "Buttery baked corn on the cob",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/buttery-baked-corn-cob",
      },
    ],
  },
  {
    id: "roasted-squash",
    name: "Roasted winter squash",
    category: "Side",
    technique: "Roast",
    summary: "Squash roasted in wedges or cubes until soft and browned.",
    components: [
      {
        label: "Winter squash",
        options: ["squash"],
      },
      {
        label: "Sage",
        options: ["sage"],
        optional: true,
      },
      {
        label: "Honey",
        options: ["honey"],
        optional: true,
      },
      {
        label: "Chili flakes",
        options: ["chili"],
        optional: true,
      },
    ],
    pantry: ["Oil", "Salt"],
    method: [
      "Halve the squash, scoop out the seeds, and cut it into wedges or cubes.",
      "Toss with oil and salt and roast until tender and browned.",
      "Finish with sage, honey or chili.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Spice-Roasted Butternut Squash with Honey-Lemon Butter",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/10303-spice-roasted-butternut-squash-with-honey-lemon-butter",
        membership: true,
      },
    ],
  },
  {
    id: "squash-soup",
    name: "Squash soup",
    category: "Dish",
    technique: "Simmer & purée",
    summary: "Squash simmered with onion and blended smooth.",
    components: [
      {
        label: "Winter squash",
        options: ["squash"],
      },
      {
        label: "Onions",
        options: ["onion"],
      },
      {
        label: "Ginger",
        options: ["ginger"],
        optional: true,
      },
      {
        label: "Cream",
        options: ["cream"],
        optional: true,
      },
      {
        label: "Sage",
        options: ["sage"],
        optional: true,
      },
    ],
    pantry: ["Butter or oil", "Stock or water", "Salt"],
    method: [
      "Soften chopped onion in butter, with ginger if using.",
      "Add peeled, cubed squash and stock and simmer until soft.",
      "Blend and season. Add cream if using.",
    ],
    basis: {
      kind: "established",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Butternut Squash Soup",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/6686-butternut-squash-soup",
        membership: true,
      },
      {
        title: "Butternut squash soup",
        publisher: "BBC Good Food",
        url: "https://www.bbcgoodfood.com/recipes/butternut-squash-soup-chilli-creme-fraiche",
      },
    ],
  },
  {
    id: "squash-sage-pasta",
    name: "Squash & sage pasta",
    category: "Dish",
    technique: "Roast & toss",
    summary: "Roasted squash tossed with pasta and sage butter.",
    components: [
      {
        label: "Winter squash",
        options: ["squash"],
      },
      {
        label: "Pasta",
        options: ["pasta"],
      },
      {
        label: "Sage",
        options: ["sage"],
      },
      {
        label: "Hazelnuts",
        options: ["hazelnut"],
        optional: true,
      },
    ],
    pantry: ["Butter", "Parmesan", "Salt"],
    method: [
      "Roast cubed squash until soft and browned.",
      "Brown butter with sage leaves in a pan.",
      "Toss the cooked pasta with the squash and sage butter, adding hazelnuts if using.",
    ],
    basis: {
      kind: "curated",
      sourceIds: [],
    },
    recipes: [
      {
        title: "Pasta with Butternut Squash and Sage",
        publisher: "America’s Test Kitchen",
        url: "https://www.americastestkitchen.com/recipes/4602-pasta-with-butternut-squash-and-sage",
        membership: true,
      },
    ],
  },
];
