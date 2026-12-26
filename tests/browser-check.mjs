import { chromium } from "playwright";
import assert from "node:assert/strict";
import { expect } from "@playwright/test";
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH || undefined,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const base = process.env.TEST_BASE_URL || "http://127.0.0.1:5173";
try {
  await page.goto(base);
  await page.getByRole("heading", { name: "Популярное сейчас" }).waitFor();
  await page.screenshot({ path: "tests/home-desktop.png", fullPage: true });
  await page.goto(base + "/catalog");
  await expect(page.locator(".product-card")).toHaveCount(10);
  await page.locator(".product-card img").evaluateAll((images) =>
    images.forEach((image) => {
      image.loading = "eager";
    }),
  );
  await expect
    .poll(() =>
      page
        .locator(".product-card img")
        .evaluateAll(
          (images) =>
            images.length === 10 &&
            images.every((image) => image.complete && image.naturalWidth > 0),
        ),
    )
    .toBe(true);
  await page.getByLabel("Бренд", { exact: true }).selectOption("Samsung");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("link", { name: "Сбросить все фильтры" }).click();
  await page.getByLabel("Минимальная цена").fill("70000");
  await page.getByLabel("Максимальная цена").fill("80000");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("link", { name: "Сбросить все фильтры" }).click();
  await page
    .getByRole("textbox", { name: "Поиск по названию и бренду" })
    .fill("Samsung");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("link", { name: "Сбросить все фильтры" }).click();
  await expect(page.locator(".product-card")).toHaveCount(10);
  await page
    .getByRole("button", { name: "В избранное: iPhone 16", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Добавить в корзину: iPhone 16", exact: true })
    .click();
  await page.reload();
  await page.getByRole("link", { name: "Корзина: 1", exact: true }).waitFor();
  await page.goto(base + "/favorites");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Убрать из избранного: iPhone 16" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Здесь будет то, что нравится" }),
  ).toBeVisible();
  await page.goto(base + "/cart");
  await page.setViewportSize({ width: 375, height: 850 });
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    "Mobile cart overflow",
  );
  await page.screenshot({ path: "tests/cart-mobile.png", fullPage: true });
  await page
    .getByRole("button", { name: "Увеличить количество: iPhone 16" })
    .click();
  assert.equal(await page.locator("output").textContent(), "2");
  assert.match(await page.locator(".summary-total").textContent(), /159.980/);
  await page
    .getByRole("button", { name: "Уменьшить количество: iPhone 16" })
    .click();
  await page.getByRole("link", { name: "Оформить заказ", exact: true }).click();
  await page.getByRole("button", { name: "Подтвердить демозаказ" }).click();
  assert.equal(await page.locator("[aria-invalid=true]").count(), 4);
  await page.getByLabel("Ваше имя").fill("Тестовый покупатель");
  await page.getByLabel("Телефон", { exact: true }).fill("+7 999 123-45-67");
  await page.getByLabel("Email", { exact: true }).fill("demo@example.com");
  await page.getByLabel("Адрес доставки").fill("Тестовый город, улица 1");
  await page.getByRole("button", { name: "Подтвердить демозаказ" }).click();
  await page.getByRole("heading", { name: "Всё получилось!" }).waitFor();
  assert.equal(
    await page.evaluate(() => localStorage.getItem("nova.cart")),
    "[]",
  );
  assert.ok(
    !(await page.evaluate(() => JSON.stringify(localStorage))).includes(
      "demo@example.com",
    ),
  );
  await page.goto(base + "/product/999");
  await page
    .getByRole("heading", { name: "Кажется, здесь ничего нет" })
    .waitFor();
  await page.goto(base + "/product/7");
  assert.ok(
    await page
      .getByRole("button", { name: "Ожидаем поступления" })
      .isDisabled(),
  );
  await page.goto(base + "/catalog");
  await page.evaluate(() => localStorage.setItem("nova.cart", '{"bad":true}'));
  await page.reload();
  await page.getByRole("link", { name: "Корзина: 0", exact: true }).waitFor();
  await page.evaluate(() =>
    localStorage.setItem("nova.favorites", "broken json"),
  );
  await page.reload();
  await page.getByRole("link", { name: "Избранное: 0", exact: true }).waitFor();
  await page
    .getByRole("button", { name: "Добавить в корзину: iPhone 16", exact: true })
    .click();
  await page.goto(base + "/cart");
  await page.getByRole("button", { name: "Удалить: iPhone 16" }).click();
  await expect(
    page.getByRole("heading", { name: "В корзине пока пусто" }),
  ).toBeVisible();
  await page.route("**/images/products/iphone-16.webp", (route) =>
    route.abort(),
  );
  await page.goto(base + "/product/1");
  await expect(
    page.getByRole("img", { name: "Фото недоступно: iPhone 16" }),
  ).toBeVisible();
  await page.unroute("**/images/products/iphone-16.webp");
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/catalog",
      "/catalog/Смартфоны",
      "/product/1",
      "/cart",
      "/favorites",
      "/checkout",
      "/about",
      "/missing",
    ]) {
      await page.goto(base + route);
      await page.locator("main").waitFor();
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "Overflow at " + width + " " + route,
      );
    }
  }
  await page.setViewportSize({ width: 375, height: 850 });
  await page.goto(base);
  await page.screenshot({ path: "tests/home-mobile.png", fullPage: true });
  await page.getByRole("button", { name: "Открыть меню" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Каталог", exact: true })
    .click();
  await page.screenshot({ path: "tests/catalog-mobile.png", fullPage: true });
  assert.deepEqual(errors, []);
  console.log(
    "PASS: images and failure fallback, filters, search, favorites and cart removal, persistence, totals, validation, checkout, stock, malformed storage, 27 responsive routes, mobile navigation; no runtime errors",
  );
} finally {
  await browser.close();
}
