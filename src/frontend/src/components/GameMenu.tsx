import { useGame } from './GameProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, RotateCcw, Trophy } from 'lucide-react';

export function GameMenu() {
  const { isPlaying, isPaused, gameOver, score, startGame, resumeGame, restartGame } = useGame();

  if (isPlaying && !isPaused && !gameOver) {
    return null;
  }

  return (
    <div className="pointer-events-auto absolute inset-0 z-20 flex items-center justify-center bg-background/90 backdrop-blur-sm">
      <Card className="w-full max-w-md border-2 shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold">
            {gameOver ? 'Game Over' : isPaused ? 'Paused' : '3D Battle Arena'}
          </CardTitle>
          <CardDescription className="text-base">
            {gameOver
              ? 'Your health reached zero!'
              : isPaused
                ? 'Press ESC or Resume to continue'
                : 'Test your shooting skills in this 3D arena'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {gameOver && (
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <Trophy className="mx-auto mb-2 h-12 w-12 text-primary" />
              <div className="text-sm font-medium text-muted-foreground">Final Score</div>
              <div className="text-4xl font-bold text-primary">{score}</div>
            </div>
          )}

          {!isPlaying && !gameOver && (
            <div className="space-y-2 rounded-lg bg-muted/50 p-4 text-sm">
              <h3 className="font-semibold">How to Play:</h3>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Use WASD or Arrow keys to move around</li>
                <li>• Press Space to jump</li>
                <li>• Move your mouse to look around</li>
                <li>• Click to shoot projectiles at targets</li>
                <li>• Hit targets to earn points and ammo</li>
                <li>• Press ESC to pause the game</li>
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-2">
            {!isPlaying && !gameOver && (
              <Button onClick={startGame} size="lg" className="w-full">
                <Play className="mr-2 h-5 w-5" />
                Start Game
              </Button>
            )}

            {isPaused && !gameOver && (
              <Button onClick={resumeGame} size="lg" className="w-full">
                <Play className="mr-2 h-5 w-5" />
                Resume
              </Button>
            )}

            {(gameOver || isPaused) && (
              <Button onClick={restartGame} size="lg" variant="outline" className="w-full">
                <RotateCcw className="mr-2 h-5 w-5" />
                Restart Game
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
