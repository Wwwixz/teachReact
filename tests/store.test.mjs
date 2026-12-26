import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import filterProducts from "../src/utils/filterProducts.js";
import sortProducts from "../src/utils/sortProducts.js";
import { validateCheckout } from "../src/utils/validation.js";
const products = JSON.parse(
  fs.readFileSync(new URL("../src/data/products.json", import.meta.url)),
);
test("catalog combines category, brand, price, stock and search without mutating data", () => {
  const original = structuredClone(products);
  const result = filterProducts(products, {
    category: "Смартфоны",
    brand: "Apple",
    query: " IPHONE ",
    min: 70000,
    max: 80000,
    inStock: true,
  });
  assert.deepEqual(
    result.map((p) => p.id),
    [1],
  );
  assert.deepEqual(products, original);
  assert.equal(filterProducts(products, { min: 80000, max: 100 }).length, 0);
  assert.equal(filterProducts(products, { query: "does not exist" }).length, 0);
  assert.ok(
    filterProducts(products, { inStock: true }).every((p) => p.inStock),
  );
});
test("all sorting orders are correct and preserve source order", () => {
  const snapshot = products.map((p) => p.id);
  for (const [key, comparator] of Object.entries({
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    name: (a, b) => a.name.localeCompare(b.name, "ru"),
  })) {
    const sorted = sortProducts(products, key);
    assert.ok(
      sorted.every((p, i) => i === 0 || comparator(sorted[i - 1], p) <= 0),
    );
  }
  assert.deepEqual(
    products.map((p) => p.id),
    snapshot,
  );
});
test("checkout rejects blank and malformed input and accepts valid demo data", () => {
  assert.equal(
    Object.keys(
      validateCheckout({ name: " ", phone: "abc", email: "a@b", address: "x" }),
    ).length,
    4,
  );
  assert.deepEqual(
    validateCheckout({
      name: "Тест",
      phone: "+7 (999) 123-45-67",
      email: "demo@example.com",
      address: "Тестовый город, улица 1",
    }),
    {},
  );
  assert.ok(
    validateCheckout({
      name: "Тест",
      phone: "letters9991234567",
      email: "demo@example.com",
      address: "Тестовый город, улица 1",
    }).phone,
  );
});
test("each catalog product has a unique ID, local image, valid price and specifications", () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  products.forEach((product) => {
    assert.ok(product.price > 0);
    assert.ok(Object.keys(product.specifications).length > 0);
    assert.ok(
      fs.statSync(new URL("../public" + product.image, import.meta.url)).size >
        0,
    );
  });
});
