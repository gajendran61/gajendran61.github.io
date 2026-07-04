import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SpherePoints: React.FC = () => {
  const pointsRef = useRef<THREE.Group>(null);
  const count = 280;

  // Distribute points on a sphere using the Golden Spiral method
  const [positions, lineIndices] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const radius = 2.4;

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }

    // Connect close points
    const indices: number[] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        // Define maximum proximity link distance
        if (dist < 0.75 && Math.random() < 0.3) {
          indices.push(i, j);
        }
      }
    }

    return [pos, new Uint16Array(indices)];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Rotation of neural sphere
    pointsRef.current.rotation.y = t * 0.12;
    pointsRef.current.rotation.x = t * 0.04;
    
    // Soft organic breathing scale effect
    const pulse = 1 + Math.sin(t * 1.8) * 0.04;
    pointsRef.current.scale.set(pulse, pulse, pulse);
  });

  return (
    <group ref={pointsRef}>
      {/* Node Dots */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#22D3EE"
          size={0.065}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.85}
        />
      </points>

      {/* Connection Lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="index"
            args={[lineIndices, 1]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#7C3AED"
          transparent={true}
          opacity={0.3}
          linewidth={1}
        />
      </lineSegments>
    </group>
  );
};

const InnerCore: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    // Rotate opposite direction
    meshRef.current.rotation.y = -t * 0.08;
    meshRef.current.rotation.z = t * 0.03;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.3, 2]} />
      <meshBasicMaterial
        color="#3B82F6"
        wireframe={true}
        transparent={true}
        opacity={0.14}
      />
    </mesh>
  );
};

const Scene: React.FC = () => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 3, 5]} intensity={0.6} />
      <SpherePoints />
      <InnerCore />
    </>
  );
};

export const HeroThreeD: React.FC = () => {
  return (
    <div className="w-full h-[400px] md:h-[550px] relative select-none">
      {/* Glowing backdrop spotlight */}
      <div className="absolute inset-0 bg-radial from-primary-accent/15 via-transparent to-transparent blur-3xl pointer-events-none rounded-full w-[80%] h-[80%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      
      <Suspense fallback={<FallbackUI />}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          style={{ width: '100%', height: '100%' }}
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
};

// Fallback UI if WebGL is unsupported/loading
const FallbackUI: React.FC = () => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-64 h-64 md:w-80 md:h-80 border-2 border-dashed border-primary-accent/40 rounded-full animate-[spin_40s_linear_infinite] flex items-center justify-center">
        <div className="absolute w-48 h-48 border-2 border-dotted border-highlight/40 rounded-full animate-[spin_25s_linear_infinite_reverse]" />
        <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary-accent/20 to-secondary-accent/20 backdrop-blur-md flex items-center justify-center text-center p-4 border border-white/10">
          <div className="w-4 h-4 rounded-full bg-highlight animate-ping" />
        </div>
      </div>
    </div>
  );
};
export default HeroThreeD;
