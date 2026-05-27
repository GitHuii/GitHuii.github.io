import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function Particles() {
  const points = useRef();
  const particleCount = 95;
  const positions = useMemo(() => {
    const values = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 1 + (i % 9) * 0.42;
      const angle = i * 2.399963;
      const depth = ((i * 37) % 100) / 100 - 0.5;
      values[i * 3] = Math.cos(angle) * radius;
      values[i * 3 + 1] = Math.sin(angle * 1.17) * 2.15;
      values[i * 3 + 2] = depth * 4;
    }
    return values;
  }, []);

  useFrame(({ clock, mouse }) => {
    if (!points.current) return;
    points.current.rotation.y = clock.elapsedTime * 0.045 + mouse.x * 0.08;
    points.current.rotation.x = Math.sin(clock.elapsedTime * 0.18) * 0.08 + mouse.y * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#38bdf8" size={0.026} sizeAttenuation transparent opacity={0.58} />
    </points>
  );
}

function NeuralSphere() {
  const mesh = useRef();
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.38, 2), []);

  useFrame(({ clock, mouse }) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = clock.elapsedTime * 0.12 + mouse.y * 0.08;
    mesh.current.rotation.y = clock.elapsedTime * 0.16 + mouse.x * 0.1;
  });

  return (
    <group position={[1.2, 0.15, 0]}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.38, 3]} />
        <meshBasicMaterial color="#0f172a" wireframe transparent opacity={0.14} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.82, 32, 32]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.055} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[geometry]} />
        <lineBasicMaterial color="#64748b" transparent opacity={0.22} />
      </lineSegments>
    </group>
  );
}

function AiBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.6], fov: 48 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      className="pointer-events-none"
    >
      <ambientLight intensity={0.8} />
      <Suspense fallback={null}>
        <Particles />
        <NeuralSphere />
      </Suspense>
    </Canvas>
  );
}

export default AiBackground;
