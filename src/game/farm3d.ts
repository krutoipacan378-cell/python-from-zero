import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { FarmCell, FarmEvent, FarmInit } from "@/python/types";
import { skinMaterial, snakeHead, TUBE_SIDES } from "./python3d";
import type { Skin } from "./skins";

/**
 * The farm: a field of keycaps with crops, bugs and stones on them.
 * The page feeds it recorded events one by one; it only draws.
 */

const RINGS = 90;
const BODY = 2.7;
const BITS = 90;

export interface FarmScene {
  load(init: FarmInit): void;
  play(e: FarmEvent, ms: number): void;
  /** Show the field as it was after `count` events, without animation. */
  seek(init: FarmInit, events: FarmEvent[], count: number): void;
  dispose(): void;
}

const GRASS = [new THREE.Color("#4d7d33"), new THREE.Color("#578a3a")];
const SOIL = new THREE.Color("#6a452a");
const WATER = new THREE.Color("#2f7fc4");
const BONE = new THREE.Color("#e8e2d2");
const BURST: Record<string, string> = {
  bug: "#ff3b3b",
  wheat: "#ffd43b",
  carrot: "#ff8a2b",
  pumpkin: "#ff9d2e",
  rotten: "#6d5a78",
  sprout: "#6fbf4a",
};

function textTexture(text: string, color: string, bg?: string) {
  const px = 128;
  const cv = document.createElement("canvas");
  const g = cv.getContext("2d")!;
  const font = `700 ${px * 0.56}px "JetBrains Mono Variable", ui-monospace, monospace`;
  g.font = font;
  const w = Math.max(px, Math.ceil(g.measureText(text).width + px * 0.4));
  cv.width = w;
  cv.height = px;
  if (bg) {
    g.fillStyle = bg;
    g.beginPath();
    g.roundRect(4, 8, w - 8, px - 16, 26);
    g.fill();
  }
  g.font = font;
  g.fillStyle = color;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, w / 2, px * 0.54);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, ratio: w / px };
}

