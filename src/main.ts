import * as THREE from "three";
import "./style.css";

const root = document.querySelector<HTMLDivElement>("#app");
if (!root) throw new Error("Application root #app was not found.");

const scene = new THREE.Scene();
scene.background = new THREE.Color("#91a9b8");
scene.fog = new THREE.Fog("#91a9b8", 65, 230);

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 500);
camera.position.set(0, 7, 15);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
root.append(renderer.domElement);
renderer.domElement.className = "game-canvas";

scene.add(new THREE.HemisphereLight("#e1f0ff", "#394a3b", 2.0));
const sun = new THREE.DirectionalLight("#fff0d8", 3.1);
sun.position.set(-45, 75, 30);
scene.add(sun);

const terrain = new THREE.Mesh(
  new THREE.PlaneGeometry(700, 700),
  new THREE.MeshStandardMaterial({ color: "#52664d", roughness: 1 })
);
terrain.rotation.x = -Math.PI / 2;
terrain.position.y = -0.18;
scene.add(terrain);

const mountainMaterial = new THREE.MeshStandardMaterial({ color: "#657477", roughness: 1 });
for (let i = 0; i < 18; i++) {
  const mountain = new THREE.Mesh(
    new THREE.ConeGeometry(18 + (i % 4) * 7, 35 + (i % 5) * 9, 5),
    mountainMaterial
  );
  const angle = (i / 18) * Math.PI * 2;
  mountain.position.set(Math.cos(angle) * 125, 12, Math.sin(angle) * 125);
  scene.add(mountain);
}

const routePoints = [
  new THREE.Vector3(0, 0, 70), new THREE.Vector3(-5, 0, 48),
  new THREE.Vector3(-15, 0, 25), new THREE.Vector3(-11, 0, 2),
  new THREE.Vector3(4, 0, -18), new THREE.Vector3(13, 0, -42),
  new THREE.Vector3(4, 0, -66), new THREE.Vector3(-12, 0, -88),
  new THREE.Vector3(-5, 0, -112)
];
const route = new THREE.CatmullRomCurve3(routePoints);
const routeLength = route.getLength();
const roadWidth = 12;

function routeFrame(t: number): { point: THREE.Vector3; tangent: THREE.Vector3; right: THREE.Vector3 } {
  const point = route.getPointAt(THREE.MathUtils.clamp(t, 0, 1));
  const tangent = route.getTangentAt(THREE.MathUtils.clamp(t, 0, 1)).normalize();
  const right = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
  return { point, tangent, right };
}

function makeRibbon(width: number, y: number, material: THREE.Material, offset = 0): THREE.Mesh {
  const positions: number[] = [];
  const indices: number[] = [];
  const segments = 260;
  for (let i = 0; i <= segments; i++) {
    const f = i / segments;
    const { point, right } = routeFrame(f);
    const center = point.clone().addScaledVector(right, offset);
    for (const side of [-1, 1]) {
      const v = center.clone().addScaledVector(right, side * width / 2);
      positions.push(v.x, y, v.z);
    }
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);
  return mesh;
}

makeRibbon(roadWidth + 1.6, -0.02, new THREE.MeshStandardMaterial({ color: "#77766f", roughness: 1 }));
makeRibbon(roadWidth, 0.015, new THREE.MeshStandardMaterial({ color: "#252b30", roughness: 0.94 }));

const edgeMaterial = new THREE.MeshStandardMaterial({ color: "#e4e0d5", roughness: 0.8 });
const dashMaterial = new THREE.MeshStandardMaterial({ color: "#f3e7bb", roughness: 0.8 });
for (let i = 0; i < 52; i++) {
  const t = 0.015 + i * 0.0185;
  const { point, right } = routeFrame(t);
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 2.1), dashMaterial);
  dash.position.copy(point).add(new THREE.Vector3(0, 0.055, 0));
  dash.position.y = 0.055;
  dash.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), routeFrame(t).tangent.clone().negate());
  scene.add(dash);
  for (const side of [-1, 1]) {
    const marker = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.55), edgeMaterial);
    marker.position.copy(point).addScaledVector(right, side * (roadWidth / 2 + 0.8));
    marker.position.y = 0.12;
    scene.add(marker);
  }
}

