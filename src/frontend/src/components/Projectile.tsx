import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSphere } from '@react-three/cannon';
import * as THREE from 'three';

interface ProjectileProps {
  id: number;
  position: THREE.Vector3;
  direction: THREE.Vector3;
  onRemove: (id: number) => void;
}

export function Projectile({ id, position, direction, onRemove }: ProjectileProps) {
  const speed = 30;
  const lifetime = 3000;
  const startTime = useRef(Date.now());

  const [ref, api] = useSphere(() => ({
    mass: 0.1,
    type: 'Dynamic',
    position: [position.x, position.y, position.z],
    args: [0.1],
    collisionFilterGroup: 2,
    collisionFilterMask: 1,
  }));

  useEffect(() => {
    api.velocity.set(
      direction.x * speed,
      direction.y * speed,
      direction.z * speed
    );
  }, [api, direction, speed]);

  useFrame(() => {
    if (Date.now() - startTime.current > lifetime) {
      onRemove(id);
    }
  });

  return (
    <mesh ref={ref} castShadow>
      <sphereGeometry args={[0.1, 8, 8]} />
      <meshStandardMaterial color="#ffff00" emissive="#ffaa00" emissiveIntensity={2} />
    </mesh>
  );
}
