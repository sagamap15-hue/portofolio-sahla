import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SparklePoint {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

const SPARKLE_COLORS = ['#E8A2BA', '#A9CBB7', '#F5C2D3', '#DCEDE2'];

export function SparkleCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pointer, setPointer] = useState<{ x: number; y: number; visible: boolean }>({
    x: -100,
    y: -100,
    visible: false,
  });
  const [trail, setTrail] = useState<SparklePoint[]>([]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();

    mediaQuery.addEventListener('change', updateEnabled);
    return () => mediaQuery.removeEventListener('change', updateEnabled);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    let lastSpawn = 0;
    let counter = 0;

    const handleMove = (e: MouseEvent) => {
      setPointer({ x: e.clientX, y: e.clientY, visible: true });

      const now = performance.now();
      if (now - lastSpawn > 55) {
        lastSpawn = now;
        counter += 1;
        const nextSparkle: SparklePoint = {
          id: counter,
          x: e.clientX + (Math.random() - 0.5) * 14,
          y: e.clientY + (Math.random() - 0.5) * 14,
          color: SPARKLE_COLORS[counter % SPARKLE_COLORS.length],
          size: 10 + (counter % 3) * 4,
        };
        setTrail((prev) => [...prev.slice(-6), nextSparkle]);
      }
    };

    const handleLeave = () => {
      setPointer((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled || !pointer.visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
        animate={{ x: pointer.x, y: pointer.y }}
        transition={{ type: 'spring', stiffness: 550, damping: 30, mass: 0.25 }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path
            d="M12 2 L14.3 9.7 L22 12 L14.3 14.3 L12 22 L9.7 14.3 L2 12 L9.7 9.7 Z"
            fill="#E8A2BA"
            stroke="#2F483E"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {trail.map((item) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0.9, scale: 0.9, x: item.x, y: item.y }}
          animate={{ opacity: 0, scale: 0.2, y: item.y - 16 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
        >
          <svg width={item.size} height={item.size} viewBox="0 0 24 24">
            <path
              d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"
              fill={item.color}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
