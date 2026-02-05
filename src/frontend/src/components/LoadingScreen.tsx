import { useProgress } from '@react-three/drei';
import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';

export function LoadingScreen() {
  const { progress } = useProgress();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => setIsLoading(false), 500);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  if (!isLoading) {
    return null;
  }

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-background">
      <div className="w-64 space-y-4 text-center">
        <h2 className="text-2xl font-bold text-foreground">Loading Arena...</h2>
        <Progress value={progress} className="h-2" />
        <p className="text-sm text-muted-foreground">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}
