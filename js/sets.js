/* sets.js — the blueprints.
 *
 * Every set is a list of parts. A part is a box (w x h x d, in studs) sitting at
 * x, y, z. y is the bottom of the part, so a part placed on the ground has y = 0.
 * type only changes how the shape is drawn: brick, plate, wheel, cone, slope.
 */

export const COLORS = {
  red: 0xd52b1e,
  orange: 0xf97316,
  yellow: 0xf5c518,
  green: 0x2e9e4f,
  blue: 0x2f6fd0,
  cyan: 0x22d3ee,
  white: 0xf2f3f5,
  grey: 0x8b929c,
  dark: 0x2b3038,
  black: 0x15181d,
  tan: 0xd9b382,
};

export const SETS = [
  {
    id: "car",
    name: "Little car",
    blurb: "Chassis, cabin, four wheels.",
    parts: [
      { name: "chassis", type: "plate", x: 0, y: 0.6, z: 0, w: 6, h: 0.4, d: 3, color: "blue" },
      { name: "rear bumper", type: "brick", x: -3, y: 1, z: 0, w: 1, h: 1, d: 3, color: "dark" },
      { name: "front bumper", type: "brick", x: 3, y: 1, z: 0, w: 1, h: 1, d: 3, color: "dark" },
      { name: "cabin", type: "brick", x: 0.5, y: 1, z: 0, w: 3, h: 1.4, d: 2.4, color: "red" },
      { name: "roof", type: "plate", x: 0.5, y: 2.4, z: 0, w: 3, h: 0.4, d: 2.4, color: "white" },
      { name: "wheel rear left", type: "wheel", x: -2, y: 0.55, z: 1.6, w: 1.2, h: 1.1, d: 0.6, color: "black" },
      { name: "wheel rear right", type: "wheel", x: -2, y: 0.55, z: -1.6, w: 1.2, h: 1.1, d: 0.6, color: "black" },
      { name: "wheel front left", type: "wheel", x: 2, y: 0.55, z: 1.6, w: 1.2, h: 1.1, d: 0.6, color: "black" },
      { name: "wheel front right", type: "wheel", x: 2, y: 0.55, z: -1.6, w: 1.2, h: 1.1, d: 0.6, color: "black" },
      { name: "headlight left", type: "plate", x: 3, y: 1.4, z: 0.9, w: 0.3, h: 0.3, d: 0.5, color: "yellow" },
      { name: "headlight right", type: "plate", x: 3, y: 1.4, z: -0.9, w: 0.3, h: 0.3, d: 0.5, color: "yellow" },
    ],
  },
  {
    id: "house",
    name: "Tiny house",
    blurb: "Walls, a roof, a door and a chimney.",
    parts: [
      { name: "floor", type: "plate", x: 0, y: 0, z: 0, w: 5, h: 0.4, d: 4, color: "tan" },
      { name: "back wall", type: "brick", x: 0, y: 0.4, z: -1.5, w: 5, h: 2.4, d: 0.8, color: "white" },
      { name: "left wall", type: "brick", x: -2.1, y: 0.4, z: 0, w: 0.8, h: 2.4, d: 3, color: "white" },
      { name: "right wall", type: "brick", x: 2.1, y: 0.4, z: 0, w: 0.8, h: 2.4, d: 3, color: "white" },
      { name: "front wall left", type: "brick", x: -1.6, y: 0.4, z: 1.5, w: 1.8, h: 2.4, d: 0.8, color: "white" },
      { name: "front wall right", type: "brick", x: 1.7, y: 0.4, z: 1.5, w: 1.6, h: 2.4, d: 0.8, color: "white" },
      { name: "door", type: "brick", x: 0.1, y: 0.4, z: 1.5, w: 1.2, h: 1.8, d: 0.5, color: "orange" },
      { name: "roof left", type: "slope", x: -1.3, y: 2.8, z: 0, w: 2.8, h: 1.4, d: 4.4, color: "red" },
      { name: "roof right", type: "slope", x: 1.3, y: 2.8, z: 0, w: 2.8, h: 1.4, d: 4.4, color: "red" },
      { name: "chimney", type: "brick", x: 1.4, y: 4.2, z: -1, w: 0.8, h: 1.4, d: 0.8, color: "grey" },
      { name: "window left", type: "plate", x: -1.6, y: 1.8, z: 1.95, w: 1.1, h: 0.9, d: 0.2, color: "blue" },
      { name: "window right", type: "plate", x: 1.7, y: 1.8, z: 1.95, w: 1.1, h: 0.9, d: 0.2, color: "blue" },
    ],
  },
  {
    id: "robot",
    name: "Robot",
    blurb: "Legs, a body, a head and an antenna.",
    parts: [
      { name: "foot left", type: "plate", x: -0.9, y: 0, z: 0, w: 1.4, h: 0.5, d: 2, color: "dark" },
      { name: "foot right", type: "plate", x: 0.9, y: 0, z: 0, w: 1.4, h: 0.5, d: 2, color: "dark" },
      { name: "leg left", type: "brick", x: -0.9, y: 0.5, z: 0, w: 1, h: 1.6, d: 1, color: "grey" },
      { name: "leg right", type: "brick", x: 0.9, y: 0.5, z: 0, w: 1, h: 1.6, d: 1, color: "grey" },
      { name: "body", type: "brick", x: 0, y: 2.1, z: 0, w: 3, h: 2.2, d: 2, color: "blue" },
      { name: "chest light", type: "plate", x: 0, y: 3.1, z: 1.05, w: 1, h: 0.8, d: 0.2, color: "yellow" },
      { name: "arm left", type: "brick", x: -2, y: 2.1, z: 0, w: 0.8, h: 1.8, d: 0.8, color: "grey" },
      { name: "arm right", type: "brick", x: 2, y: 2.1, z: 0, w: 0.8, h: 1.8, d: 0.8, color: "grey" },
      { name: "head", type: "brick", x: 0, y: 4.3, z: 0, w: 2, h: 1.4, d: 1.6, color: "white" },
      { name: "eye left", type: "plate", x: -0.5, y: 4.9, z: 0.85, w: 0.4, h: 0.4, d: 0.2, color: "cyan" },
      { name: "eye right", type: "plate", x: 0.5, y: 4.9, z: 0.85, w: 0.4, h: 0.4, d: 0.2, color: "cyan" },
      { name: "antenna", type: "cone", x: 0, y: 5.7, z: 0, w: 0.5, h: 1.2, d: 0.5, color: "red" },
    ],
  },
  {
    id: "rocket",
    name: "Rocket",
    blurb: "A stack of stages, three fins and a nose cone.",
    parts: [
      { name: "pad", type: "plate", x: 0, y: 0, z: 0, w: 3, h: 0.4, d: 3, color: "dark" },
      { name: "booster", type: "brick", x: 0, y: 0.4, z: 0, w: 2, h: 2.4, d: 2, color: "white" },
      { name: "stage two", type: "brick", x: 0, y: 2.8, z: 0, w: 1.6, h: 2, d: 1.6, color: "grey" },
      { name: "stage three", type: "brick", x: 0, y: 4.8, z: 0, w: 1.2, h: 1.4, d: 1.2, color: "white" },
      { name: "nose cone", type: "cone", x: 0, y: 6.2, z: 0, w: 1.2, h: 1.8, d: 1.2, color: "red" },
      { name: "fin left", type: "slope", x: -1.2, y: 0.4, z: 0, w: 0.5, h: 1.6, d: 1.2, color: "red" },
      { name: "fin right", type: "slope", x: 1.2, y: 0.4, z: 0, w: 0.5, h: 1.6, d: 1.2, color: "red" },
      { name: "fin back", type: "slope", x: 0, y: 0.4, z: -1.2, w: 1.2, h: 1.6, d: 0.5, color: "red" },
      { name: "window", type: "plate", x: 0, y: 3.6, z: 0.85, w: 0.7, h: 0.7, d: 0.2, color: "blue" },
      { name: "band", type: "plate", x: 0, y: 2.6, z: 0, w: 2.1, h: 0.3, d: 2.1, color: "yellow" },
    ],
  },
];
