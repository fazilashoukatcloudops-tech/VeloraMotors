const { test } = require("node:test");
const assert = require("node:assert/strict");

test("sanity: seed returns 36 cars", () => {
  const seed = require("../seed");
  assert.equal(seed.length, 36);
  assert.ok(seed[0].slug && seed[0].brand && seed[0].model);
  assert.ok(seed.find((c) => c.slug === "chiron-pur-sport"));
});

test("sanity: every car has required fields", () => {
  const seed = require("../seed");
  for (const c of seed) {
    assert.ok(c.slug, "missing slug");
    assert.ok(c.brand, "missing brand");
    assert.ok(c.model, "missing model");
    assert.ok(typeof c.price === "number" && c.price > 0, "price must be positive number");
  }
});
