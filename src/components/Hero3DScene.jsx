import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function BarbellCore({ pointerRef }) {
  const groupRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (groupRef.current) {
      // Responsive 3D rotation & position tracking toward cursor
      const targetRotY = px * 0.85 + Math.sin(t * 0.45) * 0.1;
      const targetRotX = -py * 0.55 + Math.cos(t * 0.35) * 0.08;
      const targetRotZ = -0.14 + px * 0.18;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.08);

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, px * 0.65, 0.06);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, py * 0.4, 0.06);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.75 + px * 0.5;
    }
  });

  const plateOffsets = useMemo(
    () => [
      { x: 1.55, radius: 0.92, thickness: 0.18, color: '#18181b' },
      { x: 1.78, radius: 0.78, thickness: 0.16, color: '#f97316' },
      { x: 1.98, radius: 0.64, thickness: 0.14, color: '#27272a' },
    ],
    []
  );

  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.55}>
      <group ref={groupRef} scale={1.08}>
        {/* Main Chrome/Steel Shaft */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.075, 0.075, 4.7, 32]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Center Orange Power Ring (Echoes CoreFit Logo) */}
        <mesh ref={ringRef}>
          <torusGeometry args={[0.72, 0.045, 24, 72]} />
          <meshStandardMaterial
            color="#f97316"
            emissive="#f97316"
            emissiveIntensity={1.6}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>

        {/* Outer White Orbital Accent Ring */}
        <mesh rotation={[0.4, 0.2, 0]}>
          <torusGeometry args={[1.05, 0.015, 16, 72]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.45}
            transparent
            opacity={0.55}
          />
        </mesh>

        {/* Weight Plates (Left & Right Symmetrical) */}
        {[-1, 1].map((side) =>
          plateOffsets.map((plate, idx) => (
            <group key={`${side}-${idx}`} position={[side * plate.x, 0, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[plate.radius, plate.radius, plate.thickness, 40]} />
                <meshStandardMaterial
                  color={plate.color}
                  emissive={plate.color === '#f97316' ? '#ea580c' : '#000000'}
                  emissiveIntensity={plate.color === '#f97316' ? 0.45 : 0}
                  metalness={0.8}
                  roughness={0.28}
                />
              </mesh>
              {/* Glowing rim on main plate */}
              {idx === 0 && (
                <mesh rotation={[0, Math.PI / 2, 0]}>
                  <torusGeometry args={[plate.radius * 0.72, 0.02, 16, 48]} />
                  <meshStandardMaterial
                    color="#f97316"
                    emissive="#f97316"
                    emissiveIntensity={1.4}
                  />
                </mesh>
              )}
            </group>
          ))
        )}
      </group>
    </Float>
  );
}

export default function Hero3DScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updatePointer = (clientX, clientY) => {
      pointerRef.current.x = (clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((clientY / window.innerHeight) * 2 - 1);
    };

    const handleMouseMove = (e) => updatePointer(e.clientX, e.clientY);
    const handleTouchMove = (e) => {
      if (e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-75 sm:opacity-85">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0.2, isMobile ? 6.8 : 5.6], fov: 44 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} color="#ffffff" />
        <pointLight position={[-4, -2, 3]} intensity={3.2} color="#f97316" />
        <pointLight position={[3, 2, 2]} intensity={2.2} color="#fb923c" />

        <BarbellCore pointerRef={pointerRef} />

        <Sparkles
          count={isMobile ? 28 : 65}
          scale={[9, 5, 4]}
          size={isMobile ? 2.0 : 2.4}
          speed={0.45}
          color="#f97316"
          opacity={0.7}
        />
      </Canvas>
    </div>
  );
}
