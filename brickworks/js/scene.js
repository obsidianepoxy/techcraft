/* scene.js — the 3D view: the board, the ghosts and the bricks. */

import * as THREE from "three";
import { COLORS } from "./sets.js";

const GHOST = 0x7fe3ff;

export class BrickScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0d1017);

    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    this.camera.position.set(11, 10, 13);

    this.scene.add(new THREE.HemisphereLight(0xdfe9ff, 0x1b2230, 1.7));
    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(8, 14, 9);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x7fe3ff, 0.5);
    rim.position.set(-9, 6, -8);
    this.scene.add(rim);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.MeshStandardMaterial({ color: 0x151a22, roughness: 1 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.01;
    this.scene.add(floor);

    const grid = new THREE.GridHelper(60, 60, 0x243043, 0x1a2230);
    grid.position.y = 0.002;
    this.scene.add(grid);

    this.parts = new THREE.Group();
    this.scene.add(this.parts);

    this.ghosts = new Map();
    this.solids = new Map();
    this.target = new THREE.Vector3(0, 2, 0);
    this.dragging = false;
    this.lastX = 0;
    this.spin = 0.18;

    this._bindDrag();
    this.resize();
    window.addEventListener("resize", () => this.resize());
    this._loop();
  }

  resize() {
    const w = this.canvas.clientWidth || 1;
    const h = this.canvas.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  _bindDrag() {
    const c = this.canvas;
    c.addEventListener("pointerdown", (e) => {
      this.dragging = true;
      this.lastX = e.clientX;
      c.setPointerCapture(e.pointerId);
    });
    c.addEventListener("pointermove", (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastX;
      this.lastX = e.clientX;
      this.spin += dx * 0.006;
    });
    const stop = () => { this.dragging = false; };
    c.addEventListener("pointerup", stop);
    c.addEventListener("pointercancel", stop);
  }

  /** draw a mesh for a part. ghost=true gives the see-through outline. */
  _mesh(part, ghost) {
    const w = part.w, h = part.h, d = part.d;
    let geo;
    if (part.type === "wheel") {
      geo = new THREE.CylinderGeometry(Math.min(w, h) / 2, Math.min(w, h) / 2, d, 24);
    } else if (part.type === "cone") {
      geo = new THREE.ConeGeometry(w / 2, h, 24);
    } else {
      geo = new THREE.BoxGeometry(w, h, d);
    }

    const color = ghost ? GHOST : (COLORS[part.color] ?? 0x999999);
    const mat = ghost
      ? new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0.22, roughness: 0.9, depthWrite: false })
      : new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05 });

    const mesh = new THREE.Mesh(geo, mat);
    if (part.type === "wheel") mesh.rotation.z = Math.PI / 2;
    mesh.position.set(part.x, part.y + h / 2, part.z);
    mesh.userData.part = part;
    return mesh;
  }

  /** clear and load a set: every part starts as a ghost. */
  load(set) {
    for (const m of [...this.parts.children]) this.parts.remove(m);
    this.ghosts.clear();
    this.solids.clear();

    let maxY = 0;
    for (const part of set.parts) {
      const g = this._mesh(part, true);
      this.parts.add(g);
      this.ghosts.set(part.name, g);
      maxY = Math.max(maxY, part.y + part.h);
    }
    this.target.set(0, Math.max(1.6, maxY * 0.45), 0);
    this.spin = 0.18;
  }

  /** the part the player should place next: its ghost pulses. */
  highlight(name) {
    for (const [key, mesh] of this.ghosts) {
      mesh.material.opacity = key === name ? 0.55 : 0.16;
      mesh.material.color.setHex(key === name ? 0x7fe3ff : 0x4a5b72);
    }
  }

  /** turn the ghost of `part` into a solid brick. */
  place(part) {
    const ghost = this.ghosts.get(part.name);
    if (ghost) {
      this.parts.remove(ghost);
      ghost.geometry.dispose();
      ghost.material.dispose();
      this.ghosts.delete(part.name);
    }
    const solid = this._mesh(part, false);
    solid.scale.setScalar(0.82);
    this.parts.add(solid);
    this.solids.set(part.name, { mesh: solid, t: 0 });
  }

  _loop() {
    const tick = () => {
      requestAnimationFrame(tick);

      // little pop when a brick lands
      for (const s of this.solids.values()) {
        if (s.t < 1) {
          s.t = Math.min(1, s.t + 0.09);
          const k = 1 - Math.pow(1 - s.t, 3);
          s.mesh.scale.setScalar(0.82 + 0.18 * k);
        }
      }

      const r = 18;
      const a = this.spin;
      this.camera.position.set(
        this.target.x + Math.sin(a) * r,
        this.target.y + 7.5,
        this.target.z + Math.cos(a) * r
      );
      this.camera.lookAt(this.target);

      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }
}
