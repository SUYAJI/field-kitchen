# Field Kitchen

Field Kitchen helps you work out what to make from ingredients you have or want to use. Pick a few and it suggests dishes, sides, drinks, and preserves, each with a short method, what else it needs, and where the idea comes from. The ingredients, nutrition, and seasons are built around Pacific Northwest sources.

[Live demo](https://field-kitchen-chi.vercel.app/)

## What's in it

- **Kitchen** : choose from 18 everyday ingredients and a few regional specialties (nettle, Douglas fir tips, chanterelles, huckleberries). Ideas update as you go. Each one shows whether you can make it now with pantry staples or what it still needs, along with the method and its sources. **Copy idea** gives you a plain-text version for a prep list.
- **Ingredients** : the USDA nutrition record and Oregon availability for each ingredient, and the ideas it's used in.
- **Seasons** : typical Oregon availability month by month, with the current month marked.
- **Sources** : every source, how ideas are ranked, and the limits of the data.

## Where the data comes from

Nutrition comes from USDA FoodData Central (SR Legacy records) and seasonal availability from the Oregon Department of Education's fruit and vegetable availability chart. Established dishes link to a cooking reference. The rest are combinations I put together and are marked as curated. Pantry staples like butter, salt, and vinegar are assumed to be on hand. Anything without a good source is left empty. The details are in [docs/data-model.md](docs/data-model.md).

## Built with

React, TypeScript, Vite, Tailwind CSS, and Motion, with Vitest and Playwright for tests.

## Running it

```sh
npm ci
npm run dev
```

`npm run check` runs the type check, unit tests, and a production build. `npm run test:e2e` runs the browser tests in Chromium (install it once with `npx playwright install chromium`).

## Next

Tested recipes with quantities, allergen tags from a verified source, more regions, and more preparations.
