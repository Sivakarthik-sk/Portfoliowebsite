import { Zap, ZapOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from './ui/tooltip';

export default function PerformanceToggle() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('reducedMotion') === 'true';
    setReducedMotion(saved);
    document.documentElement.classList.toggle('reduced-motion', saved);
  }, []);

  const toggle = () => {
    const newValue = !reducedMotion;
    setReducedMotion(newValue);
    localStorage.setItem('reducedMotion', String(newValue));
    document.documentElement.classList.toggle('reduced-motion', newValue);
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggle}
          data-testid="button-performance-toggle"
        >
          {reducedMotion ? (
            <ZapOff className="h-5 w-5" />
          ) : (
            <Zap className="h-5 w-5" />
          )}
          <span className="sr-only">Toggle performance mode</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>{reducedMotion ? 'Enable' : 'Disable'} 3D effects</p>
      </TooltipContent>
    </Tooltip>
  );
}
