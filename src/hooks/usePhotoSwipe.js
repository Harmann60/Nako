import { useRef } from 'react';

// Ignore vertical drags and multi-touch so scrolling and pinch zoom remain native.
export default function usePhotoSwipe(move) {
  const start = useRef(null);
  return {
    onTouchStart({ touches }) {
      start.current = touches.length === 1 ? touches[0] : null;
    },
    onTouchCancel() {
      start.current = null;
    },
    onTouchEnd({ changedTouches }) {
      if (!start.current) return;
      const dx = changedTouches[0].clientX - start.current.clientX;
      const dy = changedTouches[0].clientY - start.current.clientY;
      start.current = null;
      if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.4)) move(dx > 0 ? -1 : 1);
    },
  };
}
