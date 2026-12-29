/* bloom run — a tiny 3D arcade game.
 *
 * Fly a glowing ship through the rings. three.js renders it, UnrealBloomPass
 * makes it glow. Vendored, no CDN, works offline.
 */

import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

const canvas = document.getElementById("scene");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const bestEl = document.getElementById("best");
const overlay = document.getElementById("overlay");
const titleEl = document.getElementById("title");
const blurbEl = document.getElementById("blurb");
const finalEl = document.getElementById("final");
const startBtn = document.getElementById("start");

const CYAN = 0x00e5ff;
const PINK = 0xff2bd6;
const GREEN = 0x7dff6b;
const MAX_LIVES = 3;

let state = "ready";          // ready | playing | over
let score = 0;
let lives = MAX_LIVES;
let speed = 16;
let elapsed = 0;
let spawnTimer = 0;
let best = 0;

try { best = parseInt(localStorage.getItem("bloomrun.best") || "0", 10) || 0; } catch (e) { best = 0; }
bestEl.textContent = String(best);

/* ---------- renderer ---------- */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x03050a);
scene.fog = new THREE.Fog(0x03050a, 30, 78);

const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(0, 2.1, 6.5);
camera.lookAt(0, 1.1, -12);

/* ---------- the world ---------- */
const grid = new THREE.GridHelper(120, 60, 0x1b3a5c, 0x0d1b2c);
grid.position.y = -0.01;
scene.add(grid);

// a floor glow strip so the bloom has something to chew on
const stripGeo = new THREE.PlaneGeometry(14, 200);
const stripMat = new THREE.MeshBasicMaterial({ color: 0x0a1a2e });
const strip = new THREE.Mesh(stripGeo, stripMat);
strip.rotation.x = -Math.PI / 2;
strip.position.set(0, -0.02, -60);
scene.add(strip);

// stars
const starGeo = new THREE.BufferGeometry();
const starCount = 600;
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  starPos[i * 3] = (Math.random() - 0.5) * 140;
  starPos[i * 3 + 1] = Math.random() * 60 - 4;
  starPos[i * 3 + 2] = -Math.random() * 160;
}
starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x7fd6ff, size: 0.5, sizeAttenuation: true }));
scene.add(stars);

/* ---------- the ship ---------- */
const ship = new THREE.Mesh(
  new THREE.OctahedronGeometry(0.42, 0),
  new THREE.MeshBasicMaterial({ color: CYAN })
);
ship.position.set(0, 1.15, 0);
scene.add(ship);

const shipGlow = new THREE.Mesh(
  new THREE.SphereGeometry(0.75, 16, 12),
  new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.16 })
);
ship.add(shipGlow);

/* ---------- rings ---------- */
const RING_R = 1.7;
const RING_TUBE = 0.1;
const ringGeo = new THREE.TorusGeometry(RING_R, RING_TUBE, 10, 44);
const rings = [];

function spawnRing() {
  const mat = new THREE.MeshBasicMaterial({ color: PINK });
  const mesh = new THREE.Mesh(ringGeo, mat);
  const x = (Math.random() * 2 - 1) * 3.4;
  mesh.position.set(x, 1.15, -60);
  scene.add(mesh);
  rings.push({ mesh, mat, x, checked: false });
}

/* ---------- bloom ---------- */
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.15, 0.7, 0.16);
composer.addPass(bloom);

/* ---------- input ---------- */
const keys = { left: false, right: false };
let targetX = 0;
let dragging = false;

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = true;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = true;
  if (e.key === " " || e.key === "Enter") {
    if (state === "ready" || state === "over") { e.preventDefault(); start(); }
  }
});
window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = false;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = false;
});

canvas.addEventListener("pointerdown", (e) => { dragging = true; movePointer(e); });
canvas.addEventListener("pointermove", (e) => { if (dragging || e.pointerType === "mouse") movePointer(e); });
window.addEventListener("pointerup", () => { dragging = false; });
canvas.addEventListener("pointercancel", () => { dragging = false; });

