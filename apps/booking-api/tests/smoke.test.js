const { test } = require("node:test");
const assert = require("node:assert/strict");

test("sanity: crypto reference format", () => {
  const crypto = require("node:crypto");
  const ref = "VEL-" + crypto.randomBytes(4).toString("hex").toUpperCase();
  assert.match(ref, /^VEL-[0-9A-F]{8}$/);
});

test("sanity: env defaults", () => {
  assert.ok(process.version.startsWith("v"));
});
