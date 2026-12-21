import { expect, test, type Page } from "@playwright/test";

async function openKitchen(page: Page) {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Field Kitchen", level: 1 }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Choose ingredients" }).click();
  await expect(
    page.getByRole("heading", { name: "What do you have?", level: 2 }),
  ).toBeVisible();
}

const tile = (page: Page, name: string) =>
  page
    .getByRole("list", { name: / ingredients$/ })
    .getByRole("button", { name: new RegExp(`^${name}`) });
const card = (page: Page, name: string) =>
  page.getByRole("article", { name, exact: true });
const nav = (page: Page, name: string) =>
  page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("button", { name, exact: true });
// True when nothing visible sticks out past the viewport, ignoring content
// inside areas that are meant to scroll sideways and decorative layers.
const noPageOverflow = (page: Page) =>
  page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const scrollsSideways = (element: Element) => {
      const style = getComputedStyle(element);
      return (
        (style.overflowX === "auto" || style.overflowX === "scroll") &&
        element.scrollWidth > element.clientWidth
      );
    };
    return [...document.querySelectorAll<HTMLElement>("body *")].every(
      (element) => {
        if (!element.offsetParent) return true;
        if (element.closest("[aria-hidden=true], .sr-only, .leaflet-container"))
          return true;
        for (
          let parent: Element | null = element;
          parent;
          parent = parent.parentElement
        ) {
          if (scrollsSideways(parent)) return true;
        }
        const box = element.getBoundingClientRect();
        return box.width < 1 || (box.left >= -1 && box.right <= width + 1);
      },
    );
  });

test("landing explains the product without console errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await expect(
    page.getByText("Make more of what’s in your kitchen."),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Choose ingredients" }),
  ).toBeVisible();

  expect(errors).toEqual([]);
});

test("selecting ingredients produces a ready idea with an outline, recipes and its basis", async ({
  page,
}) => {
  await openKitchen(page);
  await tile(page, "Potatoes").click();
  await tile(page, "Cabbage").click();

  const colcannon = card(page, "Colcannon");
  await expect(colcannon).toBeVisible();
  await expect(colcannon.getByText("Ready", { exact: true })).toBeVisible();
  await expect(colcannon.getByText("How it goes")).toBeVisible();
  await expect(
    colcannon.getByText("Established preparation").first(),
  ).toBeVisible();
  const recipe = colcannon.getByRole("link", {
    name: /America’s Test Kitchen/,
  });
  await expect(recipe).toHaveAttribute(
    "href",
    /^https:\/\/www\.americastestkitchen\.com\/recipes\//,
  );
  await expect(
    colcannon.getByRole("link", { name: /Colcannon · Wikipedia/ }),
  ).toBeVisible();
});

