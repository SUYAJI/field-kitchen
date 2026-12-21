# Field Kitchen

Field Kitchen helps you work out what to make from ingredients you have or want to use. Pick a few and it lists dishes, sides, drinks, and preserves like a menu, each with a short outline, what else it needs, and a link to a full recipe. Seasons cover Oregon and Washington.

[Live demo](https://field-kitchen-chi.vercel.app/)

## What's in it

- **Kitchen** : choose from 72 ingredients grouped by where they come from (grown, foraged, raised and caught, pantry). The menu updates as you go and shows which ideas are ready and which need one more thing. "Add one more and you could make" suggests the ingredient that would finish the most ideas. Each idea opens to an outline, links to tested recipes, and its sources. **Copy idea** gives a plain-text version.
- **Ingredients** : seasons in both states, the USDA nutrition record, and the ideas each ingredient is used in. Foraged ingredients link to the Forest Service pages with harvest maps and limits.
- **Seasons** : typical availability month by month for the chosen state, with the current month marked.
- **Markets** : a map of farmers markets and farm stands in Oregon and Washington, and the official foraging pages for each state.
- **The time of year** : the header and the landing page's background shift color a little each day, from pale butter in winter through bright yellow in summer to amber in autumn. The landing shows six ingredients in season this month for the chosen state, and the Kitchen's starting combinations change with the season.
- **Sources** : a panel that slides in over any page with every source, how ideas are ranked, and the limits of the data.

## Where the data comes from

Nutrition comes from USDA FoodData Central (SR Legacy records). Oregon seasons come from the Oregon Department of Education availability chart and Oregon State University Extension. Washington seasons come from the Washington State Department of Agriculture seasonality charts and a University of Washington list. Foraged seasons come from Northwest foraging and Forest Service pages. Recipes link out to America's Test Kitchen, BBC Good Food, Serious Eats, and a few others. No recipe text is copied. Market locations come from OpenStreetMap. Anything without a good source is left empty. The details are in [docs/data-model.md](docs/data-model.md).

## Built with

React, TypeScript, Vite, Tailwind CSS, Motion, and Leaflet, with Vitest and Playwright for tests.

## Running it

```sh
npm ci
npm run dev
```

`npm run check` runs the type check, unit tests, and a production build. `npm run test:e2e` runs the browser tests in Chromium (install it once with `npx playwright install chromium`).

To preview another time of year, add `?season=winter`, `spring`, `summer` or `autumn` (the middle of each season) or `?date=2027-04-15` to the address.

## Next

Allergen tags from a verified source, market opening days from the USDA Local Food Directories, and more of the Northwest beyond Oregon and Washington.
