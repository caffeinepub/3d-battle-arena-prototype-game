import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useBox } from '@react-three/cannon';
import * as THREE from 'three';
import { useGame } from './GameProvider';

interface TargetProps {
  position: [number, number, number];
  onHit: () => void;
}

function Target({ position, onHit }: TargetProps) {
  const [ref, api] = useBox(() => ({
    type: 'Static',
    position,
    args: [1, 1.5, 1],
    collisionFilterGroup: 1,
    collisionFilterMask: 2,
  }));

  const [isHit, setIsHit] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    const unsubscribe = api.collisionResponse.subscribe((response) => {
      if (response && !isHit) {
        setIsHit(true);
        onHit();
      }
    });
    return unsubscribe;
  }, [api, isHit, onHit]);

  useFrame((state) => {
    if (meshRef.current && !isHit) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  if (isHit) {
    return null;
  }

  return (
    <mesh ref={ref} castShadow receiveShadow>
      <boxGeometry args={[1, 1.5, 1]} />
      <meshStandardMaterial color="#ff4444" emissive="#ff0000" emissiveIntensity={0.3} />
      <mesh ref={meshRef} position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#ffaa00" emissive="#ff6600" emissiveIntensity={0.5} />
      </mesh>
    </mesh>
  );
}

export function Targets() {
  const { addScore, addAmmo } = useGame();
  const [targets, setTargets] = useState([
    { id: 1, position: [8, 0.75, -8] as [number, number, number] },
    { id: 2, position: [-8, 0.75, -8] as [number, number, number] },
    { id: 3, position: [8, 0.75, 8] as [number, number, number] },
    { id: 4, position: [-8, 0.75, 8] as [number, number, number] },
    { id: 5, position: [0, 0.75, -10] as [number, number, number] },
  ]);

  const handleHit = (id: number) => {
    setTargets((prev) => prev.filter((t) => t.id !== id));
    addScore(100);
    addAmmo(5);
  };

  useEffect(() => {
    if (targets.length === 0) {
      const timer = setTimeout(() => {
        setTargets([
          { id: Date.now() + 1, position: [8, 0.75, -8] as [number, number, number] },
          { id: Date.now() + 2, position: [-8, 0.75, -8] as [number, number, number] },
          { id: Date.now() + 3, position: [8, 0.75, 8] as [number, number, number] },
          { id: Date.now() + 4, position: [-8, 0.75, 8] as [number, number, number] },
          { id: Date.now() + 5, position: [0, 0.75, -10] as [number, number, number] },
        ]);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [targets.length]);

  return (
    <>
      {targets.map((target) => (
        <Target
          key={target.id}
          position={target.position}
          onHit={() => handleHit(target.id)}
        />
      ))}
    </>
  );
}
