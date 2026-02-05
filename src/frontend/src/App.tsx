import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { Suspense } from 'react';
import { GameScene } from './components/GameScene';
import { HUD } from './components/HUD';
import { GameProvider } from './components/GameProvider';
import { LoadingScreen } from './components/LoadingScreen';
import { GameMenu } from './components/GameMenu';
import { Footer } from './components/Footer';

function App() {
  return (
    <GameProvider>
      <div className="relative h-screen w-screen overflow-hidden bg-background">
        <Canvas
          shadows
          camera={{ position: [0, 5, 10], fov: 60 }}
          className="absolute inset-0"
        >
          <Suspense fallback={null}>
            <Physics gravity={[0, -20, 0]} iterations={10}>
              <GameScene />
            </Physics>
          </Suspense>
        </Canvas>
        
        <HUD />
        <GameMenu />
        <LoadingScreen />
        <Footer />
      </div>
    </GameProvider>
  );
}

export default App;
