import assert from "node:assert/strict";
import { test } from "node:test";
import { newYearAt } from "../src/scripts/newYear.ts";

const start = "2026-12-31T10:00:00Z";
const end = "2027-01-01T12:00:00Z";

for (const [instant, year, next] of [
  ["2026-12-31T09:59:59.999Z", null, start],
  [start, 2027, end],
  ["2027-01-01T00:00:00Z", 2027, end],
  ["2027-01-01T11:59:59.999Z", 2027, end],
  [end, null, "2027-12-31T10:00:00Z"],
  ["2028-02-29T12:00:00Z", null, "2028-12-31T10:00:00Z"],
  ["2028-12-31T23:00:00Z", 2029, "2029-01-01T12:00:00Z"],
]) {
  test(`worldwide New Year at ${instant}`, () => {
    assert.deepEqual(newYearAt(new Date(instant)), {
      year,
      nextChange: Date.parse(next),
    });
  });
}
