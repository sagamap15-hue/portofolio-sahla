import { motion } from 'framer-motion';
import { Instagram, ZoomIn } from 'lucide-react';
import { OWNER_PROFILE, PhotoItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { HeartSticker, SparkleDoodle, StarSticker, WashiTape } from './Stickers';

interface HobbyFeedSectionProps {
  onOpenLightbox: (photos: PhotoItem[], startIndex: number) => void;
}

const HOBBY_PHOTOS: PhotoItem[] = [
  {
    id: 'hobby-bio',
    src: '/assets/aistudio/IMG_9423_4b383d01.jpeg',
    alt: 'Potongan profil Instagram Sahla menampilkan 426 postingan dengan bio roll camera dan happy place',
    caption: '426 postingan — roll camera & happy place',
    category: 'Hobi Feeds IG',
  },
  {
    id: 'hobby-grid',
    src: '/assets/aistudio/IMG_9422_edf6af04.jpeg',
    alt: 'Tampilan grid feeds Instagram pribadi Sahla yang berisi foto dump, photobooth, dan momen seru sehari-hari',
    caption: 'Grid feeds Instagram pribadi @shlaauliaa',
    category: 'Hobi Feeds IG',
  },
];

export function HobbyFeedSection({ onOpenLightbox }: HobbyFeedSectionProps) {
  return (
    <section id="hobi" className="relative mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="relative rounded-[2rem] border-2 border-[#2F483E] bg-[#FFFCFD] p-6 md:p-10 shadow-[6px_6px_0px_rgba(47,72,62,0.18)]"
      >
        <StarSticker className="pointer-events-none absolute -top-5 -left-3 w-10 h-10 md:w-12 md:h-12" floatDelay={0.2} />
        <SparkleDoodle className="pointer-events-none absolute -bottom-4 -right-3 w-10 h-10 md:w-11 md:h-11" floatDelay={0.5} />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy & Bio Card */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="font-mono text-xs md:text-sm font-bold text-[#C56789]">
                iseng yang malah jadi hobi
              </p>
              <h2 className="mt-1 font-marker text-3xl md:text-5xl font-semibold tracking-tight text-[#2F483E] text-balance">
                Upload <span className="italic text-[#C56789]">Feeds IG</span>
              </h2>
            </div>

            <p className="text-sm md:text-base leading-relaxed text-[#2F483E]/88">
              Di luar urusan kampus &amp; project, aku paling hobi nge-kurasi dan upload feeds Instagram pribadi—udah tembus{' '}
              <strong className="font-semibold text-[#2F483E] tabular-nums">426 postingan</strong>! Dari photobooth bareng
              temen, jalan ke galeri seni, sampai momen random sehari-hari, rasanya seru aja nyimpen semuanya kayak buku
              harian digital.
            </p>

            {/* Bio Snippet Frame */}
            <div className="relative max-w-xs -rotate-1 rounded-2xl border-2 border-[#2F483E] bg-[#FCE4EC]/70 p-2 shadow-[4px_4px_0px_rgba(47,72,62,0.18)]">
              <WashiTape color="green" className="absolute -top-2.5 right-6 rotate-3 z-10 w-14 h-4" />
              <button
                type="button"
                onClick={() => onOpenLightbox(HOBBY_PHOTOS, 0)}
                aria-label="Perbesar potongan bio Instagram Sahla"
                className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[#2F483E]/30 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97E9E]"
              >
                <SafeImage
                  src={HOBBY_PHOTOS[0].src}
                  alt={HOBBY_PHOTOS[0].alt}
                  className="h-auto w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full border border-[#2F483E] bg-[#FCF8F9] px-2 py-0.5 text-[11px] font-semibold text-[#2F483E] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <ZoomIn className="h-3 w-3" aria-hidden="true" />
                  Zoom
                </span>
              </button>
              <p className="mt-1.5 text-center font-mono text-[11px] font-bold text-[#2F483E]/75">
                {HOBBY_PHOTOS[0].caption}
              </p>
            </div>

            <div className="pt-1">
              <a
                href={OWNER_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker-btn inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#DCEDE2] px-5 py-2.5 text-sm md:text-base font-semibold text-[#2F483E] whitespace-nowrap shrink-0 hover:bg-[#C6DFCF]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Main ke {OWNER_PROFILE.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Right Column: IG Feed Grid Preview */}
          <div className="relative mx-auto w-full max-w-sm lg:col-span-7 lg:max-w-md">
            <HeartSticker className="pointer-events-none absolute -top-4 -right-3 z-20 w-9 h-9" floatDelay={0.3} />
            <motion.div
              whileHover={{ rotate: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="relative rotate-1 rounded-[1.75rem] border-2 border-[#2F483E] bg-[#DCEDE2]/70 p-3 shadow-[6px_6px_0px_rgba(47,72,62,0.2)]"
            >
              <WashiTape color="pink" className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 z-10 w-16 h-4" />
              <button
                type="button"
                onClick={() => onOpenLightbox(HOBBY_PHOTOS, 1)}
                aria-label="Perbesar tampilan grid feeds Instagram Sahla"
                className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-[#2F483E]/35 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97E9E]"
              >
                <div className="max-h-[460px] overflow-hidden">
                  <SafeImage
                    src={HOBBY_PHOTOS[1].src}
                    alt={HOBBY_PHOTOS[1].alt}
                    className="h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#2F483E]/60 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#2F483E] bg-[#FCE4EC] px-2.5 py-1 text-xs font-semibold text-[#2F483E]">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    Lihat full grid
                  </span>
                </div>
              </button>
              <p className="mt-2 text-center font-mono text-xs font-bold text-[#2F483E]/80">
                {HOBBY_PHOTOS[1].caption}
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
