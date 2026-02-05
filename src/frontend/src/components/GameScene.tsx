import { useThree } from '@react-three/fiber';
import { Player } from './Player';
import { Arena } from './Arena';
import { Lighting } from './Lighting';
import { Targets } from './Targets';
import { useGame } from './GameProvider';
import { useEffect } from 'react';

export function GameScene() {
  const { isPlaying, isPaused } = useGame();
  const { gl } = useThree();

  useEffect(() => {
    if (isPlaying && !isPaused) {
      gl.domElement.requestPointerLock();
    } else {
      document.exitPointerLock();
    }
  }, [isPlaying, isPaused, gl]);

  if (!isPlaying) {
    return null;
  }

  return (
    <>
      <Lighting />
      <Arena />
      <Player />
      <Targets />
    </>
  );
}
