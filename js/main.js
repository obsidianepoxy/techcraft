/* main.js — the wiring: the bag, the counter, the buttons. */

import { SETS } from "./sets.js";
import { BrickScene } from "./scene.js";

const canvas = document.getElementById("stage");
const bagEl = document.getElementById("bag");
const setSelect = document.getElementById("set");
const titleEl = document.getElementById("set-name");
const blurbEl = document.getElementById("set-blurb");
const countEl = document.getElementById("count");
const barEl = document.getElementById("bar");
const resetBtn = document.getElementById("reset");
const doneEl = document.getElementById("done");
const nextSetBtn = document.getElementById("next-set");

const scene = new BrickScene(canvas);

let setIndex = 0;
let placed = 0;

for (const [i, s] of SETS.entries()) {
  const o = document.createElement("option");
  o.value = String(i);
  o.textContent = s.name;
  setSelect.append(o);
}

function loadSet(i) {
  setIndex = i;
  placed = 0;
  const set = SETS[i];
  setSelect.value = String(i);
  titleEl.textContent = set.name;
  blurbEl.textContent = set.blurb;
  scene.load(set);
  scene.highlight(set.parts[0]?.name ?? null);
  renderBag();
  doneEl.hidden = true;
}

function renderBag() {
  const set = SETS[setIndex];
  const total = set.parts.length;

  countEl.textContent = `${placed} / ${total}`;
  barEl.style.width = `${(placed / total) * 100}%`;

  bagEl.innerHTML = "";
  for (const [i, part] of set.parts.entries()) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "part";
    btn.disabled = i !== placed;
    btn.dataset.state = i < placed ? "done" : i === placed ? "next" : "later";
    btn.innerHTML =
      `<span class="part-name">${part.name}</span>` +
      `<span class="part-tag">${i < placed ? "✓" : i === placed ? "next" : ""}</span>`;
    btn.addEventListener("click", () => placeNext());
    li.append(btn);
    bagEl.append(li);
  }
}

function placeNext() {
  const set = SETS[setIndex];
  if (placed >= set.parts.length) return;
  const part = set.parts[placed];
  scene.place(part);
  placed++;
  scene.highlight(set.parts[placed]?.name ?? null);
  renderBag();

  if (placed >= set.parts.length) {
    doneEl.hidden = false;
    const next = SETS[(setIndex + 1) % SETS.length];
    nextSetBtn.textContent = `next: ${next.name}`;
  }
}

setSelect.addEventListener("change", () => loadSet(Number(setSelect.value)));
resetBtn.addEventListener("click", () => loadSet(setIndex));
nextSetBtn.addEventListener("click", () => loadSet((setIndex + 1) % SETS.length));

document.addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "Enter") {
    if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
    e.preventDefault();
    placeNext();
  }
});

loadSet(0);
