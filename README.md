# brickworks

A small 3D brick puzzle. Pick the next piece from the bag, place it, finish the set.

**Play:** https://obsidianepoxy.github.io/bloom-run/

## What it is

Four sets — a little car, a tiny house, a robot, a rocket. Each one is a blueprint of parts
(boxes, plates, wheels, cones) with a position and a colour. Every part starts as a faint ghost in
the 3D view; the next one glows. Click it in the bag (or press space) and it snaps into place.

Drag the model to look around. The set is finished when the bag is empty.

## How it is put together

```
index.html      the page — no CDN, no framework
styles.css      one stylesheet
js/sets.js      the blueprints: colours + the four sets
js/scene.js     three.js: lights, floor, ghosts, bricks, the little pop
js/main.js      the bag, the counter, the buttons
vendor/         three.js r160 (module build), vendored
```

Nothing is fetched at runtime: no Tailwind, no Google Fonts, no Tone.js, no CDN script tags.
`vendor/three.module.min.js` is loaded through an import map.

## Adding a set

Add an entry to `SETS` in `js/sets.js`:

```js
{ id: "boat", name: "Boat", blurb: "Hull, mast, sail.", parts: [
  { name: "hull", type: "brick", x: 0, y: 0, z: 0, w: 4, h: 1, d: 2, color: "tan" },
  ...
] }
```

`y` is the bottom of the part; sizes are in studs. `type` is one of `brick`, `plate`, `wheel`,
`cone`, `slope`.

## License

MIT
