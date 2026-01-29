import { useGesture as useReactGesture } from 'react-use-gesture';
import { useState } from 'react';

interface UseSwipeOptions {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number;
}

export function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 50 }: UseSwipeOptions) {
  const [swiping, setSwiping] = useState(false);

  const bind = useReactGesture({
    onDrag: ({ movement: [mx], velocity, direction: [xDir], cancel }) => {
      setSwiping(true);
      
      if (velocity > 0.5) {
        if (xDir > 0 && onSwipeRight) {
          onSwipeRight();
          cancel();
        } else if (xDir < 0 && onSwipeLeft) {
          onSwipeLeft();
          cancel();
        }
      }
    },
    onDragEnd: ({ movement: [mx] }) => {
      setSwiping(false);
      
      if (Math.abs(mx) > threshold) {
        if (mx > 0 && onSwipeRight) {
          onSwipeRight();
        } else if (mx < 0 && onSwipeLeft) {
          onSwipeLeft();
        }
      }
    },
  });

  return { bind, swiping };
}

interface UsePinchZoomOptions {
  minScale?: number;
  maxScale?: number;
}

export function usePinchZoom({ minScale = 1, maxScale = 4 }: UsePinchZoomOptions = {}) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const bind = useReactGesture({
    onPinch: ({ offset: [d] }) => {
      const newScale = Math.min(maxScale, Math.max(minScale, 1 + d / 200));
      setScale(newScale);
    },
    onDrag: ({ movement: [mx, my], pinching }) => {
      if (!pinching && scale > 1) {
        setOffset({ x: mx, y: my });
      }
    },
  });

  const reset = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  return { bind, scale, offset, reset };
}
