import { usePlane, useBox } from '@react-three/cannon';

export function Arena() {
  const [floorRef] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    type: 'Static',
  }));

  const obstacles = [
    { position: [5, 1, 0], size: [2, 2, 2] },
    { position: [-5, 1, 0], size: [2, 2, 2] },
    { position: [0, 1, -5], size: [3, 2, 2] },
    { position: [7, 0.5, -7], size: [1.5, 1, 1.5] },
    { position: [-7, 0.5, -7], size: [1.5, 1, 1.5] },
    { position: [7, 0.5, 7], size: [1.5, 1, 1.5] },
    { position: [-7, 0.5, 7], size: [1.5, 1, 1.5] },
  ];

  return (
    <>
      <mesh ref={floorRef} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#2a4858" />
      </mesh>

      {obstacles.map((obstacle, index) => (
        <Obstacle key={index} position={obstacle.position} size={obstacle.size} />
      ))}

      <Walls />
    </>
  );
}

function Obstacle({ position, size }: { position: number[]; size: number[] }) {
  const [ref] = useBox(() => ({
    type: 'Static',
    position: position as [number, number, number],
    args: size as [number, number, number],
  }));

  return (
    <mesh ref={ref} castShadow receiveShadow>
      <boxGeometry args={size as [number, number, number]} />
      <meshStandardMaterial color="#4a6572" />
    </mesh>
  );
}

function Walls() {
  const wallHeight = 5;
  const wallThickness = 1;
  const arenaSize = 25;

  const walls = [
    { position: [0, wallHeight / 2, -arenaSize], size: [arenaSize * 2, wallHeight, wallThickness] },
    { position: [0, wallHeight / 2, arenaSize], size: [arenaSize * 2, wallHeight, wallThickness] },
    { position: [-arenaSize, wallHeight / 2, 0], size: [wallThickness, wallHeight, arenaSize * 2] },
    { position: [arenaSize, wallHeight / 2, 0], size: [wallThickness, wallHeight, arenaSize * 2] },
  ];

  return (
    <>
      {walls.map((wall, index) => (
        <Wall key={index} position={wall.position} size={wall.size} />
      ))}
    </>
  );
}

function Wall({ position, size }: { position: number[]; size: number[] }) {
  const [ref] = useBox(() => ({
    type: 'Static',
    position: position as [number, number, number],
    args: size as [number, number, number],
  }));

  return (
    <mesh ref={ref} receiveShadow>
      <boxGeometry args={size as [number, number, number]} />
      <meshStandardMaterial color="#1a2838" opacity={0.3} transparent />
    </mesh>
  );
}
