import { test } from "node:test";
import assert from "node:assert/strict";
import { stegLista, totalTid, lage } from "./intervall.js";

const pass = { block: [{ typ: "lop", sekunder: 15 }, { typ: "vila", sekunder: 10 }], varv: 3 };

test("sista vilan utgår", () => {
  assert.equal(totalTid(stegLista(pass)), 65000);
  assert.equal(totalTid(stegLista({ ...pass, hoppaSistaVila: false })), 75000);
});

test("läget räknas ur förfluten tid", () => {
  const steg = stegLista(pass);
  assert.deepEqual([lage(steg, 0).steg.typ, lage(steg, 0).kvar], ["lop", 15000]);
  assert.deepEqual([lage(steg, 15000).steg.typ, lage(steg, 15000).kvar], ["vila", 10000]);
  assert.equal(lage(steg, 30000).steg.varv, 2);
  assert.equal(lage(steg, 65000).klar, true);
});
