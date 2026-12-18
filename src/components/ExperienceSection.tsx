import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, ZoomIn } from 'lucide-react';
import { EXPERIENCES, PhotoItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { HeartSticker, SparkleDoodle, StarSticker, WashiTape } from './Stickers';

interface ExperienceSectionProps {
  onOpenLightbox: (photos: PhotoItem[], startIndex: number) => void;
}

export function ExperienceSection({ onOpenLightbox }: ExperienceSectionProps) {
  const [showAllNgakarya, setShowAllNgakarya] = useState(false);

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="font-mono text-xs md:text-sm font-bold text-[#C56789]">
            jejak seru di lapangan &amp; sosmed
          </p>
          <h2 className="mt-1 font-marker text-3xl md:text-5xl font-semibold tracking-tight text-[#2F483E] text-balance">
            Pengalaman <span className="italic text-[#7FA690]">Aku</span>
          </h2>
        </div>
        <p className="max-w-md text-sm md:text-base text-[#2F483E]/80">
          Dari ngecat mural bareng warga sampai megang akun IG jualan &amp; sekolah—klik aja fotonya kalau mau lihat lebih dekat!
        </p>
      </motion.div>

      <div className="space-y-8">
        {EXPERIENCES.map((exp, idx) => {
          const isNgakarya = exp.id === 'exp-ngakarya';
          const visibleImages =
            isNgakarya && !showAllNgakarya ? exp.images.slice(0, 4) : exp.images;

          const cardBg = exp.accent === 'pink' ? 'bg-[#FFFCFD]' : 'bg-[#F2F7F4]';
          const headerAccent = exp.accent === 'pink' ? 'bg-[#FCE4EC]' : 'bg-[#DCEDE2]';

          const lightboxPhotos: PhotoItem[] = exp.images.map((img, i) => ({
            id: `${exp.id}-img-${i}`,
            src: img.src,
            alt: img.alt,
            caption: img.caption,
            category: exp.role,
          }));

          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4, rotate: 0 }}
              className={`scrapbook-card relative rounded-[2rem] ${cardBg} p-6 md:p-8 ${exp.rotateClass}`}
            >
              {idx === 0 && (
                <StarSticker className="pointer-events-none absolute -top-5 -right-3 w-11 h-11" floatDelay={0.2} />
              )}
              {idx === 1 && (
                <HeartSticker className="pointer-events-none absolute -top-4 -left-3 w-9 h-9" floatDelay={0.5} />
              )}
              {idx === 2 && (
                <SparkleDoodle className="pointer-events-none absolute -bottom-4 -right-3 w-10 h-10" floatDelay={0.4} />
              )}

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* Text Content */}
                <div className={isNgakarya ? 'lg:col-span-6' : 'lg:col-span-7'}>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-sm font-mono font-bold text-[#2F483E]/70">
                    <span>{exp.organization}</span>
                    <span aria-hidden="true">·</span>
                    <span>{exp.period}</span>
                  </div>

                  <h3
                    className={`mt-2 inline-block rounded-xl border-2 border-[#2F483E] px-3.5 py-1.5 font-marker text-xl md:text-2xl font-semibold text-[#2F483E] shadow-[2px_2px_0px_rgba(47,72,62,0.18)] ${headerAccent}`}
                  >
                    {exp.role}
                  </h3>

                  <p className="mt-4 text-sm md:text-base leading-relaxed text-[#2F483E]/88">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm md:text-[15px] text-[#2F483E]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#E8A2BA] ring-1 ring-[#2F483E]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {isNgakarya && exp.images.length > 4 && (
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => setShowAllNgakarya((prev) => !prev)}
                        className="sticker-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#DCEDE2] px-4 py-2 text-sm font-semibold text-[#2F483E] cursor-pointer"
                      >
                        {showAllNgakarya ? (
                          <>
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                            <span>Tutup sebagian foto</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                            <span>Lihat semua {exp.images.length} foto</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* Visual Documentation Grid */}
                <div className={isNgakarya ? 'lg:col-span-6' : 'lg:col-span-5'}>
                  <div
                    className={`grid gap-3.5 ${
                      visibleImages.length === 1
                        ? 'grid-cols-1 max-w-xs mx-auto lg:ml-auto lg:mr-0'
                        : 'grid-cols-2'
                    }`}
                  >
                    {visibleImages.map((img, imgIdx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => onOpenLightbox(lightboxPhotos, imgIdx)}
                        aria-label={`Perbesar foto: ${img.caption}`}
                        className="group relative cursor-pointer overflow-hidden rounded-2xl border-2 border-[#2F483E] bg-white p-1.5 text-left shadow-[3px_3px_0px_rgba(47,72,62,0.18)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0px_rgba(47,72,62,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97E9E]"
                      >
                        {imgIdx === 0 && (
                          <WashiTape
                            color={exp.accent === 'pink' ? 'pink' : 'green'}
                            className="absolute -top-2 left-4 -rotate-3 z-10 w-14 h-4"
                          />
                        )}
                        <div
                          className={`relative overflow-hidden rounded-xl border border-[#2F483E]/25 bg-[#FCE4EC]/30 ${
                            visibleImages.length === 1 ? 'aspect-[4/5]' : 'aspect-[4/3]'
                          }`}
                        >
                          <SafeImage
                            src={img.src}
                            alt={img.alt}
                            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#2F483E]/0 opacity-0 transition-all duration-200 group-hover:bg-[#2F483E]/35 group-hover:opacity-100">
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#2F483E] bg-[#FCF8F9] px-2.5 py-1 text-xs font-semibold text-[#2F483E]">
                              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                              Lihat
                            </span>
                          </div>
                        </div>
                        <p className="mt-1.5 truncate px-1 text-xs font-medium text-[#2F483E]/80">
                          {img.caption}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
