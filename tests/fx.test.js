import test from "node:test";
import assert from "node:assert/strict";
import { ITEMS } from "../src/core/items.js";
import { FX_KINDS, burstSvg, fxKindFor } from "../src/ui/fx.js";
import { assertWellFormed } from "./support/svg.js";

test("every effect kind draws a well-formed burst", () => {
  for (const kind of FX_KINDS) {
    const svg = burstSvg(kind, 120.6, 80, 3);
    assertWellFormed(svg, assert, kind);
    assert.ok((svg.match(/fx-dot/g) || []).length >= 8);
  }
  assert.throws(() => burstSvg("rain", 0, 0));
});

test("bursts are deterministic for a seed and differ between seeds", () => {
  assert.equal(burstSvg("gold", 1, 1, 5), burstSvg("gold", 1, 1, 5));
  assert.notEqual(burstSvg("gold", 1, 1, 5), burstSvg("gold", 1, 1, 6));
});

test("every item type maps to a known effect", () => {
  for (const type of Object.keys(ITEMS)) assert.ok(FX_KINDS.includes(fxKindFor(type)), type);
});
