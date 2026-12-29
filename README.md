# bloom run

A tiny 3D arcade game: fly a glowing ship through the rings, miss one and you lose a life.
three.js draws it, `UnrealBloomPass` makes it glow.

**Play:** https://obsidianepoxy.github.io/bloom-run/

## Controls

- **← →** or **A D** to steer
- on a phone, drag anywhere on the screen
- **space** / **enter** to start, or the button

## What's in it

- a neon ring course that speeds up as you go — three lives, score, best score kept in localStorage
- the whole postprocessing chain is vendored: `EffectComposer`, `RenderPass`, `UnrealBloomPass` and
  the two shaders they need, next to `three.module.min.js` in `vendor/`
- no CDN, no build step, no dependencies to install — open `index.html`

## How it works

`game.js` is the whole game: a ship (an octahedron), a pool of torus rings that fly toward the
camera, a collision check when a ring crosses z = 0, and a `requestAnimationFrame` loop with a
clamped delta time. The bloom pass is the only post effect.

## Files

```
index.html   the page and the HUD
game.js      the game
vendor/      three.js r160 + the postprocessing files it uses
```

## License

MIT
