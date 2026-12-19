'use client';

import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { ErrorBoundary, AboutSceneFallback } from '@/components/ui/ErrorBoundary';

// Hook to get the current theme's primary color
const useThemeColor = () => {
  const [color, setColor] = useState('#f59e0b'); // Default to Amber until loaded

  useEffect(() => {
    const updateColor = () => {
      if (typeof window === 'undefined') return;
      const style = getComputedStyle(document.documentElement);
      const primary = style.getPropertyValue('--primary').trim();
      if (primary) setColor(primary);
    };

    updateColor();
    
    // Watch for theme changes on the html element
    const observer = new MutationObserver(updateColor);
    observer.observe(document.documentElement, { 
      attributes: true, 
      attributeFilter: ['data-theme'] 
    });

    return () => observer.disconnect();
  }, []);

  return color;
};

function NestedReality({ themeColor }: { themeColor: string }) {
  const sphereRef = useRef<THREE.Mesh>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Outer Sphere: Slow, expansive rotation
    if (sphereRef.current) {
      sphereRef.current.rotation.y = t * 0.1;
      sphereRef.current.rotation.z = Math.sin(t * 0.1) * 0.1;
    }

    // Middle Cube: Tech rotation
    if (cubeRef.current) {
      cubeRef.current.rotation.x = t * 0.3;
      cubeRef.current.rotation.y = t * 0.4;
    }

    // Inner Core: Stable spin
    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.5;
      coreRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        
        {/* 1. OUTER: Design (Theme Glass Sphere) */}
        <mesh ref={sphereRef}>
          <sphereGeometry args={[1.4, 64, 64]} />
          <meshPhysicalMaterial 
            color={themeColor}
            emissive={themeColor}
            emissiveIntensity={0.1}
            roughness={0}
            metalness={0.1}
            transmission={0.7}
            thickness={2}
            clearcoat={1}
            clearcoatRoughness={0}
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* 2. MIDDLE: Frontend (Wireframe Cube) */}
        <mesh ref={cubeRef}>
          <boxGeometry args={[1.6, 1.6, 1.6]} />
          <meshStandardMaterial 
            color="#ffffff"
            wireframe
            wireframeLinewidth={1.5}
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* 3. INNER: Backend (Dark Core) */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial 
            color="#0f172a"
            roughness={0.2}
            metalness={1}
            envMapIntensity={2}
          />
        </mesh>

      </Float>
    </group>
  );
}

function Scene() {
  const themeColor = useThemeColor();

  return (
    <>
      <ambientLight intensity={0.4} />
      <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={2} color="#ffffff" castShadow />
      <pointLight position={[-5, 0, -5]} intensity={1.5} color="#38bdf8" />
      <pointLight position={[5, -5, 0]} intensity={1} color={themeColor} />
      
      <NestedReality themeColor={themeColor} />
      
      <ContactShadows 
        resolution={512} 
        scale={20} 
        blur={2} 
        opacity={0.3} 
        far={10} 
        color="#000000" 
      />
    </>
  );
}

export default function AboutScene() {
  return (
    <ErrorBoundary fallback={<AboutSceneFallback />}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
        <Scene />
      </Canvas>
    </ErrorBoundary>
  );
}
