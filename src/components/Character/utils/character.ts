import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

/* =======================================================================
   GIRL-IN-HIJAB RESTYLE  —  tweak these to fine-tune from a screenshot
   ======================================================================= */
const HIJAB_COLOR = "#93a06d"; // sage-green scarf
const OUTER_COLOR = "#0d0d0d"; // black top / outer layer (BODY.SHIRT, CAPs)
const DRESS_COLOR = "#e0a92e"; // mustard dress (Pant)
const HAIR_COLOR = "#0d0d0d"; // black hair

const SHOW_HIJAB = true; // false = no scarf
const SHOW_HAIR = false; // true = show the (black) hair

const DEBUG = false; // true = print every mesh/material name to the console

const HIJAB = {
  scale: 1.16, // overall size vs. the head (1 = exactly head-sized)
  lift: 0.0, // nudge up(+)/down(-) along head axis, in head units
  openHalfDeg: 46, // half-angle of the face opening (bigger = more face shown)
  openTop: 0.45, // how high the opening reaches (lower = crown stays covered)
  drapeStart: -0.15, // where the shoulder drape begins (dir.y threshold)
  drapeLen: 1.4, // how far the scarf falls past the head
  drapeOut: 0.35, // how much it flares onto the shoulders
  roughness: 0.92, // cloth (high = matte)
};
/* ======================================================================= */

const norm = (s?: string) =>
  (s || "").replace(/[\s._:\-/[\]]/g, "").toLowerCase();

// candidate names checked for a node: its name, its glTF name, its geometry name
const nameMatches = (o: THREE.Object3D, targets: string[]) => {
  const cands = [o.name, (o as any).userData?.name, (o as any).geometry?.name]
    .filter(Boolean)
    .map(norm);
  const t = targets.map(norm);
  return cands.some((c) => t.includes(c));
};

const findByName = (
  root: THREE.Object3D,
  names: string[]
): THREE.Object3D | null => {
  let found: THREE.Object3D | null = null;
  root.traverse((o) => {
    if (!found && nameMatches(o, names)) found = o;
  });
  return found;
};

const materialNames = (m: any): string[] =>
  Array.isArray(m) ? m.map((x) => x?.name) : [m?.name];

// find meshes by the name of (one of) their materials — stable across renames
const findMeshesByMaterial = (
  root: THREE.Object3D,
  matNames: string[]
): THREE.Mesh[] => {
  const want = matNames.map(norm);
  const out: THREE.Mesh[] = [];
  root.traverse((o: any) => {
    if (o.isMesh && o.material) {
      if (materialNames(o.material).map(norm).some((n) => want.includes(n)))
        out.push(o);
    }
  });
  return out;
};

const recolorMeshes = (meshes: THREE.Mesh[], hex: string) => {
  const color = new THREE.Color(hex);
  meshes.forEach((c: any) => {
    if (!c.material) return;
    const clone = (m: THREE.Material) => {
      const nm = (m as THREE.MeshStandardMaterial).clone() as THREE.MeshStandardMaterial;
      nm.color = color.clone();
      if (nm.map) nm.map = null as any; // drop baked texture so the color reads true
      return nm;
    };
    c.material = Array.isArray(c.material)
      ? c.material.map(clone)
      : clone(c.material);
  });
};

const meshesUnder = (node: THREE.Object3D | null): THREE.Mesh[] => {
  if (!node) return [];
  const out: THREE.Mesh[] = [];
  node.traverse((c: any) => {
    if (c.isMesh) out.push(c);
  });
  return out;
};

