import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useAnimatedCounter(
  targetValue: number,
  isVisible: boolean,
  durationMs: number = 1400
): number {
  const prefersReducedMotion = useReducedMotion();
  const [currentValue, setCurrentValue] = useState<number>(
    prefersReducedMotion ? targetValue : 0
  );

  useEffect(() => {
    if (!isVisible) return;

    if (prefersReducedMotion) {
      setCurrentValue(targetValue);
      return;
    }

    let animationFrameId: number;
    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (startTimestamp === null) {
        startTimestamp = timestamp;
      }
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease-out cubic for smooth deceleration
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCurrentValue(Math.round(easedProgress * targetValue));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [targetValue, isVisible, durationMs, prefersReducedMotion]);

  return currentValue;
}