export function mountFarm(host: HTMLElement, canvas: HTMLCanvasElement, bubble: HTMLElement, look: Skin): FarmScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  let dpr = Math.min(1.75, window.devicePixelRatio || 1);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.42;
  const camera = new THREE.PerspectiveCamera(28, 1, 0.5, 200);
  scene.fog = new THREE.Fog("#101011", 30, 60);
  const sun = new THREE.DirectionalLight("#fff0cf", 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 4;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  // Shared shapes and colours of everything that stands on the field.
  const keep: { dispose(): void }[] = [];
  const geo = <T extends THREE.BufferGeometry>(g: T) => (keep.push(g), g);
  const mat = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...extra });
    keep.push(m);
    return m;
  };
  const G = {
    key: geo(new RoundedBoxGeometry(0.95, 0.5, 0.95, 3, 0.1).translate(0, -0.25, 0)),
    stone: geo(new RoundedBoxGeometry(0.93, 1.05, 0.93, 3, 0.16).translate(0, 0.27, 0)),
    ear: geo(new THREE.CapsuleGeometry(0.055, 0.2, 3, 8)),
    stalk: geo(new THREE.CylinderGeometry(0.014, 0.02, 0.5, 5).translate(0, 0.25, 0)),
    root: geo(new THREE.ConeGeometry(0.17, 0.42, 14).rotateX(Math.PI)),
    leaf: geo(new THREE.ConeGeometry(0.05, 0.3, 6).translate(0, 0.15, 0)),
    ball: geo(new THREE.SphereGeometry(1, 20, 14)),
    leg: geo(new THREE.CapsuleGeometry(0.018, 0.16, 2, 6)),
    post: geo(new RoundedBoxGeometry(0.12, 0.8, 0.12, 2, 0.03).translate(0, 0.4, 0)),
    board: geo(new RoundedBoxGeometry(0.74, 0.44, 0.09, 2, 0.04)),
    cloth: geo(new RoundedBoxGeometry(0.44, 0.28, 0.03, 2, 0.012)),
    pole: geo(new THREE.CylinderGeometry(0.025, 0.025, 1.15, 8).translate(0, 0.57, 0)),
    bar: geo(new RoundedBoxGeometry(0.1, 0.85, 0.1, 2, 0.03).translate(0, 0.42, 0)),
    lock: geo(new RoundedBoxGeometry(0.34, 0.28, 0.16, 2, 0.05)),
    bit: geo(new RoundedBoxGeometry(0.13, 0.13, 0.13, 1, 0.03)),
    ring: geo(new THREE.RingGeometry(0.4, 0.5, 4, 1, Math.PI / 4).rotateX(-Math.PI / 2)),
  };
  const M = {
    key: mat("#ffffff", { roughness: 0.62 }),
    stone: mat("#77777d", { roughness: 0.8 }),
    wheat: mat("#ffcf33", { roughness: 0.5 }),
    straw: mat("#c79a24"),
    carrot: mat("#ff7f1f", { roughness: 0.45 }),
    green: mat("#5fbf3c"),
    pumpkin: mat("#ff8d1c", { roughness: 0.4 }),
    rot: mat("#4b3d55", { roughness: 0.95 }),
    bug: new THREE.MeshPhysicalMaterial({ color: "#f5292f", roughness: 0.25, clearcoat: 0.8 }),
    black: mat("#141214", { roughness: 0.4 }),
    white: mat("#ffffff", { roughness: 0.3 }),
    wood: mat("#b98a55"),
    flag: mat("#ffd43b", { side: THREE.DoubleSide }),
    iron: mat("#ff6a5a", { roughness: 0.35, metalness: 0.2 }),
    dark: mat("#ffffff", { roughness: 0.75 }),
    case: mat("#1c1c1f", { roughness: 0.7 }),
  };
  keep.push(M.bug);

  const field = new THREE.Group();
  const things = new THREE.Group();
  scene.add(field, things);

  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, s: number | [number, number, number] = 1) => {
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    if (typeof s === "number") o.scale.setScalar(s);
    else o.scale.set(...s);
    o.castShadow = true;
    return o;
  };
  const label = (text: string, y: number, size: number, color = "#1a1500", bg = "#ffd43b") => {
    const { tex, ratio } = textTexture(text, color, bg);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    s.scale.set(size * ratio, size, 1);
    s.position.y = y;
    s.renderOrder = 5;
    return s;
  };

  function build(kind: string, value: number | string): THREE.Group | null {
    const g = new THREE.Group();
    switch (kind) {
      case "wheat":
        for (const [x, z, h] of [[-0.24, -0.16, 1], [0.02, -0.24, 1.12], [0.24, -0.1, 0.95], [-0.12, 0.14, 1.06], [0.16, 0.2, 1]]) {
          const a = new THREE.Group();
          a.add(mesh(G.stalk, M.straw, 0, 0, 0, [1, h, 1]), mesh(G.ear, M.wheat, 0, 0.5 * h + 0.1, 0));
          a.position.set(x, 0, z);
          a.rotation.z = -x * 0.5;
          g.add(a);
        }
        break;
      case "carrot":
        g.add(mesh(G.root, M.carrot, 0, 0.06, 0));
        for (const r of [0, 1.3, 2.6, 3.9, 5.2]) {
          const l = mesh(G.leaf, M.green, Math.cos(r) * 0.05, 0.22, Math.sin(r) * 0.05);
          l.rotation.set(Math.sin(r) * 0.5, 0, -Math.cos(r) * 0.5);
          g.add(l);
        }
        break;
      case "pumpkin": {
        const n = Number(value) || 5;
        const r = 0.2 + n * 0.024;
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          g.add(mesh(G.ball, M.pumpkin, Math.cos(a) * r * 0.42, r * 0.72, Math.sin(a) * r * 0.42, [r * 0.62, r * 0.78, r * 0.62]));
        }
        g.add(mesh(G.leg, M.green, 0, r * 1.5, 0, 1.4));
        if (Number(value)) g.add(label(String(value), r * 1.5 + 0.34, 0.42));
        break;
      }
      case "sprout":
        for (const side of [-1, 1]) {
          const l = mesh(G.leaf, M.green, side * 0.04, 0, 0, value ? 1.5 : 0.9);
          l.rotation.z = -side * 0.7;
          g.add(l);
        }
        break;
      case "rotten":
        g.add(mesh(G.ball, M.rot, 0, 0.13, 0, [0.27, 0.17, 0.25]), mesh(G.ball, M.rot, 0.16, 0.08, 0.12, [0.12, 0.09, 0.12]));
        g.add(mesh(G.stalk, M.rot, -0.05, 0.2, 0, [1, 0.5, 1]));
        break;
      case "bug": {
        const s = Number(value) > 1 ? 1.35 : 1;
        const b = new THREE.Group();
        b.add(mesh(G.ball, M.bug, 0, 0.19, -0.03, [0.22, 0.16, 0.27]), mesh(G.ball, M.black, 0, 0.17, 0.24, [0.13, 0.11, 0.11]));
        b.add(mesh(G.ball, M.black, 0, 0.21, -0.03, [0.022, 0.15, 0.275]));
        for (const side of [-1, 1]) {
          b.add(mesh(G.ball, M.white, side * 0.07, 0.24, 0.31, 0.034));
          for (const z of [-0.18, 0, 0.16]) {
            const l = mesh(G.leg, M.black, side * 0.24, 0.09, z);
            l.rotation.z = side * 0.9;
            b.add(l);
          }
        }
        b.scale.setScalar(s);
        b.name = "wiggle";
        g.add(b);
        if (Number(value) > 1) g.add(label(String(value), 0.95, 0.42, "#ffffff", "#e0262c"));
        break;
      }
      case "wall":
        g.add(mesh(G.stone, M.stone));
        break;
      case "sign": {
        g.add(mesh(G.post, M.wood, 0, 0, -0.22), mesh(G.board, M.wood, 0, 0.68, -0.15));
        const t = String(value).trim() || " ";
        g.add(label(t.length > 16 ? t.slice(0, 15) + "…" : t, 1.12, 0.46, "#1a1500", "#f5f4f0"));
        break;
      }
      case "gate":
        for (const x of [-0.36, -0.12, 0.12, 0.36]) g.add(mesh(G.bar, M.iron, x, 0, 0));
        g.add(mesh(G.lock, M.flag, 0, 0.42, 0.1));
        break;
      case "home":
        g.add(mesh(G.pole, M.white, -0.18, 0, -0.1), mesh(G.cloth, M.flag, 0.06, 0.98, -0.1));
        break;
      default:
        return null;
    }
    return g;
  }

  /* ------------------------------------------------------------- field state */
  let W = 1;
  let H = 1;
  let keys: THREE.InstancedMesh | null = null;
  const press = new Map<number, number>();
  const cells = new Map<string, { g: THREE.Group | null; kind: string; born: number }>();
  const id = (x: number, y: number) => y * W + x;
  const wx = (x: number) => x - (W - 1) / 2;
  const wz = (y: number) => y - (H - 1) / 2;
  const m4 = new THREE.Matrix4();
  let clock = 0;

  const paint = (x: number, y: number, kind: string) => {
    if (!keys) return;
    const c =
      kind === "water" ? WATER : kind === "sprout" || kind === "wheat" || kind === "carrot" || kind === "pumpkin" ? SOIL : kind === "home" || kind === "sign" ? BONE : GRASS[(x + y) % 2];
    keys.setColorAt(id(x, y), c);
    if (keys.instanceColor) keys.instanceColor.needsUpdate = true;
  };
  const drop = (o: THREE.Object3D) =>
    o.traverse((x) => {
      if (x instanceof THREE.Sprite) {
        x.material.map?.dispose();
        x.material.dispose();
      }
    });
  const setCell = ([x, y, kind, value]: FarmCell, still = false) => {
    const k = `${x},${y}`;
    const old = cells.get(k);
    if (old?.g) {
      things.remove(old.g);
      drop(old.g);
    }
    const g = build(kind, value);
    if (g) {
      g.position.set(wx(x), 0, wz(y));
      things.add(g);
    }
    cells.set(k, { g, kind, born: still || old?.kind === kind ? -9 : clock });
    paint(x, y, kind);
  };

  const load = (init: FarmInit) => {
    for (const c of cells.values()) if (c.g) {
      things.remove(c.g);
      drop(c.g);
    }
    cells.clear();
    if (W !== init.w || H !== init.h || !keys) {
      W = init.w;
      H = init.h;
      for (const o of [...field.children]) {
        field.remove(o);
        drop(o);
        if (o instanceof THREE.InstancedMesh) o.dispose();
      }
      keys = new THREE.InstancedMesh(G.key, M.key, W * H);
      keys.receiveShadow = true;
      keys.castShadow = true;
      keys.frustumCulled = false;
      field.add(keys);
      const base = new THREE.Mesh(new RoundedBoxGeometry(W + 1.1, 0.5, H + 1.1, 4, 0.22), M.case);
      base.position.y = -0.42;
      base.receiveShadow = true;
      field.add(base);
      // The field is a lit patch of a much bigger dark keyboard.
      const spots: [number, number][] = [];
      const R = 11;
      for (let y = -R; y < H + R; y++) for (let x = -R; x < W + R; x++) {
        const out = Math.max(-x, x - W + 1, -y, y - H + 1);
        if (out >= 2) spots.push([x, y]);
      }
      const dark = new THREE.InstancedMesh(G.key, M.dark, spots.length);
      dark.receiveShadow = true;
      const shade = new THREE.Color();
      spots.forEach(([x, y], i) => {
        const far = Math.max(-x, x - W + 1, -y, y - H + 1);
        dark.setMatrixAt(i, m4.makeTranslation(wx(x), -0.3 - ((x * 7 + y * 13) % 5) * 0.012, wz(y)));
        dark.setColorAt(i, shade.set("#232326").multiplyScalar(Math.max(0.15, 1 - (far - 2) / 9)));
      });
      field.add(dark);
      // Column and row numbers, so that (x, y) in the code can be found by eye.
      for (let x = 0; x < W; x++) field.add(ruler(x, wx(x), -H / 2 - 0.28));
      for (let y = 0; y < H; y++) field.add(ruler(y, -W / 2 - 0.28, wz(y)));
      sun.position.set(-W * 0.5 - 4, 11, H * 0.3 + 4);
      const r = Math.max(W, H) * 0.75 + 1.5;
      Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 50 });
      sun.shadow.camera.updateProjectionMatrix();
      layout();
    }
    press.clear();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      keys.setMatrixAt(id(x, y), m4.makeTranslation(wx(x), 0, wz(y)));
      paint(x, y, "empty");
    }
    for (const c of init.cells) setCell(c, true);
    path = [{ x: init.x, y: init.y }];
    headS = 0;
    tween = null;
    aim = Math.PI / 2;
    bump = { x: 0, z: 0, at: -9 };
  };
  const ruler = (n: number, x: number, z: number) => {
    const { tex } = textTexture(String(n), "#8d8d92");
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    m.position.set(x, -0.155, z);
    return m;
  };

  /* ------------------------------------------------------------------ snake */
  const verts = (RINGS + 1) * (TUBE_SIDES + 1);
  const buf = () => new THREE.BufferAttribute(new Float32Array(verts * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const pos = buf();
  const nor = buf();
  const skinAt = buf();
  const idx: number[] = [];
  for (let r = 0; r < RINGS; r++) for (let s = 0; s < TUBE_SIDES; s++) {
    const a = r * (TUBE_SIDES + 1) + s;
    const b = a + TUBE_SIDES + 1;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const tubeGeo = geo(new THREE.BufferGeometry());
  tubeGeo.setAttribute("position", pos);
  tubeGeo.setAttribute("normal", nor);
  tubeGeo.setAttribute("skinAt", skinAt);
  tubeGeo.setIndex(idx);
  const skin = skinMaterial(look);
  keep.push(skin);
  const tube = new THREE.Mesh(tubeGeo, skin);
  tube.castShadow = tube.receiveShadow = true;
  tube.frustumCulled = false;
  const { head, tongue } = snakeHead(look);
  head.scale.setScalar(0.86);
  scene.add(tube, head);

  /** Cells visited so far; the head is `headS` cells along this path. */
  let path: { x: number; y: number }[] = [{ x: 0, y: 0 }];
  let headS = 0;
  let tween: { from: number; to: number; at: number; ms: number } | null = null;
  let aim = Math.PI / 2;
  let bump = { x: 0, z: 0, at: -9 };
  let nod = -9;
  const raw = (s: number) => {
    const c = Math.min(headS, Math.max(0, s));
    const i = Math.min(path.length - 1, Math.floor(c));
    const a = path[i];
    const b = path[Math.min(path.length - 1, i + 1)];
    const f = c - i;
    // Behind the first cell the body goes down into its hole.
    return { x: wx(a.x + (b.x - a.x) * f), z: wz(a.y + (b.y - a.y) * f), y: s < 0 ? Math.max(-0.5, s * 0.9) : 0 };
  };
  const smooth = (s: number) => {
    const a = raw(s - 0.24);
    const b = raw(s);
    const c = raw(s + 0.24);
    return { x: (a.x + 2 * b.x + c.x) / 4, y: (a.y + 2 * b.y + c.y) / 4, z: (a.z + 2 * b.z + c.z) / 4 };
  };
  const drawSnake = (dt: number) => {
    if (tween) {
      const f = Math.min(1, ((clock - tween.at) * 1000) / Math.max(1, tween.ms));
      headS = tween.from + (tween.to - tween.from) * f;
      if (f >= 1) tween = null;
    }
    const lunge = Math.max(0, 1 - Math.abs((clock - bump.at) / 0.12 - 1));
    let o = 0;
    let prev = smooth(headS + 0.01);
    for (let r = 0; r <= RINGS; r++) {
      const s = (r / RINGS) * BODY;
      const p = smooth(headS - s);
      const next = smooth(headS - s - 0.05);
      let dx = prev.x - next.x;
      let dz = prev.z - next.z;
      const n = Math.hypot(dx, dz);
      if (n < 1e-4) {
        dx = Math.sin(aim);
        dz = Math.cos(aim);
      } else {
        dx /= n;
        dz /= n;
      }
      prev = p;
      const rad = Math.max(0.01, (0.2 + 0.1 * Math.min(1, s / 1.4)) * Math.pow(Math.min(1, (BODY - s) / 1.5), 0.6) * Math.max(0.05, 1 + p.y * 1.8));
      const sway = Math.sin(s * 2.4 - clock * 3) * 0.03 * Math.min(1, s);
      const fade = Math.max(0, 1 - s) * lunge;
      const cx = p.x - dz * sway + bump.x * fade;
      const cz = p.z + dx * sway + bump.z * fade;
      const cy = p.y + rad * 0.86 - 0.02;
      for (let k = 0; k <= TUBE_SIDES; k++) {
        const w = (k / TUBE_SIDES) * Math.PI * 2;
        const cw = Math.cos(w);
        const sw = Math.sin(w);
        pos.setXYZ(o, cx - dz * cw * rad, cy + sw * rad * 0.9, cz + dx * cw * rad);
        nor.setXYZ(o, -dz * cw, sw, dx * cw);
        skinAt.setXYZ(o, s * 1.25, w > (3 * Math.PI) / 2 ? w - Math.PI * 2 : w, (BODY - s) * 1.25);
        o++;
      }
    }
    pos.needsUpdate = nor.needsUpdate = skinAt.needsUpdate = true;

    const p = smooth(headS);
    const back = raw(headS - 0.3);
    const dx = p.x - back.x;
    const dz = p.z - back.z;
    if (Math.hypot(dx, dz) > 0.05) {
      const want = Math.atan2(dx, dz);
      const diff = Math.atan2(Math.sin(want - aim), Math.cos(want - aim));
      aim += diff * Math.min(1, dt * 16);
    }
    const bite = Math.max(0, 1 - Math.abs((clock - nod) / 0.1 - 1));
    head.position.set(p.x + Math.sin(aim) * 0.12 + bump.x * lunge, 0.3 - bite * 0.12, p.z + Math.cos(aim) * 0.12 + bump.z * lunge);
    head.rotation.set(bite * 0.7, aim + Math.sin(clock * 2.4) * 0.05, 0, "YXZ");
    const lick = clock % 2.6;
    tongue.visible = lick < 0.4;
    tongue.scale.z = 0.5 + Math.sin((lick / 0.4) * Math.PI) * 0.6;
  };

  /* ---------------------------------------------------------------- effects */
  const bitMat = mat("#ffffff", { roughness: 0.5 });
  const bitMesh = new THREE.InstancedMesh(G.bit, bitMat, BITS);
  bitMesh.frustumCulled = false;
  bitMesh.castShadow = true;
  scene.add(bitMesh);
  const bits = Array.from({ length: BITS }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, spin: 0 }));
  let nextBit = 0;
  const tint = new THREE.Color();
  const burst = (x: number, y: number, color: string, n = 14) => {
    tint.set(color);
    for (let i = 0; i < n; i++) {
      const at = nextBit++ % BITS;
      const b = bits[at];
      const a = Math.random() * Math.PI * 2;
      b.p.set(wx(x), 0.35, wz(y));
      b.v.set(Math.cos(a) * (0.6 + Math.random() * 1.3), 2.6 + Math.random() * 2.4, Math.sin(a) * (0.6 + Math.random() * 1.3));
      b.life = 1;
      b.spin = Math.random() * 9;
      bitMesh.setColorAt(at, tint);
    }
    if (bitMesh.instanceColor) bitMesh.instanceColor.needsUpdate = true;
  };
  const ringMat = new THREE.MeshBasicMaterial({ color: "#ffd43b", transparent: true, depthTest: false });
  keep.push(ringMat);
  const ring = new THREE.Mesh(G.ring, ringMat);
  ring.renderOrder = 4;
  scene.add(ring);
  let ringAt = -9;
  let scanAt = -9;
  const mark = (x: number, y: number, color: string) => {
    ring.position.set(wx(x), 0.03, wz(y));
    ringMat.color.set(color);
    ringAt = clock;
  };

  const e3 = new THREE.Euler();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3();
  const drawEffects = (dt: number) => {
    bits.forEach((b, i) => {
      if (b.life > 0) {
        b.life -= dt * 1.2;
        b.v.y -= 12 * dt;
        b.p.addScaledVector(b.v, dt);
        if (b.p.y < 0.07 && b.v.y < 0) {
          b.p.y = 0.07;
          b.v.set(b.v.x * 0.5, -b.v.y * 0.35, b.v.z * 0.5);
        }
      }
      const s = Math.max(0, Math.min(1, b.life * 2.5));
      bitMesh.setMatrixAt(i, m4.compose(b.p, q.setFromEuler(e3.set(b.spin * b.life, b.spin, 0)), sc.setScalar(s)));
    });
    bitMesh.instanceMatrix.needsUpdate = true;
    const age = (clock - ringAt) / 0.45;
    ring.visible = age < 1;
    ringMat.opacity = Math.max(0, 1 - age);
    ring.scale.setScalar(1 + age * 0.12);

    for (const [k, c] of cells) {
      if (!c.g) continue;
      const grow = Math.min(1, (clock - c.born) / 0.28);
      const pop = grow < 1 ? grow * (1 + Math.sin(grow * Math.PI) * 0.35) : 1;
      c.g.scale.setScalar(Math.max(0.001, pop));
      const w = c.g.getObjectByName("wiggle");
      if (w) {
        const seed = k.charCodeAt(0) * 1.7 + k.charCodeAt(k.length - 1);
        w.rotation.y = Math.sin(clock * 1.7 + seed) * 0.5;
        w.position.y = Math.abs(Math.sin(clock * 5 + seed)) * 0.05;
      }
      if (clock - scanAt < 0.6) c.g.position.y = Math.sin(((clock - scanAt) / 0.6) * Math.PI) * 0.18;
      else c.g.position.y = 0;
    }
    if (keys) {
      const here = path[Math.min(path.length - 1, Math.round(headS))];
      let moved = false;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = id(x, y);
        const kind = cells.get(`${x},${y}`)?.kind;
        const want = kind === "water" ? -0.16 : here.x === x && here.y === y ? -0.07 : 0;
        const cur = press.get(i) ?? 0;
        if (Math.abs(want - cur) < 0.001) continue;
        const next = cur + (want - cur) * Math.min(1, dt * 14);
        press.set(i, next);
        keys.setMatrixAt(i, m4.makeTranslation(wx(x), next, wz(y)));
        moved = true;
      }
      if (moved) keys.instanceMatrix.needsUpdate = true;
    }
  };

  /* ----------------------------------------------------------------- camera */
  let width = 1;
  let height = 1;
  const v = new THREE.Vector3();
  function layout() {
    const box = host.getBoundingClientRect();
    width = Math.max(1, box.width);
    height = Math.max(1, box.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Flat wide screens look from lower, tall ones from above, so the field fills the view.
    const tilt = THREE.MathUtils.degToRad(H > W ? 64 : 56);
    const corners = [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [0, 1.15].map((y) => new THREE.Vector3(a * (W / 2 + 0.55), y, b * (H / 2 + 0.55)))));
    let d = 4;
    for (let i = 0; i < 90; i++) {
      camera.position.set(0, Math.sin(tilt) * d, Math.cos(tilt) * d);
      camera.lookAt(0, 0.1, 0);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      if (corners.every((c) => {
        v.copy(c).project(camera);
        return Math.abs(v.x) < 0.95 && Math.abs(v.y) < 0.9 && v.z < 1;
      })) break;
      d *= 1.045;
    }
  }

  const drawBubble = () => {
    v.set(head.position.x, 1.05, head.position.z).project(camera);
    const half = bubble.offsetWidth / 2 + 8;
    const x = Math.min(width - half, Math.max(half, ((v.x + 1) / 2) * width));
    const y = Math.max(bubble.offsetHeight + 8, ((1 - v.y) / 2) * height);
    bubble.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
  };

  let raf = 0;
  let last = 0;
  let visible = true;
  let slow = 0;
  const frame = (ms: number) => {
    raf = requestAnimationFrame(frame);
    const rawDt = (ms - (last || ms)) / 1000;
    last = ms;
    if (!visible) return;
    slow = rawDt > 0.045 && rawDt < 0.3 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 45 && dpr > 0.8) {
      dpr = Math.max(0.75, dpr * 0.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      slow = 0;
    }
    const dt = Math.min(0.05, rawDt);
    clock += dt;
    drawSnake(dt);
    drawEffects(dt);
    drawBubble();
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(frame);
  const ro = new ResizeObserver(layout);
  ro.observe(host);
  const io = new IntersectionObserver(([x]) => (visible = x.isIntersecting));
  io.observe(host);

  const apply = (e: FarmEvent, still: boolean) => {
    if (e.a === "move") {
      path.push({ x: e.x, y: e.y });
      if (path.length > 60) {
        path.splice(0, 20);
        headS -= 20;
        if (tween) {
          tween.from -= 20;
          tween.to -= 20;
        }
      }
    }
    for (const c of e.c ?? []) setCell(c, still);
  };

  return {
    load,
    play(e, ms) {
      if (tween) {
        headS = tween.to;
        tween = null;
      }
      apply(e, false);
      switch (e.a) {
        case "move":
          tween = { from: headS, to: path.length - 1, at: clock, ms: ms * 0.96 };
          break;
        case "bump":
          bump = { x: (e.dx ?? 0) * 0.3, z: (e.dy ?? 0) * 0.3, at: clock };
          aim = Math.atan2(e.dx ?? 0, e.dy ?? 0);
          burst(e.x + (e.dx ?? 0) * 0.5, e.y + (e.dy ?? 0) * 0.5, "#c9c9cf", 8);
          break;
        case "eat":
        case "harvest":
        case "spoil":
          nod = clock;
          burst(e.x, e.y, BURST[e.k ?? "bug"] ?? "#ffffff", e.c?.some((c) => c[2] === "empty") ? 16 : 6);
          break;
        case "plant":
        case "water":
          nod = clock;
          burst(e.x, e.y, e.a === "water" ? "#58b4ff" : "#8a5a34", 8);
          break;
        case "gate":
          burst(e.x, e.y, "#ffd43b", 22);
          break;
        case "locked":
          mark(e.x, e.y, "#ff5c5c");
          break;
        case "look":
        case "read":
          mark(e.x, e.y, "#ffffff");
          break;
        case "miss":
          nod = clock;
          break;
        case "scan":
          scanAt = clock;
          break;
        case "sell":
          burst(e.x, e.y, "#ffd43b", 10);
          break;
      }
    },
    seek(init, events, count) {
      load(init);
      for (let i = 0; i < count; i++) apply(events[i], true);
      headS = path.length - 1;
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      scene.traverse((x) => {
        if (x instanceof THREE.Mesh) {
          x.geometry.dispose();
          (x.material as THREE.Material).dispose();
        }
        if (x instanceof THREE.Sprite) x.material.map?.dispose();
      });
      keep.forEach((k) => k.dispose());
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
