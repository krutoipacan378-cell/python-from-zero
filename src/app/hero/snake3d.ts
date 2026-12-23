import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { BUGS, Game, type Cell } from "./snakeGame";

/**
 * The hero scene: a python crawling over a keyboard of Python tokens.
 * Keys sink under its weight, bugs are red keys, eaten ones burst.
 * Everything that never changes shape is instanced; only the body mesh is rebuilt per frame.
 */

const BOARD = 34;
const STEP = 0.2; // seconds per cell
const RINGS = 260;
const SIDES = 18;
const BITS = 48;

const BASE = 0x0a0a0a;
const YELLOW = new THREE.Color("#ffcb05");
const RED = new THREE.Color("#ff3b3b");
const KEY = new THREE.Color("#242426");
const KEY_ALT = new THREE.Color("#303033");
const BONE = new THREE.Color("#e8e2d2");
const LEGEND = new THREE.Color("#8d8d90");
const INK = new THREE.Color("#140f00");

const TOKENS =
  "def if for in is or and not else elif try with as return yield lambda class self True False while import print len int str list dict set range open sum ( ) [ ] { } : , . = < > + - * / % # _ 0 1 2 7".split(" ");
const ATLAS = 9; // 9 x 9 glyph cells

function glyphAtlas(maxAniso: number) {
  const px = 128;
  const cv = document.createElement("canvas");
  cv.width = cv.height = ATLAS * px;
  const g = cv.getContext("2d")!;
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  [...TOKENS, ...BUGS.map((b) => b[0])].forEach((t, i) => {
    const size = t.length > 5 ? 30 : t.length > 3 ? 38 : t.length > 1 ? 50 : 66;
    g.font = `700 ${size}px "JetBrains Mono Variable", ui-monospace, monospace`;
    g.fillText(t, ((i % ATLAS) + 0.5) * px, (Math.floor(i / ATLAS) + 0.53) * px);
  });
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

export interface Scene {
  drop(clientX: number, clientY: number): void;
  dispose(): void;
}

export function mountSnake(host: HTMLElement, canvas: HTMLCanvasElement, labels: HTMLElement[], still: boolean): Scene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  let dpr = Math.min(1.75, window.devicePixelRatio || 1);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BASE);
  const fog = new THREE.Fog(BASE, 20, 40);
  scene.fog = fog;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.32;

  const camera = new THREE.PerspectiveCamera(26, 1, 1, 120);
  const board = new THREE.Group();
  board.rotation.y = 0.5;
  scene.add(board);

  const sun = new THREE.DirectionalLight("#fff3d6", 3.1);
  sun.position.set(-9, 15, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 50 });
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  const rim = new THREE.DirectionalLight("#ffffff", 0.9);
  rim.position.set(10, 5, -12);
  scene.add(rim);

  /* ---------------------------------------------------------------- keys */
  const count = BOARD * BOARD;
  const keyGeo = new RoundedBoxGeometry(0.94, 0.62, 0.94, 3, 0.11);
  const kp = keyGeo.attributes.position;
  for (let i = 0; i < kp.count; i++) {
    const f = kp.getY(i) > 0 ? 0.88 : 1;
    kp.setXYZ(i, kp.getX(i) * f, kp.getY(i) - 0.31, kp.getZ(i) * f);
  }
  keyGeo.computeVertexNormals();
  const keyMat = new THREE.MeshStandardMaterial({ roughness: 0.52 });
  const keys = new THREE.InstancedMesh(keyGeo, keyMat, count);
  keys.castShadow = keys.receiveShadow = true;
  keys.frustumCulled = false;

  const glyphs = glyphAtlas(renderer.capabilities.getMaxAnisotropy());
  const capGeo = new THREE.PlaneGeometry(0.74, 0.74).rotateX(-Math.PI / 2).translate(0, 0.006, 0);
  const slots = new THREE.InstancedBufferAttribute(new Float32Array(count * 2), 2);
  capGeo.setAttribute("slot", slots);
  const capMat = new THREE.MeshStandardMaterial({ map: glyphs, transparent: true, depthWrite: false, roughness: 0.7 });
  capMat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec2 slot;")
      .replace("#include <uv_vertex>", `#include <uv_vertex>\nvMapUv = (uv + slot) / ${ATLAS.toFixed(1)};`);
  };
  const caps = new THREE.InstancedMesh(capGeo, capMat, count);
  caps.receiveShadow = true;
  caps.frustumCulled = false;
  caps.renderOrder = 1;
  board.add(keys, caps);

  const half = (BOARD - 1) / 2;
  const height = new Float32Array(count);
  const speed = new Float32Array(count);
  const token = new Int16Array(count);
  const tone = new Uint8Array(count); // 0 dark, 1 lighter, 2 bone
  const m4 = new THREE.Matrix4();
  const paint = (i: number, bug: number) => {
    const bone = tone[i] === 2;
    keys.setColorAt(i, bug >= 0 ? RED : bone ? BONE : tone[i] ? KEY_ALT : KEY);
    caps.setColorAt(i, bug >= 0 || bone ? INK : LEGEND);
    const t = bug >= 0 ? TOKENS.length + bug : token[i];
    slots.setXY(i, t % ATLAS, ATLAS - 1 - Math.floor(t / ATLAS));
    slots.needsUpdate = true;
    if (keys.instanceColor) keys.instanceColor.needsUpdate = true;
    if (caps.instanceColor) caps.instanceColor.needsUpdate = true;
  };
  for (let i = 0; i < count; i++) {
    const r = Math.random();
    tone[i] = r < 0.045 ? 2 : r < 0.2 ? 1 : 0;
    token[i] = Math.floor(Math.random() * TOKENS.length);
    m4.makeTranslation((i % BOARD) - half, 0, Math.floor(i / BOARD) - half);
    keys.setMatrixAt(i, m4);
    caps.setMatrixAt(i, m4);
    paint(i, -1);
  }

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(BOARD + 30, BOARD + 30).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: "#050505", roughness: 1 }),
  );
  floor.position.y = -0.72;
  board.add(floor);

  /* --------------------------------------------------------------- snake */
  const verts = (RINGS + 1) * (SIDES + 1);
  const pos = new THREE.BufferAttribute(new Float32Array(verts * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const nor = new THREE.BufferAttribute(new Float32Array(verts * 3), 3).setUsage(THREE.DynamicDrawUsage);
  // Distance from the head, angle around the body, distance to the tail: the pattern is painted from these.
  const skinAt = new THREE.BufferAttribute(new Float32Array(verts * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const idx: number[] = [];
  for (let r = 0; r < RINGS; r++)
    for (let s = 0; s < SIDES; s++) {
      const a = r * (SIDES + 1) + s;
      const b = a + SIDES + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const tubeGeo = new THREE.BufferGeometry();
  tubeGeo.setAttribute("position", pos);
  tubeGeo.setAttribute("normal", nor);
  tubeGeo.setAttribute("skinAt", skinAt);
  tubeGeo.setIndex(idx);
  const skin = new THREE.MeshPhysicalMaterial({
    color: YELLOW,
    roughness: 0.36,
    clearcoat: 0.55,
    clearcoatRoughness: 0.3,
    side: THREE.DoubleSide,
  });
  skin.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec3 skinAt;\nvarying vec3 vSkin;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvSkin = skinAt;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vSkin;")
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float off = abs(vSkin.y - 1.5708) / 1.5708;
        float beat = abs(fract((vSkin.x - 0.7) / 1.3) - 0.5) * 2.0;
        float d = 0.6 - off * 0.52 - beat;
        float px = fwidth(d);
        float on = step(0.75, vSkin.x) * smoothstep(0.0, 0.8, vSkin.z);
        float ring = smoothstep(-px, px, d + 0.12) * on;
        float saddle = smoothstep(-px, px, d) * on;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.24, 0.0), ring);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.018, 0.011, 0.004), saddle);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.8, 0.32), smoothstep(1.05, 1.5, off) * 0.6);`,
      );
  };
  const tube = new THREE.Mesh(tubeGeo, skin);
  tube.castShadow = tube.receiveShadow = true;
  tube.frustumCulled = false;
  board.add(tube);

  const head = new THREE.Group();
  const headSkin = new THREE.MeshPhysicalMaterial({ color: YELLOW, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const skullGeo = new THREE.SphereGeometry(1, 40, 28);
  const sp = skullGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) {
    // Narrower towards the snout, flat underneath.
    const z = sp.getZ(i);
    const k = z > 0 ? 1 - 0.3 * z * z : 1;
    sp.setXYZ(i, sp.getX(i) * 0.5 * k, sp.getY(i) * 0.36 * (z > 0 ? 1 - 0.28 * z : 1), z * 0.68);
  }
  skullGeo.computeVertexNormals();
  const skull = new THREE.Mesh(skullGeo, headSkin);
  skull.castShadow = true;
  head.add(skull);
  const eyeMat = new THREE.MeshPhysicalMaterial({ color: "#0a0a0a", roughness: 0.08, clearcoat: 1 });
  const glintMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 16), eyeMat);
    eye.position.set(side * 0.31, 0.21, 0.2);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), glintMat);
    glint.position.set(side * 0.33, 0.305, 0.235);
    head.add(eye, glint);
  }
  const tongue = new THREE.Group();
  const tongueMat = new THREE.MeshStandardMaterial({ color: RED, roughness: 0.5 });
  const stem = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.025, 0.34), tongueMat);
  stem.position.z = 0.17;
  tongue.add(stem);
  for (const side of [-1, 1]) {
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.025, 0.18), tongueMat);
    tip.position.set(side * 0.05, 0, 0.4);
    tip.rotation.y = side * 0.5;
    tongue.add(tip);
  }
  tongue.position.set(0, -0.06, 0.55);
  head.add(tongue);
  board.add(head);

  /* ---------------------------------------------------------------- bits */
  const bitMesh = new THREE.InstancedMesh(
    new RoundedBoxGeometry(0.15, 0.15, 0.15, 1, 0.03),
    new THREE.MeshStandardMaterial({ color: RED, roughness: 0.5 }),
    BITS,
  );
  bitMesh.castShadow = true;
  bitMesh.frustumCulled = false;
  board.add(bitMesh);
  const bits = Array.from({ length: BITS }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, spin: 0 }));
  let nextBit = 0;
  const burst = (c: Cell) => {
    for (let i = 0; i < 14; i++) {
      const b = bits[nextBit++ % BITS];
      const a = Math.random() * Math.PI * 2;
      b.p.set(c.x - half, 0.3, c.y - half);
      b.v.set(Math.cos(a) * (1 + Math.random() * 1.6), 3 + Math.random() * 2.6, Math.sin(a) * (1 + Math.random() * 1.6));
      b.life = 1;
      b.spin = Math.random() * 9;
    }
  };

  /* --------------------------------------------------------------- state */
  const game = new Game(BOARD, BOARD);
  let shownBugs = new Map<number, number>();
  let dying: { cell: Cell; kind: number; at: number }[] = [];
  const crumbs = labels.map((el) => ({ el, at: -9, p: new THREE.Vector3() }));
  let nextCrumb = 0;
  let bodyLen = game.length;
  let clock = 0;
  let acc = 0;
  let width = 1;
  let heightPx = 1;
  const pointer = { x: 0, z: 0, on: false };
  const v = new THREE.Vector3();
  const toScreen = (x: number, y: number, z: number) => {
    board.localToWorld(v.set(x, y, z)).project(camera);
    return { x: ((v.x + 1) / 2) * width, y: ((1 - v.y) / 2) * heightPx };
  };

  const layout = () => {
    const box = host.getBoundingClientRect();
    width = Math.max(1, box.width);
    heightPx = Math.max(1, box.height);
    renderer.setSize(width, heightPx, false);
    camera.aspect = width / heightPx;
    const across = width < 640 ? 7.6 : width < 1100 ? 13 : 17.5;
    const dist = Math.min(44, across / (2 * Math.tan(THREE.MathUtils.degToRad(13)) * camera.aspect));
    camera.position.set(0, dist * 0.8, dist * 0.6);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    board.updateMatrixWorld();
    fog.near = dist * 1.02;
    fog.far = dist * 1.3;

    const walls = [...host.querySelectorAll("[data-snake-wall]")].map((w) => {
      const r = w.getBoundingClientRect();
      return { l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top };
    });
    const pad = (width / across) * 0.8;
    const open: Cell[] = [];
    for (let y = 0; y < BOARD; y++)
      for (let x = 0; x < BOARD; x++) {
        const s = toScreen(x - half, 0, y - half);
        if (width < 1024 && s.y < heightPx * 0.5) continue;
        if (s.x < (width < 1024 ? pad : width * 0.36) || s.x > width - pad || s.y < pad || s.y > heightPx - pad * 0.9) continue;
        if (walls.some((w) => s.x > w.l - pad && s.x < w.r + pad && s.y > w.t - pad && s.y < w.b + pad)) continue;
        open.push({ x, y });
      }
    game.setOpen(open);
  };

  /** Point of the body `back` cells behind the head; every cell is crossed by a line or a quarter arc. */
  const at = { x: 0, z: 0, dx: 0, dz: 0 };
  const pointAt = (t: number, back: number) => {
    const u = t - back;
    const k = Math.floor(u);
    const f = u - k;
    const last = game.body.length - 2;
    const i = Math.min(last, Math.max(1, 1 - k));
    const c = game.body[i];
    const a = game.body[i + 1] ?? c;
    const b = game.body[i - 1] ?? c;
    const ax = (a.x + c.x) / 2, az = (a.y + c.y) / 2;
    const bx = (b.x + c.x) / 2, bz = (b.y + c.y) / 2;
    if (a.x === b.x || a.y === b.y) {
      at.x = ax + (bx - ax) * f;
      at.z = az + (bz - az) * f;
      at.dx = bx - ax;
      at.dz = bz - az;
    } else {
      const px = ax + bx - c.x, pz = az + bz - c.y;
      const w = (f * Math.PI) / 2;
      const cos = Math.cos(w), sin = Math.sin(w);
      at.x = px + (ax - px) * cos + (bx - px) * sin;
      at.z = pz + (az - pz) * cos + (bz - pz) * sin;
      at.dx = -(ax - px) * sin + (bx - px) * cos;
      at.dz = -(az - pz) * sin + (bz - pz) * cos;
    }
    const n = Math.hypot(at.dx, at.dz) || 1;
    at.dx /= n;
    at.dz /= n;
    at.x -= half;
    at.z -= half;
  };

  const drawBody = (t: number) => {
    let o = 0;
    for (let r = 0; r <= RINGS; r++) {
      const s = (r / RINGS) * bodyLen;
      pointAt(t, s);
      const tail = Math.min(1, (bodyLen - s) / 4.5);
      const neck = 0.27 + 0.13 * Math.min(1, s / 2.4);
      const rad = Math.max(0.012, neck * Math.pow(tail, 0.62));
      const sway = Math.sin(s * 1.9 - clock * 3.2) * 0.045 * Math.min(1, s);
      const nx = -at.dz, nz = at.dx;
      const cx = at.x + nx * sway, cz = at.z + nz * sway;
      const cy = rad * 0.86 - 0.17;
      for (let k = 0; k <= SIDES; k++) {
        const w = (k / SIDES) * Math.PI * 2;
        const cw = Math.cos(w), sw = Math.sin(w);
        pos.setXYZ(o, cx + nx * cw * rad, cy + sw * rad * 0.88, cz + nz * cw * rad);
        nor.setXYZ(o, nx * cw, sw, nz * cw);
        // Start the seam under the belly, where nobody sees it.
        skinAt.setXYZ(o, s, w > (3 * Math.PI) / 2 ? w - Math.PI * 2 : w, bodyLen - s);
        o++;
      }
    }
    pos.needsUpdate = nor.needsUpdate = skinAt.needsUpdate = true;
    pointAt(t, 0);
    head.position.set(at.x + at.dx * 0.16, 0.17, at.z + at.dz * 0.16);
    head.rotation.y = Math.atan2(at.dx, at.dz) + Math.sin(clock * 3.2) * 0.07;
    const lick = clock % 2.4;
    tongue.visible = lick < 0.42;
    tongue.scale.z = 0.5 + Math.sin((lick / 0.42) * Math.PI) * 0.6;
    tongue.rotation.x = Math.sin(clock * 40) * 0.12;
  };

  const target = new Float32Array(count);
  const drawKeys = (t: number, dt: number) => {
    target.fill(0);
    const now = new Map<number, number>();
    for (const b of game.bugs) now.set(game.key(b), b.kind);
    dying = dying.filter((d) => {
      if (clock < d.at) {
        now.set(game.key(d.cell), d.kind);
        return true;
      }
      burst(d.cell);
      const crumb = crumbs[nextCrumb++ % crumbs.length];
      crumb.at = clock;
      crumb.p.set(d.cell.x - half, 0.6, d.cell.y - half);
      crumb.el.textContent = BUGS[d.kind][1];
      return false;
    });
    for (const [k, kind] of now) if (shownBugs.get(k) !== kind) paint(k, kind);
    for (const k of shownBugs.keys()) if (!now.has(k)) paint(k, -1);
    shownBugs = now;
    for (const k of now.keys()) target[k] = 0.2 + Math.sin(clock * 4 + k) * 0.05;
    if (pointer.on)
      for (let i = 0; i < count; i++) {
        const d = Math.hypot((i % BOARD) - half - pointer.x, Math.floor(i / BOARD) - half - pointer.z);
        if (d < 2.6) target[i] -= 0.24 * (1 - d / 2.6);
      }
    for (let i = t > 0.45 ? 0 : 1; i <= Math.min(game.length, game.body.length - 1); i++) target[game.key(game.body[i])] = -0.24;

    const km = keys.instanceMatrix.array as Float32Array;
    const cm = caps.instanceMatrix.array as Float32Array;
    for (let i = 0; i < count; i++) {
      // A damped spring, so keys pop back like real ones.
      speed[i] += ((target[i] - height[i]) * 260 - speed[i] * 21) * dt;
      height[i] += speed[i] * dt;
      km[i * 16 + 13] = height[i];
      cm[i * 16 + 13] = height[i];
    }
    keys.instanceMatrix.needsUpdate = caps.instanceMatrix.needsUpdate = true;
  };

  const e = new THREE.Euler();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3();
  const drawBits = (dt: number) => {
    bits.forEach((b, i) => {
      if (b.life > 0) {
        b.life -= dt * 1.1;
        b.v.y -= 13 * dt;
        b.p.addScaledVector(b.v, dt);
        if (b.p.y < 0.07 && b.v.y < 0) {
          b.p.y = 0.07;
          b.v.set(b.v.x * 0.5, -b.v.y * 0.35, b.v.z * 0.5);
        }
      }
      const s = Math.max(0, Math.min(1, b.life * 2.5));
      bitMesh.setMatrixAt(i, m4.compose(b.p, q.setFromEuler(e.set(b.spin * b.life, b.spin, 0)), sc.setScalar(s)));
    });
    bitMesh.instanceMatrix.needsUpdate = true;
  };

  const drawCrumbs = () => {
    for (const k of crumbs) {
      const age = (clock - k.at) / 1.9;
      if (age > 1 || age < 0) {
        k.el.style.opacity = "0";
        continue;
      }
      const s = toScreen(k.p.x, k.p.y, k.p.z);
      const w = k.el.offsetWidth / 2 + 8;
      const x = Math.min(width - w, Math.max(w, s.x));
      const grow = Math.min(1, age * 9);
      k.el.style.opacity = String(age > 0.75 ? (1 - age) * 4 : 1);
      k.el.style.transform = `translate(${x}px, ${s.y - 34 - age * 16}px) translate(-50%, -50%) scale(${0.8 + 0.2 * grow})`;
    }
  };

  const render = (dt: number) => {
    const t = acc / STEP;
    bodyLen += (Math.min(game.length, game.body.length - 3) - bodyLen) * Math.min(1, dt * 6);
    drawKeys(t, dt);
    drawBody(t);
    drawBits(dt);
    drawCrumbs();
    renderer.render(scene, camera);
  };

  let raf = 0;
  let last = 0;
  let visible = true;
  let slow = 0;
  const frame = (ms: number) => {
    raf = requestAnimationFrame(frame);
    const raw = (ms - (last || ms)) / 1000;
    last = ms;
    if (!visible) return;
    // Weak video cards get fewer pixels instead of a slideshow.
    slow = raw > 0.045 && raw < 0.3 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 45 && dpr > 0.8) {
      dpr = Math.max(0.75, dpr * 0.72);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, heightPx, false);
      slow = 0;
    }
    const dt = Math.min(0.033, raw);
    clock += dt;
    acc += dt;
    while (acc >= STEP) {
      acc -= STEP;
      const eaten = game.step();
      if (eaten) dying.push({ cell: eaten, kind: eaten.kind, at: clock + STEP * 0.75 });
    }
    render(dt);
  };

  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const ndc = new THREE.Vector2();
  const cellAt = (clientX: number, clientY: number) => {
    const box = host.getBoundingClientRect();
    ndc.set(((clientX - box.left) / box.width) * 2 - 1, 1 - ((clientY - box.top) / box.height) * 2);
    ray.setFromCamera(ndc, camera);
    if (!ray.ray.intersectPlane(plane, v)) return null;
    board.worldToLocal(v);
    return { x: v.x, z: v.z };
  };
  const move = (ev: PointerEvent) => {
    const hit = ev.pointerType === "mouse" ? cellAt(ev.clientX, ev.clientY) : null;
    pointer.on = !!hit;
    if (hit) Object.assign(pointer, hit);
  };
  const leave = () => (pointer.on = false);

  layout();
  if (still) {
    for (let i = 0; i < 40; i++) drawKeys(0.5, 0.016);
    acc = STEP * 0.5;
    render(0.016);
  } else {
    raf = requestAnimationFrame(frame);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
  }
  const ro = new ResizeObserver(() => {
    layout();
    render(0.001);
  });
  ro.observe(host);
  const io = new IntersectionObserver(([x]) => (visible = x.isIntersecting));
  io.observe(host);

  return {
    drop(clientX, clientY) {
      const hit = cellAt(clientX, clientY);
      if (hit) game.spawn({ x: Math.round(hit.x + half), y: Math.round(hit.z + half) });
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      scene.traverse((x) => {
        if (x instanceof THREE.Mesh) {
          x.geometry.dispose();
          (x.material as THREE.Material).dispose();
        }
      });
      glyphs.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
