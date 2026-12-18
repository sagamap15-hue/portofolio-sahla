import { motion } from 'framer-motion';
import { OWNER_PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { HeartSticker, SparkleDoodle, StarSticker, WashiTape } from './Stickers';

const INTERESTS = [
  'Fotografi',
  'Media Sosial',
  'Content Creation',
  'Desain Visual',
];

export function AboutSection() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-[2rem] border-2 border-[#2F483E] bg-[#FFFCFD] p-6 md:p-10 shadow-[6px_6px_0px_rgba(47,72,62,0.18)]"
      >
        {/* Corner Stickers */}
        <StarSticker className="pointer-events-none absolute -top-5 -right-3 w-11 h-11 md:w-14 md:h-14" floatDelay={0.2} />
        <SparkleDoodle className="pointer-events-none absolute -bottom-5 -left-3 w-10 h-10 md:w-12 md:h-12" floatDelay={0.6} />

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
          {/* Profile Photo Frame */}
          <div className="relative mx-auto w-full max-w-xs md:col-span-5 md:max-w-none">
            <motion.div
              whileHover={{ rotate: 0, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="relative -rotate-2 rounded-3xl border-2 border-[#2F483E] bg-[#FCE4EC] p-3 shadow-[5px_5px_0px_rgba(47,72,62,0.2)]"
            >
              <WashiTape color="green" className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-2 z-10" />
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-[#2F483E]/40 bg-white">
                <SafeImage
                  src={OWNER_PROFILE.aboutPhoto.src}
                  alt={OWNER_PROFILE.aboutPhoto.alt}
                  className="h-full w-full object-cover object-[50%_58%] scale-[1.08]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-marker italic text-lg font-medium text-[#2F483E]">Sahla Aulia P.</span>
                <span className="font-mono text-xs font-bold text-[#2F483E]/75">UNJ · Jakarta</span>
              </div>
            </motion.div>
            <HeartSticker className="pointer-events-none absolute -bottom-4 -right-3 w-10 h-10" floatDelay={0.4} />
          </div>

          {/* Copy Column */}
          <div className="md:col-span-7">
            <p className="font-mono text-xs md:text-sm font-bold text-[#C56789]">
              kenalan dikit yuk
            </p>
            <h2 className="mt-1 font-marker text-3xl md:text-5xl font-semibold tracking-tight text-[#2F483E] text-balance">
              About <span className="italic text-[#C56789]">Me</span>
            </h2>

            <div className="mt-5 space-y-4 text-base md:text-[17px] leading-relaxed text-[#2F483E]/88">
              <p>
                Hai! Aku <strong className="font-semibold text-[#2F483E]">Sahla Aulia Panatagama</strong>, mahasiswa{' '}
                <strong className="font-semibold text-[#2F483E]">
                  Hubungan Masyarakat dan Komunikasi Digital, Universitas Negeri Jakarta
                </strong>
                .
              </p>
              <p>
                Kalau ditanya paling enjoy ngapain, jawabannya pasti seputar{' '}
                <span className="font-medium bg-[#FCE4EC] px-1.5 py-0.5 rounded-md text-[#2F483E]">
                  fotografi, media sosial, content creation, dan desain visual
                </span>
                . Udah sering megang akun sosmed, nyiapin ide konten digital, sampai motret & ngedit foto-video buat
                promosi dan publikasi acara. Santai kok diajak kerja bareng, yang penting hasil tetap niat dan beres!
              </p>
            </div>

            {/* Clean Unboxed Focus List */}
            <div className="mt-6 border-t-2 border-dashed border-[#2F483E]/20 pt-5">
              <p className="font-mono text-xs font-bold text-[#2F483E]/65 mb-2">
                yang lagi sering aku kulik
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm md:text-base font-medium text-[#2F483E]">
                {INTERESTS.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < INTERESTS.length - 1 && (
                      <span aria-hidden="true" className="text-[#D97E9E] font-bold">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
