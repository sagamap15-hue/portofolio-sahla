import { motion } from 'framer-motion';

interface StickerProps {
  className?: string;
  floatDelay?: number;
  floatRange?: number;
}

export function StarSticker({ className = 'w-10 h-10', floatDelay = 0, floatRange = 7 }: StickerProps) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={className}
      animate={{ y: [-floatRange, floatRange, -floatRange], rotate: [-4, 6, -4] }}
      transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: floatDelay }}
    >
      <path
        d="M32 4 L39.5 22.5 L59 24.5 L44 37.5 L48.5 57 L32 46.5 L15.5 57 L20 37.5 L5 24.5 L24.5 22.5 Z"
        fill="#F5C2D3"
        stroke="#2F483E"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="29" r="1.9" fill="#2F483E" />
      <circle cx="37" cy="29" r="1.9" fill="#2F483E" />
      <path d="M28 35 Q32 39 36 35" fill="none" stroke="#2F483E" strokeWidth="2.2" strokeLinecap="round" />
    </motion.svg>
  );
}

export function SparkleDoodle({ className = 'w-9 h-9', floatDelay = 0.4, floatRange = 6 }: StickerProps) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={className}
      animate={{ y: [floatRange, -floatRange, floatRange], scale: [1, 1.07, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: floatDelay }}
    >
      <path
        d="M32 6 C34 23 41 30 58 32 C41 34 34 41 32 58 C30 41 23 34 6 32 C23 30 30 23 32 6 Z"
        fill="#DCEDE2"
        stroke="#2F483E"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export function HeartSticker({ className = 'w-9 h-9', floatDelay = 0.8, floatRange = 5 }: StickerProps) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={className}
      animate={{ y: [-floatRange, floatRange, -floatRange], rotate: [5, -5, 5] }}
      transition={{ duration: 4.3, repeat: Infinity, ease: 'easeInOut', delay: floatDelay }}
    >
      <path
        d="M32 55 C14 43 6 32 6 20 C6 11 13 6 21 6 C26.5 6 30 9.5 32 13 C34 9.5 37.5 6 43 6 C51 6 58 11 58 20 C58 32 50 43 32 55 Z"
        fill="#E8A2BA"
        stroke="#2F483E"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M16 17 C16 13 19 11 22 11"
        fill="none"
        stroke="#FCF8F9"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export function BoltSticker({ className = 'w-9 h-9', floatDelay = 0.2, floatRange = 6 }: StickerProps) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={className}
      animate={{ y: [-floatRange, floatRange, -floatRange], rotate: [-8, 4, -8] }}
      transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: floatDelay }}
    >
      <path
        d="M36 4 L12 35 L29 35 L23 60 L52 27 L34 27 Z"
        fill="#A9CBB7"
        stroke="#2F483E"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export function SpiralDoodle({ className = 'w-11 h-11', floatDelay = 0.6 }: StickerProps) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={className}
      animate={{ rotate: [0, 12, 0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: floatDelay }}
    >
      <path
        d="M32 32 C32 28 37 28 37 32 C37 38 27 39 26 32 C25 23 39 21 42 31 C45 43 26 48 21 35 C16 21 36 12 48 24 C56 33 49 52 33 54 C17 55 9 40 13 24"
        fill="none"
        stroke="#D97E9E"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export function CameraSticker({ className = 'w-12 h-12', floatDelay = 0.5, floatRange = 6 }: StickerProps) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 72 60"
      className={className}
      animate={{ y: [-floatRange, floatRange, -floatRange], rotate: [-5, 4, -5] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: floatDelay }}
    >
      <rect x="6" y="14" width="60" height="40" rx="10" fill="#FCE4EC" stroke="#2F483E" strokeWidth="2.4" />
      <path d="M22 14 L27 6 H45 L50 14 Z" fill="#DCEDE2" stroke="#2F483E" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="36" cy="34" r="12" fill="#FCF8F9" stroke="#2F483E" strokeWidth="2.4" />
      <circle cx="36" cy="34" r="6" fill="#A9CBB7" stroke="#2F483E" strokeWidth="2" />
      <circle cx="55" cy="23" r="3" fill="#D97E9E" />
    </motion.svg>
  );
}

export function WashiTape({
  color = 'pink',
  className = '',
}: {
  color?: 'pink' | 'green';
  className?: string;
}) {
  const bg = color === 'pink' ? 'bg-[#F5C2D3]/80' : 'bg-[#BDD6C7]/85';
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-5 w-20 ${bg} border-x border-dashed border-[#2F483E]/35 shadow-sm ${className}`}
    />
  );
}

export function HandUnderline({ className = 'w-44 h-4' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 18" className={className} fill="none">
      <path
        d="M3 12 C45 4, 120 15, 197 6"
        stroke="#E8A2BA"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
