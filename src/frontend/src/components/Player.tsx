import { useRef, useEffect, useState, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useSphere } from '@react-three/cannon';
import * as THREE from 'three';
import { useGame } from './GameProvider';
import { Projectile } from './Projectile';

interface ProjectileData {
  id: number;
  position: THREE.Vector3;
  direction: THREE.Vector3;
}

export function Player() {
  const { camera } = useThree();
  const { consumeAmmo, isPaused } = useGame();
  
  const [ref, api] = useSphere(() => ({
    mass: 1,
    type: 'Dynamic',
    position: [0, 2, 8],
    args: [0.5],
    fixedRotation: true,
  }));

  const velocity = useRef([0, 0, 0]);
  const position = useRef([0, 2, 8]);
  const [projectiles, setProjectiles] = useState<ProjectileData[]>([]);
  const projectileIdRef = useRef(0);

  useEffect(() => {
    const unsubscribeVel = api.velocity.subscribe((v) => (velocity.current = v));
    const unsubscribePos = api.position.subscribe((p) => (position.current = p));
    return () => {
      unsubscribeVel();
      unsubscribePos();
    };
  }, [api]);

  const keys = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    jump: false,
  });

  const canJump = useRef(true);

  const shoot = useCallback(() => {
    if (consumeAmmo()) {
      const direction = new THREE.Vector3();
      camera.getWorldDirection(direction);
      
      setProjectiles((prev) => [
        ...prev,
        {
          id: projectileIdRef.current++,
          position: new THREE.Vector3(
            position.current[0],
            position.current[1],
            position.current[2]
          ),
          direction: direction.clone(),
        },
      ]);
    }
  }, [camera, consumeAmmo]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isPaused) return;
      
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keys.current.backward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keys.current.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keys.current.right = true;
          break;
        case 'Space':
          keys.current.jump = true;
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keys.current.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keys.current.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keys.current.right = false;
          break;
        case 'Space':
          keys.current.jump = false;
          break;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (isPaused || document.pointerLockElement === null) return;
      
      if (e.button === 0) {
        shoot();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, [isPaused, shoot]);

  useFrame(() => {
    if (isPaused) return;

    camera.position.set(
      position.current[0],
      position.current[1] + 0.5,
      position.current[2]
    );

    const direction = new THREE.Vector3();
    camera.getWorldDirection(direction);
    direction.y = 0;
    direction.normalize();

    const right = new THREE.Vector3();
    right.crossVectors(camera.up, direction).normalize();

    const speed = 5;
    let moveX = 0;
    let moveZ = 0;

    if (keys.current.forward) {
      moveX += direction.x * speed;
      moveZ += direction.z * speed;
    }
    if (keys.current.backward) {
      moveX -= direction.x * speed;
      moveZ -= direction.z * speed;
    }
    if (keys.current.left) {
      moveX += right.x * speed;
      moveZ += right.z * speed;
    }
    if (keys.current.right) {
      moveX -= right.x * speed;
      moveZ -= right.z * speed;
    }

    api.velocity.set(moveX, velocity.current[1], moveZ);

    if (keys.current.jump && canJump.current && Math.abs(velocity.current[1]) < 0.1) {
      api.velocity.set(velocity.current[0], 8, velocity.current[2]);
      canJump.current = false;
      setTimeout(() => {
        canJump.current = true;
      }, 500);
    }
  });

  const removeProjectile = (id: number) => {
    setProjectiles((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <>
      <mesh ref={ref} visible={false}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#ff0000" />
      </mesh>
      
      {projectiles.map((proj) => (
        <Projectile
          key={proj.id}
          id={proj.id}
          position={proj.position}
          direction={proj.direction}
          onRemove={removeProjectile}
        />
      ))}
    </>
  );
}
