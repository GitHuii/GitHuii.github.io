<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import * as THREE from "three";

const canvasRef = ref(null);
let renderer;
let scene;
let camera;
let frameId;
let particles;
let sphereGroup;

function createParticles() {
  const particleCount = 95;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i += 1) {
    const radius = 1 + (i % 9) * 0.42;
    const angle = i * 2.399963;
    const depth = ((i * 37) % 100) / 100 - 0.5;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = Math.sin(angle * 1.17) * 2.15;
    positions[i * 3 + 2] = depth * 4;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: "#38bdf8",
      size: 0.026,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.58,
    }),
  );
}

function createNeuralSphere() {
  const group = new THREE.Group();
  group.position.set(1.2, 0.15, 0);

  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.38, 3),
    new THREE.MeshBasicMaterial({
      color: "#0f172a",
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    }),
  );

  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(0.82, 32, 32),
    new THREE.MeshBasicMaterial({
      color: "#7dd3fc",
      transparent: true,
      opacity: 0.055,
    }),
  );

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.38, 2)),
    new THREE.LineBasicMaterial({
      color: "#64748b",
      transparent: true,
      opacity: 0.22,
    }),
  );

  group.add(wire, glow, edges);
  return group;
}

function resize() {
  if (!renderer || !camera || !canvasRef.value) return;

  const { clientWidth, clientHeight } = canvasRef.value;
  renderer.setSize(clientWidth, clientHeight, false);
  camera.aspect = clientWidth / clientHeight;
  camera.updateProjectionMatrix();
}

function animate() {
  const elapsed = performance.now() / 1000;

  if (particles) {
    particles.rotation.y = elapsed * 0.045;
    particles.rotation.x = Math.sin(elapsed * 0.18) * 0.08;
  }

  if (sphereGroup) {
    sphereGroup.rotation.x = elapsed * 0.12;
    sphereGroup.rotation.y = elapsed * 0.16;
  }

  renderer.render(scene, camera);
  frameId = requestAnimationFrame(animate);
}

onMounted(() => {
  renderer = new THREE.WebGLRenderer({
    canvas: canvasRef.value,
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(0, 0, 5.6);

  particles = createParticles();
  sphereGroup = createNeuralSphere();
  scene.add(particles, sphereGroup);

  resize();
  window.addEventListener("resize", resize);
  animate();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frameId);
  window.removeEventListener("resize", resize);
  scene?.traverse((object) => {
    object.geometry?.dispose?.();
    object.material?.dispose?.();
  });
  renderer?.dispose();
});
</script>

<template>
  <canvas ref="canvasRef" class="pointer-events-none h-full w-full" aria-hidden="true" />
</template>
