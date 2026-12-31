/**
 * @license
 * Copyright (c) 2022 Jozef Steinhübl
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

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
