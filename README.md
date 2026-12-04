# dot-sky

A one-screen personal site. A blue sky of halftone dot clouds, a paper plane drawn in ASCII characters, an index you scroll through, and a "say hello" screen where the sky lifts over a field.

No framework, no build step, no dependencies. Plain HTML, CSS and ES modules.

## Run it

```sh
node scripts/serve.mjs
```

Then open http://127.0.0.1:4790/. Any static server works too.

## Make it yours

Every word, link and entry is in [`src/content.js`](src/content.js).

| To change | Edit |
| --- | --- |
| Name, tagline, email, status line | `site` |
| The index entries | `works` (add, remove, reorder) |
| An entry's icon | set `icon` to an image path, or change its letter `tile` |
| An entry's background | set `photo` to an image path, or change its four `backdrop` colours |
| The chat answers | `chat.questions` |
| The person card on the hello screen | `people` |
| Sky colours | `PALETTE` in `src/sky/sky.js` and the tokens in `styles/tokens.css` |
| The figure in the sky | `src/figure/plane.js` |

Lines marked `DRAFT` in `content.js` are stand-ins.

## How it works

- **Sky** (`src/sky/`): one WebGL2 fragment shader draws the gradient, the cloud dots and the figure. Clouds are drifting noise sampled on a 12px grid. The figure is rasterised to a 6px grid and each cell picks a character from `. : - = + * # @` by how much of the drawing covers it. Clouds keep clear of the figure and of any element marked `data-clear`.
- **Figure** (`src/figure/`): the plane is a set of horizontal rounded bars, sixteen frames, generated from a few points. The same bars make the logo, the loader and the favicon.
- **Index** (`src/state.js`, `src/input.js`): wheel, swipe, arrow keys, `j`/`k`, Home and End step through entries. Hovering a row goes there.
- **Hello screen** (`src/ui/hello.js`, `ground.js`, `chat.js`): the shader cuts the sky off at a ragged row of characters. The field underneath is painted on a canvas. The chat answers from a list and hands anything else to email.
- **Sound** (`src/sound/engine.js`): hover ticks, a sparkle on every switch, a whoosh into the hello screen and a quiet wind, all synthesised with Web Audio. Browsers only allow sound after a click or key press. The speaker button mutes it and the choice is remembered.

Honours `prefers-reduced-motion`. Falls back to a plain gradient without WebGL2.

## Check it

```sh
node scripts/check.mjs
```

Drives the real page in headless Chrome (needs Google Chrome installed) and checks the keys, scrolling, chat, sound and phone layout.

## Credits

The layout and motion follow [lio.studio](https://lio.studio) by Lio Studio, which is the design reference for this project. The code, the plane, the painted field, the sounds and the words here are original. Nothing was copied from their site.

Type is [Host Grotesk](https://fonts.google.com/specimen/Host+Grotesk), under the SIL Open Font License.
