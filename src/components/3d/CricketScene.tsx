"use client";
import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial, Torus, Sphere } from "@react-three/drei";
import * as THREE from "three";

/* ── Cricket Ball ───────────────────────────────── */
function CricketBall({ position }: { position: [number, number, number] }) {
  const ballRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ballRef.current) {
      ballRef.current.rotation.x += delta * 0.6;
      ballRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={1.2}>
      <group position={position}>
        {/* Ball body */}
        <mesh ref={ballRef} castShadow>
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial
            color="#8B1A1A"
            roughness={0.25}
            metalness={0.15}
            emissive="#3a0000"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Seam - horizontal ring */}
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[1.01, 0.025, 8, 120]} />
          <meshStandardMaterial color="#f5c518" emissive="#c8940a" emissiveIntensity={0.5} />
        </mesh>

        {/* Seam - vertical arc */}
        <mesh rotation={[0, Math.PI / 2, Math.PI / 4]}>
          <torusGeometry args={[1.01, 0.020, 8, 60, Math.PI]} />
          <meshStandardMaterial color="#f5c518" emissive="#c8940a" emissiveIntensity={0.5} />
        </mesh>

        {/* Glow halo */}
        <mesh scale={1.15}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#ff2020" transparent opacity={0.04} side={THREE.BackSide} />
        </mesh>
      </group>
    </Float>
  );
}

/* ── Floating Bat ───────────────────────────────── */
function CricketBat({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
      groupRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={[0, 0, -0.5]}>
      {/* Blade */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[0.6, 2.4, 0.12]} />
        <meshStandardMaterial
          color="#c8a87a"
          roughness={0.6}
          metalness={0.1}
          emissive="#3d2a10"
          emissiveIntensity={0.2}
        />
      </mesh>
      {/* Handle */}
      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 1.6, 12]} />
        <meshStandardMaterial color="#2c1810" roughness={0.9} />
      </mesh>
      {/* Neon outline glow */}
      <mesh position={[0, 1.2, 0]} scale={1.04}>
        <boxGeometry args={[0.6, 2.4, 0.12]} />
        <meshBasicMaterial color="#00ff88" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

/* ── Wickets ────────────────────────────────────── */
function Wickets({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.7 + 1) * 0.15;
    }
  });

  const stumps = [-0.25, 0, 0.25];
  return (
    <group ref={groupRef} position={position}>
      {stumps.map((x, i) => (
        <mesh key={i} position={[x, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 1.8, 10]} />
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#00a8cc"
            emissiveIntensity={1.5}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
      ))}
      {/* Bail 1 */}
      <mesh position={[-0.125, 0.93, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.28, 8]} />
        <meshStandardMaterial color="#ffd700" emissive="#cc9900" emissiveIntensity={1} />
      </mesh>
      {/* Bail 2 */}
      <mesh position={[0.125, 0.93, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.28, 8]} />
        <meshStandardMaterial color="#ffd700" emissive="#cc9900" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

/* ── Neon Rings ─────────────────────────────────── */
function NeonRing({
  radius,
  color,
  speed,
  tilt,
}: {
  radius: number;
  color: string;
  speed: number;
  tilt: [number, number, number];
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * speed;
      ref.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
    }
  });
  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, 0.025, 8, 80]} />
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </mesh>
  );
}

/* ── Floating Particles ─────────────────────────── */
function Particles({ count = 400 }) {
  const posRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const neonColors = [
      [0, 0.83, 1],     // cyan
      [0.66, 0.33, 0.97], // purple
      [0, 1, 0.53],     // green
      [1, 0.18, 0.47],  // pink
    ];
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 24;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16;
      const c = neonColors[Math.floor(Math.random() * neonColors.length)];
      col[i * 3]     = c[0];
      col[i * 3 + 1] = c[1];
      col[i * 3 + 2] = c[2];
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (posRef.current) {
      posRef.current.rotation.y = state.clock.elapsedTime * 0.025;
      posRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={posRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
      />
    </points>
  );
}

/* ── Scene lights ───────────────────────────────── */
function SceneLights() {
  const light1 = useRef<THREE.PointLight>(null);
  const light2 = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (light1.current) {
      light1.current.position.x = Math.sin(t * 0.5) * 5;
      light1.current.position.z = Math.cos(t * 0.5) * 5;
    }
    if (light2.current) {
      light2.current.position.x = Math.sin(t * 0.3 + Math.PI) * 4;
      light2.current.position.z = Math.cos(t * 0.3 + Math.PI) * 4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} color="#1a1a3e" />
      <pointLight ref={light1} position={[5, 3, 0]} intensity={8} color="#00d4ff" />
      <pointLight ref={light2} position={[-5, 2, 0]} intensity={6} color="#a855f7" />
      <pointLight position={[0, -3, 4]} intensity={4} color="#00ff88" />
      <directionalLight position={[0, 8, 2]} intensity={1.5} color="#ffffff" />
    </>
  );
}

/* ── Camera rig ─────────────────────────────────── */
function CameraRig() {
  const { camera } = useThree();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    camera.position.x = Math.sin(t * 0.12) * 0.8;
    camera.position.y = Math.sin(t * 0.08) * 0.4 + 0.5;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ── Main exported scene ────────────────────────── */
export function CricketScene() {
  return (
    <Canvas
      camera={{ position: [0, 1, 8], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <SceneLights />
        <CameraRig />

        {/* Stars in background */}
        <Stars
          radius={60}
          depth={30}
          count={800}
          factor={3}
          saturation={0.5}
          fade
          speed={0.5}
        />

        {/* Neon rings */}
        <NeonRing radius={4.5} color="#00d4ff" speed={0.18} tilt={[0.4, 0, 0]} />
        <NeonRing radius={5.8} color="#a855f7" speed={-0.12} tilt={[0.6, 0.3, 0.2]} />
        <NeonRing radius={3.2} color="#00ff88" speed={0.22} tilt={[Math.PI / 3, 0, 0.4]} />

        {/* Cricket objects */}
        <CricketBall position={[0, 0, 0]} />
        <CricketBat position={[3, 0.5, -1]} />
        <Wickets position={[-3, -0.5, -1]} />

        {/* Floating particles */}
        <Particles count={500} />
      </Suspense>
    </Canvas>
  );
}
