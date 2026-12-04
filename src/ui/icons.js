// Small icons: entry tiles in the index, glyph tiles, the speaker, arrows.
import { createFigure } from "../figure/logo.js";
import { el, svg } from "./dom.js";

const TILE_PIXELS = 192;

// A letter on a coloured rounded square, as a data URL. Stands in until a real icon is set.
export function tileImage(tile) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = TILE_PIXELS;
  const context = canvas.getContext("2d");
  if (!context) return "";
  context.fillStyle = tile.background;
  context.fillRect(0, 0, TILE_PIXELS, TILE_PIXELS);
  // A soft highlight, so the tile has some tone for the character version to pick up.
  const glow = context.createRadialGradient(TILE_PIXELS * 0.3, TILE_PIXELS * 0.2, 0, TILE_PIXELS * 0.3, TILE_PIXELS * 0.2, TILE_PIXELS);
  glow.addColorStop(0, "rgb(255 255 255 / 0.28)");
  glow.addColorStop(1, "rgb(255 255 255 / 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, TILE_PIXELS, TILE_PIXELS);
  context.fillStyle = tile.foreground;
  context.font = `600 ${TILE_PIXELS * 0.62}px "Host Grotesk", ui-sans-serif, system-ui, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(tile.letter, TILE_PIXELS / 2, TILE_PIXELS * 0.54);
  return canvas.toDataURL("image/png");
}

const HELLO_PATH =
  "M3 3.5h10A1.5 1.5 0 0 1 14.5 5v5a1.5 1.5 0 0 1-1.5 1.5H7.3l-2.8 2.3v-2.3H3A1.5 1.5 0 0 1 1.5 10V5A1.5 1.5 0 0 1 3 3.5z";

// The frosted square used for entries that have no app icon (About, Say hello).
export function glyphTile(name, { round = false, size = 18 } = {}) {
  const tile = el("span", {
    class: `glyph-tile${round ? " glyph-tile--round" : ""}`,
    "aria-hidden": "true",
    style: { width: `${size}px`, height: `${size}px` },
  });
  if (name === "figure") {
    const figure = createFigure();
    figure.element.setAttribute("width", String(size * 0.8));
    tile.append(figure.element);
  } else {
    tile.append(
      svg("svg", { width: size * 0.72, height: size * 0.72, viewBox: "0 0 16 16", fill: "currentColor" }, [
        svg("path", { d: HELLO_PATH }),
      ]),
    );
  }
  return tile;
}

// The icon shown beside an entry: its image, its glyph tile, or the plane itself for home.
export function entryIcon(entry, size = 18) {
  if (entry.iconUrl) {
    return el("img", {
      class: "entry-icon",
      src: entry.iconUrl,
      alt: "",
      width: size,
      height: size,
      decoding: "async",
      style: { width: `${size}px`, height: `${size}px`, borderRadius: `${Math.round(size * 0.28)}px` },
    });
  }
  if (entry.glyph) return glyphTile(entry.glyph, { size });
  const holder = el("span", { class: "entry-figure", style: { width: `${size}px` } });
  holder.append(createFigure().element);
  return holder;
}

export function speakerIcons() {
  const body = () => svg("path", { d: "M2.5 6.2h2.3L8 3.4v9.2L4.8 9.8H2.5z", fill: "currentColor" });
  const stroke = (d) =>
    svg("path", { d, stroke: "currentColor", "stroke-width": "1.3", "stroke-linecap": "round" });
  const icon = (name, extra) =>
    svg("svg", { class: "icon-swap__icon", "data-icon": name, width: 14, height: 14, viewBox: "0 0 16 16", fill: "none" }, [
      body(),
      extra,
    ]);
  return [
    icon("a", stroke("M10.7 5.8a3.2 3.2 0 0 1 0 4.4M12.5 4.1a5.6 5.6 0 0 1 0 7.8")),
    icon("b", stroke("m10.6 6.1 2.9 3.8m0-3.8-2.9 3.8")),
  ];
}

export function sendIcon() {
  return svg("svg", { width: 12, height: 12, viewBox: "0 0 14 14", fill: "none", "aria-hidden": "true" }, [
    svg("path", {
      d: "M7 11.4V2.8M3.2 6.4 7 2.6l3.8 3.8",
      stroke: "currentColor",
      "stroke-width": "1.7",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }),
  ]);
}