const treeMaterials = [
  new THREE.MeshStandardMaterial({ color: "#254a36", roughness: 1 }),
  new THREE.MeshStandardMaterial({ color: "#315b3e", roughness: 1 })
];
const trunkMaterial = new THREE.MeshStandardMaterial({ color: "#514033", roughness: 1 });
for (let i = 0; i < 115; i++) {
  const t = 0.025 + (i / 115) * 0.94;
  const { point, right } = routeFrame(t);
  for (const side of [-1, 1]) {
    const distance = 12 + ((i * 17 + side * 11) % 23);
    const xz = point.clone().addScaledVector(right, side * distance);
    const height = 3.5 + (i % 5) * 0.45;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, height * 0.55, 5), trunkMaterial);
    trunk.position.set(xz.x, height * 0.275, xz.z);
    scene.add(trunk);
    const crown = new THREE.Mesh(new THREE.ConeGeometry(height * 0.38, height, 6), treeMaterials[i % 2]);
    crown.position.set(xz.x, height * 0.85, xz.z);
    scene.add(crown);
  }
}

// First vehicle is a procedural placeholder model; its handling is an arcade controller.
const car = new THREE.Group();
const paint = new THREE.MeshStandardMaterial({ color: "#c83228", metalness: 0.62, roughness: 0.27 });
const glass = new THREE.MeshStandardMaterial({ color: "#172b3a", metalness: 0.25, roughness: 0.16 });
const rubber = new THREE.MeshStandardMaterial({ color: "#101215", roughness: 0.9 });
const body = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.62, 4.25), paint);
body.position.y = 0.78;
car.add(body);
const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.68, 1.9), glass);
cabin.position.set(0, 1.38, 0.12);
car.add(cabin);
const hood = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.18, 1.0), paint);
hood.position.set(0, 1.08, -1.48);
car.add(hood);
const wheels: THREE.Mesh[] = [];
for (const x of [-1.02, 1.02]) {
  for (const z of [-1.35, 1.35]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.28, 18), rubber);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, 0.48, z);
    car.add(wheel);
    wheels.push(wheel);
  }
}
const headlightMaterial = new THREE.MeshStandardMaterial({ color: "#fff0bf", emissive: "#ffd98a", emissiveIntensity: 1.2 });
for (const x of [-0.68, 0.68]) {
  const light = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.08), headlightMaterial);
  light.position.set(x, 0.86, -2.14);
  car.add(light);
}
scene.add(car);

const hud = document.createElement("section");
hud.className = "hud";
hud.innerHTML = '<div class="brand"><span class="brand-mark">RC</span><div><strong>REAL COURSE</strong><small>ALPINE DRIVE · TEST BUILD 01</small></div></div><div class="speed"><strong id="speed-value">0</strong><span>KM/H</span></div><div class="hud-bottom"><span id="gear-value">GEAR 1</span><span id="route-value">ROUTE 0%</span></div>';
root.append(hud);
const speedValue = hud.querySelector<HTMLElement>("#speed-value");
const routeValue = hud.querySelector<HTMLElement>("#route-value");
const gearValue = hud.querySelector<HTMLElement>("#gear-value");

const finishMessage = document.createElement("div");
finishMessage.className = "finish-message";
finishMessage.textContent = "COURSE TERMINÉE · APPUIE SUR R POUR RECOMMENCER";
root.append(finishMessage);

const offRoadMessage = document.createElement("div");
offRoadMessage.className = "offroad-message";
offRoadMessage.textContent = "HORS PISTE · RALENTISSEMENT";
root.append(offRoadMessage);

const message = document.createElement("div");
message.className = "hint";
message.textContent = "W / ↑ accélérer   ·   S / ↓ freiner   ·   A D / ← → tourner   ·   R recommencer";
root.append(message);

const controls = document.createElement("div");
controls.className = "touch-controls";
controls.innerHTML = '<button data-key="ArrowLeft" aria-label="Tourner à gauche">◀</button><div><button data-key="ArrowUp" aria-label="Accélérer">▲</button><button data-key="ArrowDown" aria-label="Freiner">▼</button></div><button data-key="ArrowRight" aria-label="Tourner à droite">▶</button>';
root.append(controls);

const keyboardPressed = new Set<string>();
const touchPointers = new Map<number, string>();

window.addEventListener("keydown", (event) => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();
  keyboardPressed.add(event.key.toLowerCase());
  keyboardPressed.add(event.key);
  if (event.key.toLowerCase() === "r") reset();
});
window.addEventListener("keyup", (event) => {
  keyboardPressed.delete(event.key.toLowerCase());
  keyboardPressed.delete(event.key);
});

