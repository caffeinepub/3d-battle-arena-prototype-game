import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 p-4">
      <div className="flex justify-center">
        <div className="rounded-lg bg-background/60 px-4 py-2 text-xs text-muted-foreground backdrop-blur-sm">
          © 2025. Built with <Heart className="inline h-3 w-3 fill-red-500 text-red-500" />{' '}
          using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto font-medium text-foreground hover:text-primary"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
