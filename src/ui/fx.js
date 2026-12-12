// Small bursts for the dig: gold sparks when a find reaches the basket, grit
// when the hook bites into rock, a red flash for a sting. Pure strings, so they
// can be tested; the page drops them into #floaters and they remove themselves.
// Each particle flies along its own --dx/--dy using the CSS keyframes in styles.css.

import { jitter } from "./rand.js";

const KINDS = {
  gold: { colors: ["#ffd34d", "#fff2b0", "#f2bf3a"], n: 12, reach: 54, ring: "#ffe38a" },
  jade: { colors: ["#3ee09a", "#c9ffe6", "#2fae74"], n: 10, reach: 48, ring: "#a6ffd5" },
  ruby: { colors: ["#ff4d7a", "#ffd0dc", "#d82a55"], n: 10, reach: 48, ring: "#ffb3c6" },
  grit: { colors: ["#c9a46a", "#8b6a3c", "#e6cf9f"], n: 8, reach: 30, ring: "#d9bd86" },
  goal: { colors: ["#ffd34d", "#fff2b0", "#f2bf3a", "#ffe38a"], n: 30, reach: 150, ring: "#fff2b0" },
  sting: { colors: ["#ff6b5a", "#ffb199", "#d32f2f"], n: 9, reach: 40, ring: "#ff8f80" },
};

export const FX_KINDS = Object.keys(KINDS);

/** The effect kind for an item type. */
export function fxKindFor(type) {
  if (type.startsWith("gold")) return "gold";
  if (type === "jade" || type === "ruby") return type;
  if (type === "hive") return "sting";
  return "grit";
}

export function burstSvg(kind, x, y, seed = 1) {
  const k = KINDS[kind];
  if (!k) throw new Error(`No effect ${kind}`);
  const dots = Array.from({ length: k.n }, (_, i) => {
    const a = (i / k.n) * Math.PI * 2 + jitter(i, seed) * 0.8;
    const d = k.reach * (0.55 + jitter(i + 30, seed) * 0.6);
    const r = 2 + jitter(i + 60, seed) * 3.2;
    const c = k.colors[i % k.colors.length];
    return `<circle r="${r.toFixed(1)}" fill="${c}" class="fx-dot" style="--dx:${(Math.cos(a) * d).toFixed(1)}px;--dy:${(Math.sin(a) * d - 8).toFixed(1)}px"/>`;
  }).join("");
  return `<g class="fx" transform="translate(${Math.round(x)} ${Math.round(y)})">`
    + `<circle r="10" fill="none" stroke="${k.ring}" stroke-width="3" class="fx-ring"/>${dots}</g>`;
}
