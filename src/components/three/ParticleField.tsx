'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createRandom } from '@/lib/random';

interface ParticleFieldProps {
  count?: number;
}

export default function ParticleField({ count = 400 }: ParticleFieldProps) {
  const meshRef = useRef<THREE.Points>(null);
  
  // Generate random particle positions
  const { positions, colors, originalPositions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    const colorPalette = [
      new THREE.Color('#6366f1'), // Primary purple
      new THREE.Color('#8b5cf6'), // Violet
      new THREE.Color('#22d3ee'), // Cyan
      new THREE.Color('#f472b6'), // Pink
      new THREE.Color('#10b981'), // Emerald
    ];
    
    const random = createRandom(count);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Spread particles in a larger sphere with more variation
      const radius = 8 + random() * 20;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi) - 8;
      
      // Random color from palette with more variation
      const color = colorPalette[Math.floor(random() * colorPalette.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
      
      // More varied sizes
      sizes[i] = random() * 4 + 1;
    }
    
    return { 
      positions, 
      colors, 
      sizes,
      originalPositions: new Float32Array(positions) 
    };
  }, [count]);
  
  // Create geometry with attributes
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, colors, sizes]);
  
  // Animation loop (no mouse interaction)
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    const positionAttribute = meshRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const sizeAttribute = meshRef.current.geometry.attributes.size as THREE.BufferAttribute;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Wave motion
      const waveX = Math.sin(time * 0.5 + originalPositions[i3] * 0.15) * 1.5;
      const waveY = Math.cos(time * 0.4 + originalPositions[i3 + 1] * 0.15) * 1.5;
      const waveZ = Math.sin(time * 0.6 + originalPositions[i3 + 2] * 0.15) * 1.2;
      
      // Spiral motion
      const spiralAngle = time * 0.2 + i * 0.01;
      const spiralRadius = Math.sin(time * 0.3 + i * 0.02) * 0.5;
      const spiralX = Math.cos(spiralAngle) * spiralRadius;
      const spiralY = Math.sin(spiralAngle) * spiralRadius;
      
      positionAttribute.setXYZ(
        i,
        originalPositions[i3] + waveX + spiralX,
        originalPositions[i3 + 1] + waveY + spiralY,
        originalPositions[i3 + 2] + waveZ
      );
      
      // Pulsating size
      const baseSize = sizes[i];
      const pulsate = Math.sin(time * 2 + i * 0.1) * 0.3 + 1;
      sizeAttribute.setX(i, baseSize * pulsate);
    }
    
    positionAttribute.needsUpdate = true;
    sizeAttribute.needsUpdate = true;
    
    // Slow rotation
    meshRef.current.rotation.y = time * 0.05;
    meshRef.current.rotation.x = Math.sin(time * 0.03) * 0.2;
    meshRef.current.rotation.z = Math.cos(time * 0.02) * 0.1;
  });
  
  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
