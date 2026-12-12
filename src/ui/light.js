// Lighting for the dig site, as SVG drawn over the backdrop and the items.
// Each region gets a lamp colour for its shafts, a depth fade that darkens the
// ground towards the bottom, and a vignette. Treasure gets a soft halo so gold
// and gems read as lit from within. All ids take a prefix, like the backdrops.

import { REGIONS } from "../core/regions.js";

const LIGHT = {
  bongmieu: { lamp: "#ffcf6b", dark: "#1a0b03", depth: 0.55, shafts: [[70, 0.5], [740, 0.3]] },
  taynguyen: { lamp: "#ffb27a", dark: "#2a0803", depth: 0.5, shafts: [[120, 0.4]] },
  halong: { lamp: "#bfeff0", dark: "#04181c", depth: 0.6, shafts: [[210, 0.45], [600, 0.35], [720, 0.25]] },
  sapa: { lamp: "#ffe3a8", dark: "#080502", depth: 0.65, shafts: [[400, 0.35]] },
};

export const LIGHT_IDS = Object.keys(LIGHT);

export function lightSvg(regionId, prefix = "st") {
  const l = LIGHT[regionId];
  if (!l) throw new Error(`No lighting for ${regionId}`);
  const id = (n) => `${prefix}-${regionId}-${n}`;
  const shafts = l.shafts.map(([x, a]) =>
    `<path d="M${x - 14} 152 L${x + 14} 152 L${x + 120} 600 L${x - 60} 600 Z" fill="url(#${id("shaft")})" opacity="${a}"/>`).join("");
  return `<defs>`
    + `<linearGradient id="${id("depth")}" x1="0" y1="0" x2="0" y2="1">`
    + `<stop offset="0" stop-color="${l.dark}" stop-opacity="0"/><stop offset="1" stop-color="${l.dark}" stop-opacity="${l.depth}"/></linearGradient>`
    + `<linearGradient id="${id("shaft")}" x1="0" y1="0" x2="0" y2="1">`
    + `<stop offset="0" stop-color="${l.lamp}" stop-opacity=".5"/><stop offset="1" stop-color="${l.lamp}" stop-opacity="0"/></linearGradient>`
    + `<filter id="${id("soft")}" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="14"/></filter>`
    + `<radialGradient id="${id("vig")}" cx=".5" cy=".42" r=".75">`
    + `<stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>`
    + `</defs>`
    + `<rect y="152" width="800" height="448" fill="url(#${id("depth")})"/>`
    + `<g style="mix-blend-mode:screen" filter="url(#${id("soft")})">${shafts}</g>`
    + `<rect width="800" height="600" fill="url(#${id("vig")})"/>`;
}

/** A radial halo, drawn under a treasure. `color` must be #rrggbb. */
export function haloSvg(r, color, prefix = "halo") {
  const id = `${prefix}-${color.slice(1)}`;
  return `<circle r="${(r * 2.1).toFixed(1)}" fill="url(#${id})" class="halo"/>`;
}

/** Shared halo gradients, defined once for the items layer. */
export function haloDefs(prefix = "halo") {
  return `<defs>${["#ffd34d", "#3ee09a", "#ff4d7a"].map((c) =>
    `<radialGradient id="${prefix}-${c.slice(1)}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/>`
    + `<stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("")}</defs>`;
}

export const REGION_LIGHT_COUNT = REGIONS.length;
