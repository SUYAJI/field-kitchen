# Field Kitchen data model

Everything in Field Kitchen is marked with one of three levels, shown in the interface where it appears.

| Level | Meaning | Where it is used |
| --- | --- | --- |
| Sourced fact | Supported by a specific reference in `SOURCES` (`src/app/data.ts`) | USDA nutrition records, season months, established-preparation references, handling statements |
| Curated recommendation | A combination or method put together for Field Kitchen | Preparations with `basis.kind: 'curated'`, serving suggestions |
| Assumption | Taken as given | Cupboard staples (butter, salt, vinegar, and so on) are assumed to be on hand. Each idea lists the ones it uses |

Fields without a source are `null`.

## Ingredients (`src/app/data.ts`)

There are 72 ingredients. `category` says where the food comes from and sets the tile color and grouping: Grown, Foraged, Raised & caught, or Pantry.

- `availability`: zero-based months for each region (`oregon`, `washington`), each with its own `sourceId`, or `null` where no source lists the ingredient.
  - Oregon grown produce: the *Oregon Fruit & Vegetable Availability Chart* (Oregon Department of Education, 2017). Leeks, kale and parsley use Oregon State University Extension's winter harvest table (PNW 548 supplement).
  - Washington grown produce: the Washington State Department of Agriculture seasonality charts. Months were read from the shaded cells of the PDF charts, so a bar can be off by a month at either end. Thyme uses a University of Washington list, and cranberries a news report of the harvest months.
  - Foraged items: typical picking windows from Northwest sources, the same for both states. They shift with elevation and weather.
  - Raised & caught and Pantry items have no months. The interface shows "Year-round" or "Keeps in the cupboard".
  - The charts do not separate fresh harvest from storage.
- `nutrition`: one USDA FoodData Central SR Legacy record per ingredient, stored with its FDC id and exact description so the food state stays visible. Vitamin C or fiber is `null` when the record does not report it. There is no record for Douglas fir tips or huckleberries, and fresh sage has none.
- `note`: handling or sourcing notes. Every foraged item has one.
- `image`: a bundled photo in `public/ingredients`.

`FORAGING_RESOURCES` lists official Forest Service pages with harvest maps, limits and permits, by region and topic (mushrooms, berries, plants).

## Preparations (`src/app/preparations.ts`)

There are 64 ideas. Each has:

- `components`: slots that any one of `options` can fill (substitutions), marked `optional` or required
- `pantry`: assumed staples, always displayed
- `method`: a short outline without amounts
- `recipes`: links to full recipes on other sites, with a `membership` flag where the publisher shows recipes to members only. No recipe text is stored
- `basis`: `established` (an existing dish, with a source or a linked recipe) or `curated`
- `safetyNote`: required for foraged, shellfish and refrigerator preparations

## Recommendation logic (`src/app/recommend.ts`)

`recommend(selectedIds)` works like this:

1. A preparation appears when at least one selected ingredient fills one of its required components. Optional extras alone do not surface an idea.
2. A preparation is `ready` when every required component is filled. Otherwise it lists the `missing` components.
3. Results are ordered by fewest missing required components, then most selected ingredients used, then list order. The Kitchen page groups them by course and keeps this order inside each course.

`oneMore(recommendations)` finds the ingredients that would finish an idea which is one required component short, and returns the ones that finish the most ideas.

`formatRecommendationForCopy` produces the plain-text card used by **Copy idea**. It includes the basis, source URLs and recipe links.

## Places (`src/app/places.ts`)

Farmers markets and farm stands in Oregon and Washington from OpenStreetMap (`amenity=marketplace` with a market name, and `shop=farm`). The list is incomplete and has no opening days.
