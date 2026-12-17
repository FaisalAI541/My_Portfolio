import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { pdf, person } from "../app/data";
test("home and themes", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Faisal");
  for (const href of [person.github, person.linkedin, person.x])
    await expect(page.locator('a[href="' + href + '"]').first()).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  for (const t of ["light", "dark"]) {
    await expect(page.locator("html")).toHaveClass(new RegExp(t));
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect
      .soft(
        violations.map((v) => [
          v.id,
          v.nodes[0].failureSummary,
          v.nodes[0].target,
        ]),
      )
      .toEqual([]);
    await page.getByLabel(t === "light" ? "Dark mode" : "Light mode").click();
    const next = t === "light" ? "dark" : "light";
    await expect(page.locator("html")).toHaveAttribute("data-theme", next);
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      next === "dark" ? "rgb(12, 16, 26)" : "rgb(249, 248, 244)",
    );

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", next);
  }
});
test("navigation and work", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByLabel("Toggle navigation").click();
  await page.locator("nav").getByText("Work").click();
  await page.getByText("Backend", { exact: true }).click();
  await expect(page.getByText("UrbanFix", { exact: true })).toHaveCount(0);
  await page.getByText("Case study").click();
  await expect(page.locator("h1")).toHaveText("BookIt");
  await page.goto("/work/urbanfix");
  await expect(page.locator("h1")).toHaveText("UrbanFix");
  expect((await page.goto("/missing"))?.status()).toBe(404);
});
test("contact and pdf", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Copy email").click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe(person.email);
  await page.goto("/resume");
  await expect(page.locator("iframe")).toHaveAttribute("src", pdf);
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByText("Download résumé").click(),
  ]);
  expect(
    readFileSync(await download.path()).equals(readFileSync("public" + pdf)),
  ).toBeTruthy();
});
test("UPI", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Coffee break" }).click();
  await expect(page).toHaveURL(/#coffee$/);
  await page.getByText("Buy me a coffee").click();
  await page.getByText("₹300", { exact: true }).click();
  await expect(page.getByText("Three coffees. I am the bug.")).toBeVisible();
  await page.getByText("₹200", { exact: true }).click();
  await expect(page.locator(".qr svg")).toBeVisible();
  await expect(page.getByText("Pay using UPI")).toHaveAttribute(
    "href",
    /am=200.00/,
  );
  await page.getByText("Custom", { exact: true }).click();
  await page.locator("input").fill("-5");
  await expect(page.locator("dialog [role=alert]")).toBeVisible();
  await page.locator("input").fill("25.75");
  await expect(page.getByText("Pay using UPI")).toHaveAttribute(
    "href",
    /am=25.75/,
  );
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toBeHidden();
});
test("responsive pages", async ({ page }) => {
  for (const route of [
    "/",
    "/about",
    "/work",
    "/work/bookit",
    "/work/urbanfix",
    "/contact",
    "/resume",
  ]) {
    await page.goto(route);
    for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      expect
        .soft(
          await page.evaluate(() => document.documentElement.scrollWidth),
          route + width,
        )
        .toBeLessThanOrEqual(width);
    }
  }
});
