import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh, Group } from "three";

function Core() {
  const ref = useRef<Mesh>(null);
  const ring = useRef<Group>(null);
  useFrame((s, d) => {
    if (ref.current) {
      ref.current.rotation.y += d * 0.3;
      ref.current.rotation.x += d * 0.1;
    }
    if (ring.current) {
      ring.current.rotation.z += d * 0.2;
      ring.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.3) * 0.4 + 1.1;
      ring.current.position.x = s.pointer.x * 0.4;
      ring.current.position.y = s.pointer.y * 0.3;
    }
  });
  return (
    <group ref={ring}>
      <Float speed={2} floatIntensity={1.2}>
        <mesh ref={ref}>
          <icosahedronGeometry args={[1.4, 1]} />
          <MeshDistortMaterial color="#ffffff" wireframe distort={0.35} speed={2} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.4, 0.015, 16, 200]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.9, 0.008, 16, 200]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 50 }} dpr={[1, 1.5]}>
      <fog attach="fog" args={["#000000", 6, 18]} />
      <ambientLight intensity={0.5} />
      <Core />
      <Stars radius={60} depth={40} count={3000} factor={3} fade speed={1.5} />
      <Sparkles count={120} scale={[14, 8, 6]} size={2} speed={0.6} color="#ffffff" />
    </Canvas>
  );
}
