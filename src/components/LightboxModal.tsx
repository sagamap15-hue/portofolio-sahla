import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PhotoItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  photos: PhotoItem[] | null;
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = Boolean(photos && photos.length > 0);
  const currentPhoto = photos && photos[currentIndex] ? photos[currentIndex] : null;
  const total = photos?.length ?? 0;

  useEffect(() => {
    if (!isOpen || total === 0) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && total > 1) {
        onChangeIndex((currentIndex + 1) % total);
      }
      if (e.key === 'ArrowLeft' && total > 1) {
        onChangeIndex((currentIndex - 1 + total) % total);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, total, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Tampilan penuh: ${currentPhoto.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#2F483E]/88 p-4 backdrop-blur-sm"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mb-3 flex w-full max-w-4xl items-center justify-between gap-4 text-[#FCF8F9]"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs font-bold text-[#FCE4EC]">
                {currentPhoto.category}
                {total > 1 && ` · ${currentIndex + 1} / ${total}`}
              </p>
              <p className="truncate text-sm md:text-base font-medium text-[#FCF8F9]">
                {currentPhoto.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup galeri"
              className="sticker-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F5C2D3] text-[#2F483E]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Media Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl items-center justify-center gap-3"
          >
            {total > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + total) % total)}
                aria-label="Foto sebelumnya"
                className="sticker-btn hidden sm:flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#DCEDE2] text-[#2F483E]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={currentPhoto.src}
              initial={{ opacity: 0.4, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18 }}
              className="relative max-h-[76vh] overflow-hidden rounded-3xl border-2 border-[#FCF8F9] bg-[#2F483E] shadow-2xl"
            >
              <SafeImage
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                eager
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />
            </motion.div>

            {total > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % total)}
                aria-label="Foto berikutnya"
                className="sticker-btn hidden sm:flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#DCEDE2] text-[#2F483E]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Mobile Prev/Next Controls */}
          {total > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex items-center gap-4 sm:hidden"
            >
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + total) % total)}
                className="sticker-btn inline-flex min-h-[44px] items-center gap-1 rounded-full bg-[#DCEDE2] px-4 py-2 text-sm font-semibold text-[#2F483E]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Prev
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % total)}
                className="sticker-btn inline-flex min-h-[44px] items-center gap-1 rounded-full bg-[#DCEDE2] px-4 py-2 text-sm font-semibold text-[#2F483E]"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
