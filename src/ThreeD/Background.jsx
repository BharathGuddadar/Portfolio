import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PointMaterial, Points } from '@react-three/drei';
import '../styles/Background.css';

const Particles = () => {
  const pointsRef = useRef();

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.035;
      pointsRef.current.rotation.x += delta * 0.01;
    }
  });

  const particleCount = useMemo(() => {
    if (typeof window === 'undefined') return 1400;
    return window.innerWidth < 768 ? 650 : 1400;
  }, []);

  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 18;
      positions[i + 1] = (Math.random() - 0.5) * 18;
      positions[i + 2] = (Math.random() - 0.5) * 16;
    }
    return positions;
  }, [particleCount]);

  return (
    <Points ref={pointsRef} positions={particles} frustumCulled={false}>
      <PointMaterial
        color="#b8b5ff"
        size={0.024}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </Points>
  );
};

const AnimatedBackground = () => {
  return (
    <div className="canvas-container" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: false, powerPreference: 'low-power' }}
        style={{ background: '#06060b' }}
      >
        <Particles />
      </Canvas>
    </div>
  );
};

export default AnimatedBackground;