test("removing an ingredient updates the recommendation", async ({ page }) => {
  await openKitchen(page);
  await tile(page, "Potatoes").click();
  await tile(page, "Cabbage").click();
  await expect(
    card(page, "Colcannon").getByText("Ready", { exact: true }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Remove Cabbage" }).click();
  await expect(
    card(page, "Colcannon").getByText("Needs cabbage"),
  ).toBeVisible();
});

test("different combinations lead with different ideas", async ({ page }) => {
  await openKitchen(page);
  await tile(page, "Potatoes").click();
  await tile(page, "Cabbage").click();
  const first = page.locator("#ideas article").first();
  await expect(first).toHaveAccessibleName("Colcannon");

  await page.getByRole("button", { name: "Clear all" }).click();
  await tile(page, "Apples").click();
  await tile(page, "Kale").click();
  await tile(page, "Hazelnuts").click();
  await expect(first).toHaveAccessibleName("Kale, apple & hazelnut salad");
});

test("a missing ingredient can be added from the idea itself", async ({
  page,
}) => {
  await openKitchen(page);
  await tile(page, "Potatoes").click();
  const colcannon = card(page, "Colcannon");
  await colcannon.getByRole("button", { name: /Colcannon/ }).click();
  await colcannon.getByRole("button", { name: "+ Cabbage" }).click();
  await expect(colcannon.getByText("Ready", { exact: true })).toBeVisible();
});

test("adding one more ingredient from the suggestions makes an idea ready", async ({
  page,
}) => {
  await openKitchen(page);
  await tile(page, "Potatoes").click();
  const ready = page.getByText(/\d+ ready now/);
  const before = Number((await ready.textContent())?.match(/\d+/)?.[0]);

  await page
    .locator("#ideas")
    .getByRole("button", { name: /^Add / })
    .first()
    .click();
  await expect(page.getByText("Your ingredients · 2")).toBeVisible();
  await expect
    .poll(async () => Number((await ready.textContent())?.match(/\d+/)?.[0]))
    .toBeGreaterThan(before);
});

test("an idea can be copied as plain text", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await openKitchen(page);
  await tile(page, "Potatoes").click();
  await tile(page, "Cabbage").click();
  await card(page, "Colcannon")
    .getByRole("button", { name: "Copy idea" })
    .click();
  await expect(
    page.getByText("Copied to clipboard as plain text."),
  ).toBeVisible();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain("Colcannon (side · boil & mash)");
  expect(text).toContain("Full recipes with amounts and timings:");
});

test("quick-pickle cards follow the selected roots", async ({ page }) => {
  await openKitchen(page);
  await tile(page, "Carrots").click();
  await tile(page, "Dill").click();
  await expect(
    card(page, "Refrigerator pickled carrots with dill"),
  ).toBeVisible();
  await tile(page, "Beets").click();
  await expect(
    card(page, "Refrigerator pickled carrots and beets with dill"),
  ).toBeVisible();
});

test("switching state changes which ingredients are in season", async ({
  page,
}) => {
  await page.clock.install({ time: new Date("2026-01-15T12:00:00") });
  await openKitchen(page);
  await expect(tile(page, "Cranberries")).toHaveAccessibleName(
    "Cranberries, in season in Oregon in Jan",
  );
  await expect(tile(page, "Hazelnuts")).toContainText("Grown · Oregon");

  await page
    .getByRole("group", { name: "Seasons for" })
    .getByRole("button", { name: "Washington" })
    .first()
    .click();
  await expect(tile(page, "Cranberries")).toHaveAccessibleName("Cranberries");
  await expect(tile(page, "Hazelnuts")).toContainText(
    "Not listed for Washington",
  );
  await expect(tile(page, "Eggs")).toContainText("Year-round");
});

test("a season preview changes the landing ingredients and the starting points", async ({
  page,
}) => {
  await page.goto("/?season=autumn");
  const inSeason = page.getByRole("list", {
    name: /In season in Oregon in October/,
  });
  await expect(inSeason.getByRole("listitem")).toHaveCount(6);
  await expect(inSeason).toContainText("Chanterelles");
  const surface = await page.evaluate(() =>
    getComputedStyle(document.documentElement)
      .getPropertyValue("--season-glow-a")
      .trim(),
  );
  expect(surface).toBe("#f0a23a");

  await page.getByRole("button", { name: "Choose ingredients" }).click();
  await page
    .getByRole("button", { name: /Chanterelles, rice & onion/ })
    .click();
  await expect(page.getByText("Your ingredients · 3")).toBeVisible();
});

test("ingredients can be selected with the keyboard", async ({ page }) => {
  await openKitchen(page);
  await tile(page, "Potatoes").focus();
  await page.keyboard.press("Enter");
  await expect(tile(page, "Potatoes")).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Space");
  await expect(tile(page, "Potatoes")).toHaveAttribute("aria-pressed", "false");
});

test("mobile ingredient dialog shows seasons and foraging pages, and restores focus on Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await openKitchen(page);
  await nav(page, "Ingredients").click();
  const trigger = page.getByRole("button", {
    name: "Chanterelles. Open ingredient details.",
  });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog", { name: "Chanterelles" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("Picking on public land")).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: /Siuslaw National Forest/ }),
  ).toHaveAttribute("href", /fs\.usda\.gov/);
  await expect(dialog.getByRole("img", { name: /^Oregon: Aug/ })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("the seasons view shows a table for the chosen state", async ({
  page,
}) => {
  await openKitchen(page);
  await nav(page, "Seasons").click();
  await expect(
    page.getByRole("table", { name: /marked available in Oregon/ }),
  ).toBeVisible();
  await expect(page.getByRole("rowheader", { name: /Potatoes/ })).toBeVisible();
});

test("how the data works opens as a panel, keeps the selection and returns focus", async ({
  page,
}) => {
  await openKitchen(page);
  await tile(page, "Potatoes").click();

  const trigger = nav(page, "Sources");
  await trigger.click();
  const panel = page.getByRole("dialog", { name: "How the data works" });
  await expect(panel).toBeVisible();
  await expect(
    panel.getByRole("link", {
      name: /Washington Grown Produce Seasonality Charts/,
    }),
  ).toBeVisible();
  await expect(panel.getByText(/America’s Test Kitchen \(\d+\)/)).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.getByText("Your ingredients · 1")).toBeVisible();

  await page
    .locator("#ideas")
    .getByRole("button", { name: "How the data works" })
    .click();
  await expect(panel).toBeVisible();
  await panel.getByRole("button", { name: "Close how the data works" }).click();
  await expect(panel).toBeHidden();
});

test("main screens pass automated accessibility checks", async ({ page }) => {
  const check = async (label: string) => {
    // Let entry fades finish so colors are measured at full opacity.
    await page.waitForTimeout(1200);
    await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const violations = await page.evaluate(async () => {
      const axe = (window as unknown as { axe: typeof import("axe-core") }).axe;
      const results = await axe.run(document, {
        runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
      });
      return results.violations.map(
        (violation) => `${violation.id} (${violation.nodes.length})`,
      );
    });
    expect(violations, label).toEqual([]);
  };

  await page.goto("/");
  await check("landing");
  await page.getByRole("button", { name: "Choose ingredients" }).click();
  await tile(page, "Potatoes").click();
  await tile(page, "Cabbage").click();
  await check("kitchen with a selection");
  await nav(page, "Ingredients").click();
  await page
    .getByRole("button", { name: "Chanterelles. Open ingredient details." })
    .click();
  await check("ingredient details");
  await page.keyboard.press("Escape");
  await nav(page, "Seasons").click();
  await check("seasons");
  await nav(page, "Sources").click();
  await check("how the data works");
});

test("markets page lists places and the foraging pages for the chosen state", async ({
  page,
}) => {
  await openKitchen(page);
  await nav(page, "Markets").click();
  await expect(
    page.getByRole("heading", { name: "Markets", level: 2 }),
  ).toBeVisible();
  const places = page
    .getByRole("list", { name: "Places" })
    .getByRole("listitem");
  await expect.poll(() => places.count()).toBeGreaterThan(20);
  await expect(page.locator(".leaflet-container")).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Siuslaw National Forest/ }),
  ).toBeVisible();

  await page.getByRole("button", { name: /^Farmers markets/ }).click();
  const markets = await places.count();
  expect(markets).toBeGreaterThan(5);

  await page
    .getByRole("group", { name: "Seasons for" })
    .getByRole("button", { name: "Washington" })
    .first()
    .click();
  await expect(
    page.getByRole("link", { name: /Gifford Pinchot National Forest/ }),
  ).toBeVisible();
});

test("the layout fits narrow phones and small laptops", async ({ page }) => {
  for (const width of [320, 1024]) {
    await page.setViewportSize({ width, height: 760 });
    await openKitchen(page);
    await tile(page, "Potatoes").click();
    expect(await noPageOverflow(page), `kitchen at ${width}`).toBe(true);
    for (const view of ["Ingredients", "Seasons", "Markets"]) {
      await nav(page, view).click();
      await expect(page.getByRole("main", { name: view })).toBeVisible();
      await page.waitForTimeout(400);
      expect(await noPageOverflow(page), `${view} at ${width}`).toBe(true);
    }
  }
});

test("mobile workflow reaches ideas and never creates page-level overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await openKitchen(page);
  await tile(page, "Potatoes").click();
  await tile(page, "Cabbage").click();
  await page.getByRole("button", { name: /See ideas/ }).click();
  await expect(card(page, "Colcannon")).toBeInViewport();
  expect(await noPageOverflow(page)).toBe(true);

  for (const view of ["Ingredients", "Seasons", "Markets"]) {
    await nav(page, view).click();
    await expect(page.getByRole("main", { name: view })).toBeVisible();
    expect(await noPageOverflow(page)).toBe(true);
  }
});
