import { test, expect } from "./fixtures";
import AxeBuilder from "@axe-core/playwright";
import catalogue from "../../app/_data/catalogue.json" with { type: "json" };

test("homepage menu exposes every service with the exact price and booking choice", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator(".lw-hero").getByRole("link", { name: "Browse treatments & prices" }).click();
  await expect(page).toHaveURL(/#treatment-menu$/);
  const menu = page.locator("#treatment-menu");
  for (const summary of await menu.locator("summary").all()) await summary.click();
  const services = catalogue.filter((item) => item.kind === "service");
  await expect(menu.locator("li")).toHaveCount(services.length);
  for (const item of services) {
    const row = menu.locator("li").filter({ has: page.getByRole("heading", { name: item.name, exact: true }) });
    await expect(row).toContainText(`${item.minutes} min · $${item.price}`);
    await expect(row.getByRole("link")).toHaveAttribute("href", item.available ? item.url : "/contact");
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  const results = await new AxeBuilder({ page }).include("#treatment-menu").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations).toEqual([]);
});

test("keyboard visitor expands a category and books the chosen appointment", async ({ page }) => {
  const offer = catalogue.find((item) => item.code === "LWC002")!;
  let destination = "";
  await page.route("https://booking.lymphandwellness.com.au/**", async (route) => {
    destination = route.request().url();
    await route.fulfill({ contentType: "text/html", body: "<h1>Selected appointment received</h1>" });
  });
  await page.goto("/");
  const category = page.locator("#treatment-menu details").first();
  await category.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(category).toHaveAttribute("open", "");
  await expect(category.locator("summary")).toBeFocused();
  const booking = category.getByRole("link", { name: `Choose a time — ${offer.name}`, exact: true });
  await booking.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Selected appointment received" })).toBeVisible();
  expect(destination).toBe(offer.url);
});

test("mobile membership action stays clear of the floating booking button", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile booking bar only");
  await page.goto("/");
  const action = page.getByRole("link", { name: "Find your membership", exact: true });
  await action.scrollIntoViewIfNeeded();
  await expect(action).toBeInViewport();
  await expect(page.locator(".mobile-sticky-book")).toHaveAttribute("aria-hidden", "true");
  await action.click();
  await expect(page).toHaveURL(/\/memberships$/);
});
