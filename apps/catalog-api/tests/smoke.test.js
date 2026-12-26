const { test } = require('node:test');
const assert = require('node:assert/strict');

test('sanity: 2 + 2 = 4', () => {
  assert.equal(2 + 2, 4);
});
