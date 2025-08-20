import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Cylinder } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

const Robot = () => {
  const robotRef = useRef<THREE.Group>(null);
  const eyeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (robotRef.current) {
      robotRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      robotRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
    if (eyeRef.current) {
      eyeRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.05);
    }
  });

  return (
    <group ref={robotRef}>
      {/* Body */}
      <Box args={[1.5, 2, 1]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#4F46E5" metalness={0.8} roughness={0.2} />
      </Box>
      
      {/* Head */}
      <Box args={[1.2, 1.2, 1.2]} position={[0, 1.6, 0]}>
        <meshStandardMaterial color="#6366F1" metalness={0.8} roughness={0.2} />
      </Box>
      
      {/* Eyes */}
      <Sphere ref={eyeRef} args={[0.15]} position={[-0.3, 1.8, 0.5]}>
        <meshStandardMaterial color="#00D4AA" emissive="#00D4AA" emissiveIntensity={0.5} />
      </Sphere>
      <Sphere args={[0.15]} position={[0.3, 1.8, 0.5]}>
        <meshStandardMaterial color="#00D4AA" emissive="#00D4AA" emissiveIntensity={0.5} />
      </Sphere>
      
      {/* Arms */}
      <Cylinder args={[0.2, 0.2, 1.5]} position={[-1, 0.5, 0]} rotation={[0, 0, Math.PI / 4]}>
        <meshStandardMaterial color="#4F46E5" metalness={0.8} roughness={0.2} />
      </Cylinder>
      <Cylinder args={[0.2, 0.2, 1.5]} position={[1, 0.5, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <meshStandardMaterial color="#4F46E5" metalness={0.8} roughness={0.2} />
      </Cylinder>
      
      {/* Legs */}
      <Cylinder args={[0.25, 0.25, 1.5]} position={[-0.4, -1.5, 0]}>
        <meshStandardMaterial color="#4F46E5" metalness={0.8} roughness={0.2} />
      </Cylinder>
      <Cylinder args={[0.25, 0.25, 1.5]} position={[0.4, -1.5, 0]}>
        <meshStandardMaterial color="#4F46E5" metalness={0.8} roughness={0.2} />
      </Cylinder>
      
      {/* Antenna */}
      <Cylinder args={[0.05, 0.05, 0.8]} position={[0, 2.6, 0]}>
        <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
      </Cylinder>
      <Sphere args={[0.1]} position={[0, 3.1, 0]}>
        <meshStandardMaterial color="#FF6B6B" emissive="#FF6B6B" emissiveIntensity={0.3} />
      </Sphere>
    </group>
  );
};

const AIRobot = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full h-96 relative"
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4F46E5" />
        <Robot />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
      
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg blur-xl"></div>
    </motion.div>
  );
};

export default AIRobot;