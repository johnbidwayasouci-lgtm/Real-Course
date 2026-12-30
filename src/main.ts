import * as THREE from "three";
import "./style.css";

const root = document.querySelector<HTMLDivElement>("#app");

if (!root) {
  throw new Error("Application root #app was not found.");
}

const canvas = document.createElement("canvas");
canvas.className = "game-canvas";
canvas.setAttribute("aria-label", "Scène 3D de Real Course");
root.append(canvas);

const scene = new THREE.Scene();
scene.background = new THREE.Color("#101a25");
scene.fog = new THREE.Fog("#101a25", 28, 110);

const camera = new THREE.PerspectiveCamera(
  55,
  window.innerWidth / window.innerHeight,
  0.1,
  250
);
camera.position.set(0, 7, 14);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: "high-performance"
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;

const ambient = new THREE.HemisphereLight("#c8dcff", "#26313b", 1.7);
scene.add(ambient);

const sun = new THREE.DirectionalLight("#fff0d8", 2.4);
sun.position.set(-8, 14, 7);
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshStandardMaterial({ color: "#263b3a", roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.04;
scene.add(ground);

const placeholder = new THREE.Mesh(
  new THREE.BoxGeometry(2.2, 0.7, 4.2),
  new THREE.MeshStandardMaterial({
    color: "#d94a35",
    metalness: 0.55,
    roughness: 0.32
  })
);
placeholder.position.set(0, 0.55, 0);
scene.add(placeholder);

const status = document.createElement("div");
status.className = "boot-status";
status.innerHTML = '<span class="status-dot"></span><span>Fondations 3D initialisées</span>';
root.append(status);

function resize(): void {
  const width = window.innerWidth;
  const height = window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

window.addEventListener("resize", resize);

function frame(): void {
  requestAnimationFrame(frame);
  placeholder.rotation.y += 0.002;
  renderer.render(scene, camera);
}

frame();