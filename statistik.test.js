import { test } from "node:test";
import assert from "node:assert/strict";
import { periodGranser, iPeriod, summera } from "./statistik.js";

test("perioder", () => {
  assert.deepEqual(periodGranser("forra_veckan", "2027-01-13"), ["2027-01-04", "2027-01-10"]);
  assert.deepEqual(periodGranser("forra_manaden", "2027-01-13"), ["2026-12-01", "2026-12-31"]);
  assert.equal(iPeriod([{ datum: "2027-01-01" }, { datum: "2026-01-01" }], periodGranser("senaste30", "2027-01-13")).length, 1);
});

test("poäng per spelare och grupp", () => {
  const m = [{ datum: "2027-01-01", resultat: [
    { namn: "Gul", poang: 5, spelare: ["A", "B"], poangPer: [5, 2] },
    { namn: "Blå", poang: 3, spelare: ["B"], poangPer: [1] }] }];
  assert.deepEqual(summera(m, "spelare"), [{ namn: "A", poang: 5, matcher: 1 }, { namn: "B", poang: 3, matcher: 1 }]);
  assert.deepEqual(summera(m, "grupp").map(r => [r.namn, r.poang]), [["Gul", 5], ["Blå", 3]]);
});