function movePointer(e) {
  const rect = canvas.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width;   // 0..1
  targetX = (nx * 2 - 1) * 4.2;
}

/* ---------- game flow ---------- */
function setLives() {
  livesEl.textContent = "♥".repeat(Math.max(0, lives)) + "♡".repeat(Math.max(0, MAX_LIVES - lives));
}

function start() {
  state = "playing";
  score = 0;
  lives = MAX_LIVES;
  speed = 16;
  elapsed = 0;
  spawnTimer = 0;
  targetX = 0;
  ship.position.x = 0;
  scoreEl.textContent = "0";
  setLives();
  finalEl.textContent = "";
  titleEl.textContent = "bloom run";
  blurbEl.textContent = "Fly through the glowing rings. Miss one and you lose a life — three and it is over.";
  startBtn.textContent = "start";
  overlay.classList.add("hidden");

  for (const r of rings) { scene.remove(r.mesh); r.mat.dispose(); }
  rings.length = 0;
  spawnRing();
}

function gameOver() {
  state = "over";
  if (score > best) {
    best = score;
    bestEl.textContent = String(best);
    try { localStorage.setItem("bloomrun.best", String(best)); } catch (e) {}
  }
  titleEl.textContent = "game over";
  blurbEl.textContent = "Missed three rings.";
  finalEl.textContent = "score " + score + (score >= best && score > 0 ? " — new best" : " — best " + best);
  startBtn.textContent = "again";
  overlay.classList.remove("hidden");
}

startBtn.addEventListener("click", start);

/* ---------- the loop ---------- */
let last = performance.now();

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;

  // ship steering: keys win over the pointer target
  const steer = 13 * dt;
  if (keys.left) targetX = Math.max(-4.2, targetX - steer);
  if (keys.right) targetX = Math.min(4.2, targetX + steer);
  ship.position.x += (targetX - ship.position.x) * Math.min(1, dt * 9);
  ship.position.x = Math.max(-4.2, Math.min(4.2, ship.position.x));
  ship.rotation.z += (targetX - ship.position.x) * -0.25;
  ship.rotation.y += dt * 1.6;
  shipGlow.material.opacity = 0.14 + Math.sin(now / 220) * 0.05;

  if (state === "playing") {
    elapsed += dt;
    speed = 16 + Math.min(26, elapsed * 0.9);

    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnRing();
      spawnTimer = Math.max(0.45, 0.95 - elapsed * 0.012);
    }

    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.mesh.position.z += speed * dt;

      if (!r.checked && r.mesh.position.z > 0) {
        r.checked = true;
        const gap = Math.abs(r.x - ship.position.x);
        if (gap <= RING_R - 0.35) {
          score++;
          scoreEl.textContent = String(score);
          r.mat.color.setHex(GREEN);
        } else {
          lives--;
          setLives();
          r.mat.color.setHex(0xff3355);
          if (lives <= 0) gameOver();
        }
      }

      if (r.mesh.position.z > 8) {
        scene.remove(r.mesh);
        r.mat.dispose();
        rings.splice(i, 1);
      }
    }
  }

  // drift the stars so speed reads even on the title screen
  stars.position.z += dt * (state === "playing" ? speed * 0.35 : 4);
  if (stars.position.z > 40) stars.position.z -= 40;
  grid.position.z = (grid.position.z + dt * (state === "playing" ? speed : 4)) % 2;

  camera.position.x += (ship.position.x * 0.32 - camera.position.x) * Math.min(1, dt * 4);
  camera.lookAt(ship.position.x * 0.25, 1.05, -12);

  composer.render();
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
  composer.setSize(w, h);
  bloom.setSize(w, h);
}
window.addEventListener("resize", resize);

setLives();
requestAnimationFrame(frame);
