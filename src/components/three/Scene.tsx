'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { Preload } from '@react-three/drei';
import ParticleField from './ParticleField';
import DigitalTerrain from './DigitalTerrain';
import { ErrorBoundary, Scene3DFallback } from '@/components/ui/ErrorBoundary';

interface SceneProps {
  className?: string;
}

export default function Scene({ className }: SceneProps) {
  return (
    <div className={className} style={{ width: '100%', height: '100%' }}>
      <ErrorBoundary fallback={<Scene3DFallback />}>
        <Canvas
          shadows
          camera={{ position: [0, 0, 5], fov: 75 }}
          dpr={[1, 2]}
          gl={{ 
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
          }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={0.5} color="#7c3aed" />
            <pointLight position={[-10, -10, -10]} intensity={0.3} color="#22d3ee" />
            
            <fog attach="fog" args={['#0a0a0f', 8, 30]} />
            
            <ParticleField count={300} />
            <DigitalTerrain />
            
            <Preload all />
          </Suspense>
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
