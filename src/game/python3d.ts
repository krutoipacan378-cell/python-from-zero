import * as THREE from "three";
import type { Skin } from "./skins";

/** The python's body and head, shared by the home page and the farm. */

export const TUBE_SIDES = 18;

/** Expects the attribute `skinAt`: distance from the head, angle around the body, distance to the tail. */
export function skinMaterial(skin: Skin) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: skin.base,
    roughness: 0.36,
    clearcoat: 0.55,
    clearcoatRoughness: 0.3,
    side: THREE.DoubleSide,
  });
  const uniforms = {
    uSaddle: { value: new THREE.Color(skin.saddle) },
    uRing: { value: new THREE.Color(skin.ring) },
    uBelly: { value: new THREE.Color(skin.belly) },
  };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec3 skinAt;\nvarying vec3 vSkin;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvSkin = skinAt;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vSkin;\nuniform vec3 uSaddle;\nuniform vec3 uRing;\nuniform vec3 uBelly;")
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
        diffuseColor.rgb = mix(diffuseColor.rgb, uRing, ring);
        diffuseColor.rgb = mix(diffuseColor.rgb, uSaddle, saddle);
        diffuseColor.rgb = mix(diffuseColor.rgb, uBelly, smoothstep(1.05, 1.5, off) * 0.6);`,
      );
  };
  return mat;
}

export function snakeHead(skin: Skin) {
  const head = new THREE.Group();
  const headSkin = new THREE.MeshPhysicalMaterial({ color: skin.base, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25 });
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
  const dark = skin.id === "terminal";
  const eyeMat = new THREE.MeshPhysicalMaterial({ color: dark ? skin.saddle : "#0a0a0a", roughness: 0.08, clearcoat: 1 });
  const glintMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 16), eyeMat);
    eye.position.set(side * 0.31, 0.21, 0.2);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), glintMat);
    glint.position.set(side * 0.33, 0.305, 0.235);
    head.add(eye, glint);
  }
  const tongue = new THREE.Group();
  const tongueMat = new THREE.MeshStandardMaterial({ color: "#ff3b3b", roughness: 0.5 });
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
  return { head, tongue };
}