function releasePointer(pointerId: number): void {
  touchPointers.delete(pointerId);
}

for (const button of controls.querySelectorAll<HTMLButtonElement>("button")) {
  const key = button.dataset.key!;
  button.addEventListener("pointerdown", (event: PointerEvent) => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    touchPointers.set(event.pointerId, key);
  });
  button.addEventListener("pointerup", (event: PointerEvent) => releasePointer(event.pointerId));
  button.addEventListener("pointercancel", (event: PointerEvent) => releasePointer(event.pointerId));
}
window.addEventListener("pointerup", (event) => releasePointer(event.pointerId));
window.addEventListener("pointercancel", (event) => releasePointer(event.pointerId));

function clearInputs(): void {
  keyboardPressed.clear();
  touchPointers.clear();
}
window.addEventListener("blur", clearInputs);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) clearInputs();
});

let progress = 0.035;
let lateral = 0;
let speed = 0;
let steering = 0;
let finished = false;
let lastTime = performance.now();

function reset(): void {
  progress = 0.035;
  lateral = 0;
  speed = 0;
  steering = 0;
  finished = false;
  finishMessage.classList.remove("visible");
  offRoadMessage.classList.remove("visible");
}
function isDown(...keys: string[]): boolean {
  return keys.some((key) =>
    keyboardPressed.has(key) ||
    keyboardPressed.has(key.toLowerCase()) ||
    Array.from(touchPointers.values()).includes(key)
  );
}

function resize(): void {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}
window.addEventListener("resize", resize);

function frame(now: number): void {
  requestAnimationFrame(frame);
  const dt = Math.min((now - lastTime) / 1000, 0.04);
  lastTime = now;

  let offRoad = Math.abs(lateral) > roadWidth * 0.43;
  if (!finished) {
    const throttle = isDown("ArrowUp", "w") ? 1 : 0;
    const brake = isDown("ArrowDown", "s") ? 1 : 0;
    const steerInput = (isDown("ArrowRight", "d") ? 1 : 0) - (isDown("ArrowLeft", "a") ? 1 : 0);

    speed += throttle * 23 * dt;
    speed -= brake * 38 * dt;
    speed -= (2.3 + speed * 0.055) * dt;
    speed = THREE.MathUtils.clamp(speed, 0, 48);
    steering = THREE.MathUtils.damp(steering, steerInput, 7, dt);
    lateral += steering * (2.5 + speed * 0.055) * dt;
    lateral = THREE.MathUtils.clamp(lateral, -roadWidth * 0.82, roadWidth * 0.82);

    offRoad = Math.abs(lateral) > roadWidth * 0.43;
    if (offRoad) speed = Math.max(0, speed - 27 * dt);
    progress += (speed * dt) / routeLength;
    if (progress >= 1) {
      progress = 1;
      speed = 0;
      steering = 0;
      finished = true;
      finishMessage.classList.add("visible");
    }
  }
  offRoadMessage.classList.toggle("visible", offRoad && !finished);

  const { point, tangent, right } = routeFrame(progress);
  car.position.copy(point).addScaledVector(right, lateral);
  car.position.y = 0.06;
  const yaw = Math.atan2(-tangent.x, -tangent.z);
  car.rotation.y = yaw - steering * Math.min(speed / 48, 1) * 0.11;
  for (const wheel of wheels) wheel.rotation.x -= speed * dt * 0.65;

  const follow = point.clone().addScaledVector(tangent, -10).add(new THREE.Vector3(0, 5.2, 0)).addScaledVector(right, lateral * 0.32);
  camera.position.lerp(follow, 1 - Math.exp(-4.2 * dt));
  const lookAt = point.clone().addScaledVector(tangent, 7).add(new THREE.Vector3(0, 1.1, 0));
  camera.lookAt(lookAt);

  if (speedValue) speedValue.textContent = String(Math.round(speed * 3.6));
  if (routeValue) routeValue.textContent = finished ? "ROUTE 100%" : `ROUTE ${Math.round(progress * 100)}%`;
  if (gearValue) gearValue.textContent = `GEAR ${speed < 0.25 ? "N" : Math.min(6, Math.floor(speed / 8) + 1)}`;

  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
