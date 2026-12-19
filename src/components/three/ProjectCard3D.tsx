'use client';

import { useRef, useState, useCallback, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createRandom } from '@/lib/random';

interface ProjectCard3DProps {
  children: React.ReactNode;
  className?: string;
}

interface TiltState {
  rotateX: number;
  rotateY: number;
}

export default function ProjectCard3D({ children, className }: ProjectCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<TiltState>({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);
  
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setTilt({ rotateX, rotateY });
    
    // Update dynamic glow gradient angle
    if (glowRef.current) {
      glowRef.current.style.background = `linear-gradient(${45 + rotateY * 3}deg, 
        rgba(99, 102, 241, ${isHovered ? 0.5 : 0}) 0%,
        rgba(139, 92, 246, ${isHovered ? 0.3 : 0}) 25%,
        rgba(34, 211, 238, ${isHovered ? 0.4 : 0}) 50%,
        rgba(244, 114, 182, ${isHovered ? 0.3 : 0}) 75%,
        rgba(99, 102, 241, ${isHovered ? 0.5 : 0}) 100%
      )`;
    }
    
    // Update dynamic shine position
    if (shineRef.current) {
      shineRef.current.style.background = `radial-gradient(
        circle at ${50 + rotateY * 3}% ${50 + rotateX * 3}%,
        rgba(255, 255, 255, ${isHovered ? 0.1 : 0}) 0%,
        transparent 50%
      )`;
    }
  }, [isHovered]);
  
  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);
  
  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);
  
  return (
    <div
      ref={cardRef}
      className={`${className} card-3d ${isHovered ? 'card-3d--hovering' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
    >
      {/* Holographic glow effect */}
      <div
        ref={glowRef}
        className="card-3d__glow"
        style={{ opacity: isHovered ? 1 : 0 }}
      />
      
      {/* Shine effect */}
      <div
        ref={shineRef}
        className="card-3d__shine"
      />
      
      {children}
    </div>
  );
}

// Optional: Particle effect component for hover
function ParticleEffect() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const geometry = useMemo(() => {
    const particleCount = 50;
    const positions = new Float32Array(particleCount * 3);
    const random = createRandom(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (random() - 0.5) * 2;
      positions[i * 3 + 1] = (random() - 0.5) * 2;
      positions[i * 3 + 2] = (random() - 0.5) * 0.5;
    }
    
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);
  
  useFrame((state) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
  });
  
  return (
    <points ref={particlesRef} geometry={geometry}>
      <pointsMaterial
        size={0.02}
        color="#6366f1"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Mini 3D canvas for card decoration
export function CardCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 2], fov: 50 }}
      className="card-3d__canvas"
    >
      <ParticleEffect />
    </Canvas>
  );
}
