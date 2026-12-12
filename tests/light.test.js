import test from "node:test";
import assert from "node:assert/strict";
import { REGIONS } from "../src/core/regions.js";
import { LIGHT_IDS, haloDefs, haloSvg, lightSvg } from "../src/ui/light.js";
import { assertWellFormed, idsIn } from "./support/svg.js";

test("every region has lighting, with prefixed ids and gradients that resolve", () => {
  assert.deepEqual([...LIGHT_IDS].sort(), REGIONS.map((r) => r.id).sort());
  for (const r of REGIONS) {
    const svg = lightSvg(r.id, "st");
    assertWellFormed(svg, assert, `${r.id} light`);
    const ids = idsIn(svg);
    assert.equal(new Set(ids).size, ids.length);
    for (const id of ids) assert.ok(id.startsWith(`st-${r.id}-`));
    for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(ref), `${ref} points nowhere`);
  }
  assert.throws(() => lightSvg("atlantis"));
});

test("a treasure halo points at a gradient that haloDefs defines", () => {
  const defs = haloDefs();
  assertWellFormed(defs, assert, "halo defs");
  for (const color of ["#ffd34d", "#3ee09a", "#ff4d7a"]) {
    const halo = haloSvg(20, color);
    assertWellFormed(halo, assert, "halo");
    const ref = halo.match(/url\(#([^)]+)\)/)[1];
    assert.ok(idsIn(defs).includes(ref));
  }
});
