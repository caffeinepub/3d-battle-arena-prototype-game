import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';

interface GameState {
  health: number;
  maxHealth: number;
  ammo: number;
  maxAmmo: number;
  score: number;
  isPlaying: boolean;
  isPaused: boolean;
  gameOver: boolean;
}

interface GameContextType extends GameState {
  takeDamage: (amount: number) => void;
  heal: (amount: number) => void;
  consumeAmmo: () => boolean;
  addAmmo: (amount: number) => void;
  addScore: (points: number) => void;
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  restartGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const INITIAL_STATE: GameState = {
  health: 100,
  maxHealth: 100,
  ammo: 30,
  maxAmmo: 30,
  score: 0,
  isPlaying: false,
  isPaused: false,
  gameOver: false,
};

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(INITIAL_STATE);

  const takeDamage = useCallback((amount: number) => {
    setState((prev) => {
      const newHealth = Math.max(0, prev.health - amount);
      return {
        ...prev,
        health: newHealth,
        gameOver: newHealth === 0,
        isPlaying: newHealth > 0 ? prev.isPlaying : false,
      };
    });
  }, []);

  const heal = useCallback((amount: number) => {
    setState((prev) => ({
      ...prev,
      health: Math.min(prev.maxHealth, prev.health + amount),
    }));
  }, []);

  const consumeAmmo = useCallback(() => {
    let success = false;
    setState((prev) => {
      if (prev.ammo > 0) {
        success = true;
        return { ...prev, ammo: prev.ammo - 1 };
      }
      return prev;
    });
    return success;
  }, []);

  const addAmmo = useCallback((amount: number) => {
    setState((prev) => ({
      ...prev,
      ammo: Math.min(prev.maxAmmo, prev.ammo + amount),
    }));
  }, []);

  const addScore = useCallback((points: number) => {
    setState((prev) => ({
      ...prev,
      score: prev.score + points,
    }));
  }, []);

  const startGame = useCallback(() => {
    setState({ ...INITIAL_STATE, isPlaying: true });
  }, []);

  const pauseGame = useCallback(() => {
    setState((prev) => ({ ...prev, isPaused: true }));
  }, []);

  const resumeGame = useCallback(() => {
    setState((prev) => ({ ...prev, isPaused: false }));
  }, []);

  const restartGame = useCallback(() => {
    setState({ ...INITIAL_STATE, isPlaying: true });
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.isPlaying && !state.gameOver) {
        if (state.isPaused) {
          resumeGame();
        } else {
          pauseGame();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [state.isPlaying, state.isPaused, state.gameOver, pauseGame, resumeGame]);

  const value: GameContextType = {
    ...state,
    takeDamage,
    heal,
    consumeAmmo,
    addAmmo,
    addScore,
    startGame,
    pauseGame,
    resumeGame,
    restartGame,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
}
