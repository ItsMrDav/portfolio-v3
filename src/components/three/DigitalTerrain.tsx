'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function DigitalTerrain() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create geometry with more segments for smoother waves
  const geometry = useMemo(() => new THREE.PlaneGeometry(30, 30, 62, 62), []);
  
  // Store original positions for reference
  const originalPositions = useMemo(() => {
    return geometry.attributes.position.array.slice(); 
  }, [geometry]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (meshRef.current) {
      const positions = meshRef.current.geometry.attributes.position;
      const count = positions.count;
      
      for (let i = 0; i < count; i++) {
        const x = originalPositions[i * 3];
        const y = originalPositions[i * 3 + 1];
        
        // Create wave effect
        // Combine multiple sine waves for more complex terrain
        const z = 
          Math.sin(x * 0.3 + time * 0.5) * 0.8 + 
          Math.sin(y * 0.4 + time * 0.4) * 0.8 +
          Math.sin((x + y) * 0.2 + time * 0.2) * 0.5;
          
        positions.setZ(i, z);
      }
      
      positions.needsUpdate = true;
      
      // Rotate the entire terrain slightly for better perspective
      // meshRef.current.rotation.x = -Math.PI / 2.5;
      // meshRef.current.rotation.z = time * 0.05;
    }
  });

  return (
    <group position={[0, -5, -5]} rotation={[-Math.PI / 2.2, 0, 0]}>
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial 
          color="#4f46e5" 
          wireframe 
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Ghost mesh for glow effect */}
      <mesh geometry={geometry} position={[0, 0, -0.2]}>
        <meshBasicMaterial
          color="#818cf8"
          wireframe
          transparent
          opacity={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
