import { motion } from 'framer-motion';
import { ArrowDownRight, Instagram, Mail, Sparkles } from 'lucide-react';
import { OWNER_PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import {
  BoltSticker,
  CameraSticker,
  HandUnderline,
  HeartSticker,
  SparkleDoodle,
  SpiralDoodle,
  StarSticker,
  WashiTape,
} from './Stickers';

const TITLE_ROW_1 = 'PORTO'.split('');
const TITLE_ROW_2 = 'FOLIO'.split('');

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pt-10 pb-14 md:px-8 md:pt-14 md:pb-20 overflow-x-clip"
    >
      {/* Floating Background Stickers */}
      <StarSticker className="pointer-events-none absolute top-4 left-3 w-9 h-9 md:w-12 md:h-12 opacity-90" floatDelay={0} />
      <SparkleDoodle className="pointer-events-none absolute top-16 right-6 w-8 h-8 md:w-11 md:h-11" floatDelay={0.5} />
      <SpiralDoodle className="pointer-events-none hidden md:block absolute bottom-20 left-8 w-12 h-12 opacity-75" floatDelay={0.3} />

      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Aesthetic Editorial Letter-by-Letter Headline + Copy + CTAs */}
        <div className="relative z-10 flex flex-col justify-center lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-mono text-xs md:text-sm font-bold text-[#2F483E]/75 mb-3"
          >
            haii, main sini ke portofolio aku
          </motion.p>

          {/* Letter-by-letter Animated PORTOFOLIO Title in Soft Fraunces */}
          <h1 aria-label="PORTOFOLIO" className="font-marker font-semibold leading-[0.94] tracking-[-0.03em] select-none">
            <span className="flex flex-wrap items-center">
              {TITLE_ROW_1.map((char, idx) => (
                <motion.span
                  key={`r1-${idx}`}
                  initial={{ opacity: 0, y: 24, rotate: -5 }}
                  animate={{ opacity: 1, y: 0, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 20,
                    delay: idx * 0.055,
                  }}
                  className="inline-block text-[clamp(3.6rem,10.5vw,6.2rem)] text-[#D97E9E] drop-shadow-[3px_3px_0px_#2F483E]"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="flex flex-wrap items-center -mt-1">
              {TITLE_ROW_2.map((char, idx) => (
                <motion.span
                  key={`r2-${idx}`}
                  initial={{ opacity: 0, y: 24, rotate: 5 }}
                  animate={{ opacity: 1, y: 0, rotate: idx % 2 === 0 ? 1.5 : -1.5 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 20,
                    delay: (TITLE_ROW_1.length + idx) * 0.055,
                  }}
                  className="inline-block italic text-[clamp(3.6rem,10.5vw,6.2rem)] text-[#7FA690] drop-shadow-[3px_3px_0px_#2F483E]"
                >
                  {char}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, type: 'spring', stiffness: 280 }}
                className="ml-3 inline-flex"
              >
                <HeartSticker className="w-10 h-10 md:w-12 md:h-12" />
              </motion.span>
            </span>
          </h1>

          <div className="mt-5 max-w-xl">
            <p className="font-marker text-2xl md:text-3xl font-medium text-[#2F483E] text-balance">
              {OWNER_PROFILE.name}
            </p>
            <HandUnderline className="mt-1 w-44 h-3.5" />
            <p className="mt-3 text-base md:text-[17px] leading-relaxed text-[#2F483E]/85">
              {OWNER_PROFILE.major},{' '}
              <span className="font-semibold underline decoration-[#A9CBB7] decoration-[3px] underline-offset-4">
                {OWNER_PROFILE.university}
              </span>
              . Suka banget main di dunia konten sosmed, motret momen candid, sama ngedit visual yang enak diliat dan nggak ngebosenin.
            </p>
          </div>

          {/* Direct IG & Email Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[#2F483E]"
          >
            <a
              href={OWNER_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#C56789] transition-colors underline decoration-[#F5C2D3] decoration-2 underline-offset-4"
            >
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{OWNER_PROFILE.instagramHandle}</span>
            </a>
            <span aria-hidden="true" className="text-[#2F483E]/35">
              ·
            </span>
            <a
              href={OWNER_PROFILE.mailtoUrl}
              className="inline-flex items-center gap-1.5 hover:text-[#C56789] transition-colors underline decoration-[#A9CBB7] decoration-2 underline-offset-4"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{OWNER_PROFILE.email}</span>
            </a>
          </motion.div>

          {/* Sticker Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.4 }}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <a
              href="#about"
              className="sticker-btn inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#F5C2D3] px-6 py-3 text-base font-semibold text-[#2F483E] whitespace-nowrap shrink-0 hover:bg-[#FCE4EC]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Kenalan yuk</span>
            </a>
            <a
              href="#project"
              className="sticker-btn inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#DCEDE2] px-6 py-3 text-base font-semibold text-[#2F483E] whitespace-nowrap shrink-0 hover:bg-[#C6DFCF]"
            >
              <span>Lihat karyaku</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Soft Scrapbook Collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative w-full max-w-md lg:max-w-none lg:h-full min-h-[360px] flex items-center justify-center py-6">
            {/* Soft Blush Backing Shape */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-[2rem] border-2 border-[#2F483E] bg-[#FCE4EC] rotate-2 shadow-[5px_5px_0px_rgba(47,72,62,0.18)]"
            />

            {/* Back Card: Camera Duty */}
            <div className="relative z-10 w-[78%] -translate-x-5 -translate-y-4 -rotate-3 rounded-2xl border-2 border-[#2F483E] bg-[#FFFCFD] p-2.5 shadow-[4px_4px_0px_rgba(47,72,62,0.2)]">
              <WashiTape color="green" className="absolute -top-3 left-6 -rotate-6 z-20" />
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#2F483E]/40 bg-[#DCEDE2]/40">
                <SafeImage
                  src={OWNER_PROFILE.heroPhotos[1].src}
                  alt={OWNER_PROFILE.heroPhotos[1].alt}
                  eager
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-2 font-mono text-xs font-bold text-[#2F483E]/85 text-center">
                {OWNER_PROFILE.heroPhotos[1].caption}
              </p>
            </div>

            {/* Front Polaroid Card */}
            <motion.div
              whileHover={{ rotate: 1, scale: 1.03 }}
              transition={{ duration: 0.2 }}
              className="absolute right-1 bottom-2 z-20 w-[56%] rotate-4 rounded-2xl border-2 border-[#2F483E] bg-[#FCF8F9] p-2.5 shadow-[5px_5px_0px_rgba(47,72,62,0.22)]"
            >
              <WashiTape color="pink" className="absolute -top-3 right-6 rotate-6 z-20" />
              <div className="aspect-[3/4] overflow-hidden rounded-xl border border-[#2F483E]/40 bg-[#FCE4EC]/40">
                <SafeImage
                  src={OWNER_PROFILE.heroPhotos[0].src}
                  alt={OWNER_PROFILE.heroPhotos[0].alt}
                  eager
                  className="h-full w-full object-cover object-center scale-110"
                />
              </div>
              <p className="mt-2 font-marker italic text-sm font-medium text-[#2F483E] text-center">
                {OWNER_PROFILE.heroPhotos[0].caption}
              </p>
            </motion.div>

            {/* Floating Sticker Accents */}
            <CameraSticker className="absolute -top-1 right-2 z-30 w-14 h-12" floatDelay={0.3} />
            <BoltSticker className="absolute bottom-4 left-0 z-30 w-10 h-10" floatDelay={0.7} />
          </div>
        </motion.div>
      </div>

      {/* Full-width Highlights Strip */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.4 }}
        className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border-2 border-[#2F483E] bg-[#DCEDE2]/70 p-4 md:grid-cols-4 md:p-5 shadow-[4px_4px_0px_rgba(47,72,62,0.18)]"
      >
        <div className="text-center md:text-left">
          <p className="font-marker text-2xl md:text-3xl font-semibold text-[#2F483E] tabular-nums">6+</p>
          <p className="text-xs md:text-sm font-medium text-[#2F483E]/80">Project seru bareng tim</p>
        </div>
        <div className="text-center md:text-left">
          <p className="font-marker text-2xl md:text-3xl font-semibold text-[#2F483E] tabular-nums">2023–Now</p>
          <p className="text-xs md:text-sm font-medium text-[#2F483E]/80">Masih aktif pegang IG</p>
        </div>
        <div className="text-center md:text-left">
          <p className="font-marker italic text-2xl md:text-3xl font-semibold text-[#2F483E]">UNJ</p>
          <p className="text-xs md:text-sm font-medium text-[#2F483E]/80">Humas & Komdig</p>
        </div>
        <div className="text-center md:text-left">
          <p className="font-marker italic text-2xl md:text-3xl font-semibold text-[#2F483E]">Jakarta</p>
          <p className="text-xs md:text-sm font-medium text-[#2F483E]/80">Gas kalau mau collab!</p>
        </div>
      </motion.div>
    </section>
  );
}
