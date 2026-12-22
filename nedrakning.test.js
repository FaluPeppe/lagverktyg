import { test } from "node:test";
import assert from "node:assert/strict";
import { nyNedrakning, starta, pausa, tidKvar, gar, tidText } from "./nedrakning.js";

test("starta, pausa och fortsätt", () => {
  let t = starta(nyNedrakning(60000), 1000);
  assert.equal(tidKvar(t, 11000), 50000);
  t = pausa(t, 11000);
  assert.equal(tidKvar(t, 99000), 50000);
  t = starta(t, 100000);
  assert.equal(tidKvar(t, 110000), 40000);
  assert.equal(gar(t, 200000), false);
  assert.equal(tidKvar(starta(t, 200000), 200000), 60000);
});

test("tiden som text", () => {
  assert.equal(tidText(480000), "08:00");
  assert.equal(tidText(500), "00:01");
});
