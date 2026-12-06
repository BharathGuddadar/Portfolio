import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useTexture } from '@react-three/drei';
import '../styles/Earth.css';
import EarthTexture from './textures/earth.jpg';

const RotatingEarth = () => {
  const earthRef = useRef();
  const texture = useTexture(EarthTexture);

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.28;
    }
  });

  return (
    <group>
      <mesh ref={earthRef}>
        <sphereGeometry args={[2.05, 48, 48]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.75}
          metalness={0.12}
        />
      </mesh>
      <mesh rotation={[0.35, 0.2, 0.4]}>
        <torusGeometry args={[2.55, 0.012, 16, 100]} />
        <meshBasicMaterial color="#928cff" transparent opacity={0.35} />
      </mesh>
    </group>
  );
};

const Earth = () => {
  return (
    <div className="earth-container" aria-label="Interactive 3D Earth">
      <Canvas
        className="earth-canvas"
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.4], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 3, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4, -2, -3]} intensity={0.6} color="#928cff" />
        <Suspense fallback={null}>
          <RotatingEarth />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
};

export default Earth;
