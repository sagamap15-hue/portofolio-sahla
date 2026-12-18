import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import { GALLERY_PHOTOS, PhotoItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { CameraSticker, SparkleDoodle, WashiTape } from './Stickers';

interface GallerySectionProps {
  onOpenLightbox: (photos: PhotoItem[], startIndex: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  return (
    <section id="galeri" className="relative mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="font-mono text-xs md:text-sm font-bold text-[#C56789]">
            momen random dari lensa aku
          </p>
          <div className="flex items-center gap-3">
            <h2 className="mt-1 font-marker text-3xl md:text-5xl font-semibold tracking-tight text-[#2F483E] text-balance">
              Photography <span className="italic text-[#7FA690]">Dump</span>
            </h2>
            <CameraSticker className="hidden sm:block w-12 h-10" floatDelay={0.2} />
          </div>
        </div>
        <p className="max-w-md text-sm md:text-base text-[#2F483E]/80">
          Kumpulan jepretan random tapi sayang kalau cuma ngendon di galeri—tap aja fotonya kalau mau lihat gede!
        </p>
      </motion.div>

      {/* Masonry Columns Layout */}
      <div className="relative columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        <SparkleDoodle className="pointer-events-none hidden lg:block absolute -top-8 -right-4 w-11 h-11 z-10" />

        {GALLERY_PHOTOS.map((photo, index) => {
          const isPink = index % 2 === 0;
          const cardBg = isPink ? 'bg-[#FFFCFD]' : 'bg-[#F2F7F4]';

          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(GALLERY_PHOTOS, index)}
                aria-label={`Buka foto galeri: ${photo.caption}`}
                className={`scrapbook-card group relative block w-full cursor-pointer rounded-3xl ${cardBg} p-3 text-left transition-transform duration-200 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97E9E]`}
              >
                <WashiTape
                  color={isPink ? 'pink' : 'green'}
                  className={`absolute -top-2.5 left-1/2 -translate-x-1/2 z-10 w-16 h-4 ${
                    isPink ? '-rotate-2' : 'rotate-2'
                  }`}
                />

                <div className="relative overflow-hidden rounded-2xl border border-[#2F483E]/40 bg-[#FCE4EC]/25">
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#2F483E]/75 via-[#2F483E]/15 to-transparent p-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <span className="font-mono text-xs font-bold text-[#FCF8F9]">
                      {photo.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#2F483E] bg-[#FCE4EC] px-2.5 py-1 text-xs font-semibold text-[#2F483E]">
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      Zoom
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 px-1">
                  <p className="font-mono text-[11px] font-bold text-[#C56789]">
                    {photo.category}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#2F483E] leading-snug">
                    {photo.caption}
                  </p>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
