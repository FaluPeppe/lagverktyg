import { test } from "node:test";
import assert from "node:assert/strict";
import { fordela } from "./lagindelning.js";

const spelare = Array.from({ length: 15 }, (_, i) => ({ id: i + 1, position: i < 2 ? "Målvakt" : i < 8 ? "Back" : "Anfall" }));
const storlekar = (lag, antal) => Array.from({ length: antal }, (_, i) => [...lag.values()].filter(v => v === i).length);
const vardeFn = (s) => s.position;

test("slump ger jämnstora lag", () => {
  for (let i = 0; i < 100; i++) assert.deepEqual(storlekar(fordela(spelare, 2), 2).sort(), [7, 8]);
});

test("samma position sprids ut", () => {
  for (let i = 0; i < 100; i++) {
    const lag = fordela(spelare, 2, { vardeFn });
    assert.notEqual(lag.get(1), lag.get(2));
  }
});

test("samma position hålls ihop", () => {
  for (let i = 0; i < 100; i++) {
    const lag = fordela(spelare, 2, { vardeFn, hallIhop: true });
    assert.equal(lag.get(1), lag.get(2));
  }
});