// Build an ellipsoidal hood (the hijab) with a face opening + shoulder drape.
const buildHoodGeometry = (radii: THREE.Vector3, fwd: THREE.Vector3) => {
  const latSeg = 26;
  const lonSeg = 30;
  const dirAt = (i: number, j: number) => {
    const theta = (i / latSeg) * Math.PI;
    const phi = (j / lonSeg) * Math.PI * 2;
    return new THREE.Vector3(
      Math.sin(theta) * Math.cos(phi),
      Math.cos(theta),
      Math.sin(theta) * Math.sin(phi)
    );
  };

  const positions: number[] = [];
  for (let i = 0; i <= latSeg; i++) {
    for (let j = 0; j <= lonSeg; j++) {
      const dir = dirAt(i, j);
      let x = dir.x * radii.x;
      let y = dir.y * radii.y;
      let z = dir.z * radii.z;
      if (dir.y < HIJAB.drapeStart) {
        const t = (HIJAB.drapeStart - dir.y) / (1 + HIJAB.drapeStart);
        y -= t * radii.y * HIJAB.drapeLen;
        x *= 1 + t * HIJAB.drapeOut;
        z *= 1 + t * HIJAB.drapeOut;
      }
      positions.push(x, y, z);
    }
  }

  const cosOpen = Math.cos(THREE.MathUtils.degToRad(HIJAB.openHalfDeg));
  const inOpening = (i: number, j: number) => {
    const d = dirAt(i, j);
    return d.dot(fwd) > cosOpen && d.y < HIJAB.openTop;
  };
  const lin = (i: number, j: number) => i * (lonSeg + 1) + j;

  const index: number[] = [];
  for (let i = 0; i < latSeg; i++) {
    for (let j = 0; j < lonSeg; j++) {
      const corners: [number, number][] = [
        [i, j],
        [i, j + 1],
        [i + 1, j + 1],
        [i + 1, j],
      ];
      if (corners.every(([a, b]) => inOpening(a, b))) continue;
      const a = lin(i, j);
      const b = lin(i, j + 1);
      const c = lin(i + 1, j + 1);
      const d = lin(i + 1, j);
      index.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(index);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
};

const addHijab = (character: THREE.Object3D, hairMeshes: THREE.Mesh[]) => {
  character.updateWorldMatrix(true, true);
  const headBone = findByName(character, ["spine006", "spine.006"]);
  if (!headBone) {
    console.warn("Hijab: head bone (spine006) not found, skipping.");
    return;
  }

  // measure the head: prefer the hair, else the face/head area
  const ref =
    hairMeshes[0] ||
    findByName(character, ["Face002", "Face.002", "Head", "head"]);
  const box = new THREE.Box3();
  if (ref) box.setFromObject(ref);
  let centerW: THREE.Vector3;
  let sizeW: THREE.Vector3;
  if (!box.isEmpty()) {
    centerW = box.getCenter(new THREE.Vector3());
    sizeW = box.getSize(new THREE.Vector3());
  } else {
    const full = new THREE.Box3().setFromObject(character);
    const fs = full.getSize(new THREE.Vector3());
    const head = Math.max(fs.x, fs.y, fs.z) * 0.12;
    centerW = headBone.getWorldPosition(new THREE.Vector3());
    sizeW = new THREE.Vector3(head, head, head);
  }

  const invHead = new THREE.Matrix4().copy(headBone.matrixWorld).invert();
  const centerLocal = centerW.clone().applyMatrix4(invHead);
  const headScale = new THREE.Vector3();
  headBone.matrixWorld.decompose(
    new THREE.Vector3(),
    new THREE.Quaternion(),
    headScale
  );
  const radii = new THREE.Vector3(
    (sizeW.x * 0.5 * HIJAB.scale) / headScale.x,
    (sizeW.y * 0.5 * HIJAB.scale) / headScale.y,
    (sizeW.z * 0.5 * HIJAB.scale) / headScale.z
  );

  const face = findByName(character, ["Face002", "Face.002"]) || headBone;
  const faceW = face.getWorldPosition(new THREE.Vector3());
  const headQuatInv = headBone
    .getWorldQuaternion(new THREE.Quaternion())
    .invert();
  const fwd = faceW.clone().sub(centerW).applyQuaternion(headQuatInv);
  fwd.y *= 0.4;
  if (fwd.lengthSq() < 1e-6) fwd.set(0, 0, 1);
  fwd.normalize();

  const geo = buildHoodGeometry(radii, fwd);
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(HIJAB_COLOR),
    roughness: HIJAB.roughness,
    metalness: 0,
    side: THREE.DoubleSide,
  });
  const hijab = new THREE.Mesh(geo, mat);
  hijab.name = "Hijab";
  hijab.castShadow = true;
  hijab.receiveShadow = true;
  hijab.frustumCulled = false; // bone-parented meshes get wrongly culled otherwise
  hijab.position
    .copy(centerLocal)
    .add(new THREE.Vector3(0, HIJAB.lift * radii.y, 0));

  headBone.add(hijab);
  if (DEBUG)
    console.log("Hijab added. radii:", radii, "fwd:", fwd, "center:", centerLocal);
};

const styleAsHijabiGirl = (character: THREE.Object3D) => {
  if (DEBUG) {
    const rows: any[] = [];
    character.traverse((o: any) => {
      if (o.isMesh)
        rows.push({
          name: o.name,
          geo: o.geometry?.name,
          mats: materialNames(o.material).join(","),
        });
    });
    console.table(rows);
  }

  // Outfit (node-name based; shirt & pant share a material so can't use material here)
  recolorMeshes(meshesUnder(findByName(character, ["BODY.SHIRT"])), OUTER_COLOR);
  recolorMeshes(meshesUnder(findByName(character, ["CAP.001"])), OUTER_COLOR);
  recolorMeshes(meshesUnder(findByName(character, ["CAP.002"])), OUTER_COLOR);
  recolorMeshes(meshesUnder(findByName(character, ["Pant"])), DRESS_COLOR);

  // Hair: find by node name OR by its unique material, then recolor + hide
  const hairByName = meshesUnder(findByName(character, ["Hair"]));
  const hairByMat = findMeshesByMaterial(character, ["Material.007"]);
  const hairMeshes = Array.from(new Set([...hairByName, ...hairByMat]));
  recolorMeshes(hairMeshes, HAIR_COLOR);
  hairMeshes.forEach((m) => (m.visible = SHOW_HAIR));

  if (DEBUG) console.log("hair meshes found:", hairMeshes.map((m) => m.name));

  if (SHOW_HIJAB) addHijab(character, hairMeshes);
};

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>((resolve, reject) => {
      (async () => {
        try {
          const encryptedBlob = await decryptFile(
            "/models/character.enc?v=2",
            "MyCharacter12"
          );
          const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

          let character: THREE.Object3D;
          loader.load(
            blobUrl,
            async (gltf) => {
              character = gltf.scene;
              await renderer.compileAsync(character, camera, scene);
              character.traverse((child: any) => {
                if (child.isMesh) {
                  const mesh = child as THREE.Mesh;
                  child.castShadow = true;
                  child.receiveShadow = true;
                  mesh.frustumCulled = true;
                }
              });

              // ---- turn the character into a girl wearing a hijab ----
              try {
                styleAsHijabiGirl(character);
              } catch (e) {
                console.error("Hijab styling failed:", e);
              }

              resolve(gltf);
              setCharTimeline(character, camera);
              setAllTimeline();
              character!.getObjectByName("footR")!.position.y = 3.36;
              character!.getObjectByName("footL")!.position.y = 3.36;

              dracoLoader.dispose();
            },
            undefined,
            (error) => {
              console.error("Error loading GLTF model:", error);
              reject(error);
            }
          );
        } catch (err) {
          reject(err);
          console.error(err);
        }
      })();
    });
  };

  return { loadCharacter };
};

export default setCharacter;
