import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Instagram, Mail } from 'lucide-react';
import { OWNER_PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { BoltSticker, HeartSticker, SparkleDoodle, StarSticker, WashiTape } from './Stickers';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="kontak" className="relative mx-auto max-w-6xl px-4 pt-12 pb-10 md:px-8 md:pt-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-[2.25rem] border-2 border-[#2F483E] bg-gradient-to-br from-[#FCE4EC] via-[#FCF8F9] to-[#DCEDE2] p-8 md:p-14 text-center shadow-[7px_7px_0px_rgba(47,72,62,0.2)]"
      >
        <StarSticker className="pointer-events-none absolute top-5 left-6 w-10 h-10 md:w-12 md:h-12" floatDelay={0.1} />
        <HeartSticker className="pointer-events-none absolute top-6 right-7 w-9 h-9 md:w-11 md:h-11" floatDelay={0.4} />
        <BoltSticker className="pointer-events-none hidden sm:block absolute bottom-6 left-10 w-10 h-10" floatDelay={0.6} />
        <SparkleDoodle className="pointer-events-none hidden sm:block absolute bottom-6 right-10 w-11 h-11" floatDelay={0.3} />

        <p className="font-mono text-xs md:text-sm font-bold text-[#C56789]">
          ngobrol yuk, jangan malu
        </p>
        <h2 className="mt-2 font-marker text-4xl md:text-6xl font-semibold tracking-tight text-[#2F483E] text-balance">
          Makasih udah <span className="italic text-[#C56789]">mampir!</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base md:text-lg leading-relaxed text-[#2F483E]/85">
          Kalau butuh temen buat bikin konten, pegang sosmed, dokumentasi acara, atau project seru lainnya,
          langsung sapa aja lewat DM Instagram atau email ya. Santai banget!
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={OWNER_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sticker-btn inline-flex min-h-[48px] items-center gap-2.5 rounded-2xl bg-[#F5C2D3] px-6 py-3 text-base font-semibold text-[#2F483E] whitespace-nowrap shrink-0 hover:bg-[#FCE4EC]"
          >
            <Instagram className="h-5 w-5" aria-hidden="true" />
            <span>DM IG {OWNER_PROFILE.instagramHandle}</span>
          </a>

          <a
            href={OWNER_PROFILE.mailtoUrl}
            className="sticker-btn inline-flex min-h-[48px] items-center gap-2.5 rounded-2xl bg-[#DCEDE2] px-6 py-3 text-base font-semibold text-[#2F483E] whitespace-nowrap shrink-0 hover:bg-[#C6DFCF]"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            <span>{OWNER_PROFILE.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Salin alamat email Sahla"
            className="sticker-btn inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-2xl bg-[#FFFCFD] px-4 py-3 text-sm font-semibold text-[#2F483E] whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#2F483E]" aria-hidden="true" />
                <span>Kesalin!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Playful Scrapbook Closing Images */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-center gap-6 sm:flex-row sm:items-end"
      >
        <div className="scrapbook-card relative w-full max-w-md -rotate-2 rounded-3xl bg-[#FFFCFD] p-2.5 sm:w-[60%]">
          <WashiTape color="pink" className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 z-10 w-16 h-4" />
          <div className="overflow-hidden rounded-2xl border border-[#2F483E]/30 bg-[#FCE4EC]/30">
            <SafeImage
              src="/assets/aistudio/temp_image_93B61704-3D0C-4CF5-B6C6-DB8DDBC69EF6_de971ee2.jpeg"
              alt="Menuju 2027 yang josjis dan prikitiw"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        <div className="scrapbook-card relative w-full max-w-[230px] rotate-2 rounded-3xl bg-[#F2F7F4] p-2.5 sm:w-[36%]">
          <WashiTape color="green" className="absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-3 z-10 w-16 h-4" />
          <div className="overflow-hidden rounded-2xl border border-[#2F483E]/30 bg-[#DCEDE2]/30">
            <SafeImage
              src="/assets/aistudio/temp_image_FBDD4E71-971B-4750-9CBD-C5DDD10FA9DC_87497316.jpeg"
              alt="Nuhun — terima kasih sudah mampir"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </motion.div>

      {/* Simple Footer */}
      <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-dashed border-[#2F483E]/25 py-6 text-center text-xs md:text-sm text-[#2F483E]/72 sm:flex-row">
        <p className="font-medium">
          © {new Date().getFullYear()} {OWNER_PROFILE.name}
        </p>
        <p className="font-mono">
          {OWNER_PROFILE.instagramHandle} · {OWNER_PROFILE.email}
        </p>
      </footer>
    </section>
  );
}
