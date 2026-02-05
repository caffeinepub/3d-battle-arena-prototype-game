import { useGame } from './GameProvider';
import { Progress } from '@/components/ui/progress';
import { Crosshair } from 'lucide-react';

export function HUD() {
  const { health, maxHealth, ammo, maxAmmo, score, isPlaying, gameOver } = useGame();

  if (!isPlaying || gameOver) {
    return null;
  }

  const healthPercent = (health / maxHealth) * 100;

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div className="flex h-full flex-col justify-between p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <div className="rounded-lg bg-background/80 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Health</span>
                <span className="text-sm font-bold text-foreground">{health}</span>
              </div>
              <Progress value={healthPercent} className="h-3 w-48" />
            </div>

            <div className="rounded-lg bg-background/80 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Ammo</span>
                <span className="text-sm font-bold text-foreground">
                  {ammo} / {maxAmmo}
                </span>
              </div>
              <Progress value={(ammo / maxAmmo) * 100} className="h-3 w-48" />
            </div>
          </div>

          <div className="rounded-lg bg-background/80 p-4 backdrop-blur-sm">
            <div className="text-center">
              <div className="text-sm font-medium text-muted-foreground">Score</div>
              <div className="text-3xl font-bold text-primary">{score}</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <Crosshair className="h-8 w-8 text-primary" strokeWidth={2} />
        </div>

        <div className="flex justify-center">
          <div className="rounded-lg bg-background/80 px-6 py-3 backdrop-blur-sm">
            <div className="text-center text-xs text-muted-foreground">
              <div className="mb-1 font-medium">Controls</div>
              <div className="flex gap-4">
                <span>WASD / Arrows: Move</span>
                <span>Space: Jump</span>
                <span>Mouse: Aim</span>
                <span>Click: Shoot</span>
                <span>ESC: Pause</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
