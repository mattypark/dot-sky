// Writes assets/images/favicon.svg from the plane's first frame.
// Run from the project root: node scripts/make-favicon.mjs
import { writeFileSync } from "node:fs";
import { FIGURE, FIGURE_LEVELS, FRAMES, barsPath } from "../src/figure/plane.js";

const SIZE = 64;
const MARGIN = 9;
const scale = (SIZE - MARGIN * 2) / FIGURE.width;
const offsetY = (SIZE - FIGURE.height * scale) / 2;

const paths = FIGURE_LEVELS.map((level) => {
  const d = barsPath(FRAMES[0], level);
  return d ? `    <path fill-opacity="${level}" d="${d}" />` : "";
})
  .filter(Boolean)
  .join("\n");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0f56bd" />
      <stop offset="1" stop-color="#5a9de4" />
    </linearGradient>
  </defs>
  <rect width="${SIZE}" height="${SIZE}" rx="14" fill="url(#sky)" />
  <g fill="#fffdf5" transform="translate(${MARGIN} ${offsetY.toFixed(2)}) scale(${scale.toFixed(4)})">
${paths}
  </g>
</svg>
`;

writeFileSync(new URL("../assets/images/favicon.svg", import.meta.url), svg);
console.log("Wrote assets/images/favicon.svg");
