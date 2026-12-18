import { motion } from 'framer-motion';
import { HARD_SKILLS, SOFTWARE_TOOLS } from '../data/portfolioData';
import { BoltSticker, SpiralDoodle } from './Stickers';

export function SkillSection() {
  const marqueeHard = [...HARD_SKILLS, ...HARD_SKILLS, ...HARD_SKILLS];
  const marqueeTools = [...SOFTWARE_TOOLS, ...SOFTWARE_TOOLS, ...SOFTWARE_TOOLS];

  return (
    <section id="skill" className="relative py-14 md:py-20 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <p className="font-mono text-xs md:text-sm font-bold text-[#C56789]">
              bekal aku sehari-hari
            </p>
            <h2 className="mt-1 font-marker text-3xl md:text-5xl font-semibold tracking-tight text-[#2F483E] text-balance">
              Skill & <span className="italic text-[#7FA690]">Software</span>
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#2F483E]/80">
            Skill sama aplikasi yang paling sering aku pakai buat garap konten dari ide awal sampai siap tayang.
          </p>
        </motion.div>
      </div>

      {/* Dual Soft Marquee Ribbons */}
      <div className="marquee-wrapper space-y-3 border-y-2 border-[#2F483E] bg-[#FCE4EC]/75 py-4">
        {/* Track 1: Hard Skills */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee-left flex shrink-0 items-center gap-6 pr-6">
            {marqueeHard.map((skill, index) => (
              <span
                key={`hard-a-${index}`}
                className="inline-flex items-center gap-6 font-marker italic text-xl md:text-2xl font-medium text-[#2F483E] whitespace-nowrap"
              >
                <span>{skill}</span>
                <span aria-hidden="true" className="text-[#D97E9E]">
                  ✦
                </span>
              </span>
            ))}
          </div>
          <div className="animate-marquee-left flex shrink-0 items-center gap-6 pr-6" aria-hidden="true">
            {marqueeHard.map((skill, index) => (
              <span
                key={`hard-b-${index}`}
                className="inline-flex items-center gap-6 font-marker italic text-xl md:text-2xl font-medium text-[#2F483E] whitespace-nowrap"
              >
                <span>{skill}</span>
                <span className="text-[#D97E9E]">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Track 2: Software */}
        <div className="flex overflow-hidden bg-[#DCEDE2]/80 py-2 border-y border-dashed border-[#2F483E]/25">
          <div className="animate-marquee-right flex shrink-0 items-center gap-6 pr-6">
            {marqueeTools.map((tool, index) => (
              <span
                key={`tool-a-${index}`}
                className="inline-flex items-center gap-6 font-mono text-sm md:text-base font-bold text-[#2F483E] whitespace-nowrap"
              >
                <span>{tool}</span>
                <span aria-hidden="true" className="text-[#7FA690]">
                  ·
                </span>
              </span>
            ))}
          </div>
          <div className="animate-marquee-right flex shrink-0 items-center gap-6 pr-6" aria-hidden="true">
            {marqueeTools.map((tool, index) => (
              <span
                key={`tool-b-${index}`}
                className="inline-flex items-center gap-6 font-mono text-sm md:text-base font-bold text-[#2F483E] whitespace-nowrap"
              >
                <span>{tool}</span>
                <span className="text-[#7FA690]">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scannable Soft Scrapbook Cards */}
      <div className="mx-auto mt-10 max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {/* Card 1: Hard Skill */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -4, rotate: 0 }}
            className="scrapbook-card relative rounded-3xl bg-[#FCE4EC] p-6 md:p-8 md:-rotate-1"
          >
            <BoltSticker className="pointer-events-none absolute -top-4 -right-3 w-10 h-10" floatDelay={0.3} />
            <h3 className="font-marker text-2xl md:text-3xl font-semibold text-[#2F483E]">Hard Skill</h3>
            <p className="mt-1 text-sm text-[#2F483E]/78">
              Hal-hal yang paling sering aku kerjain di project & organisasi:
            </p>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HARD_SKILLS.map((skill, idx) => (
                <li
                  key={skill}
                  className="flex items-center gap-2.5 rounded-xl border border-[#2F483E]/70 bg-[#FFFCFD] px-3.5 py-2.5 text-sm font-medium text-[#2F483E]"
                >
                  <span className="font-mono text-xs font-bold text-[#C56789] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card 2: Software */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            whileHover={{ y: -4, rotate: 0 }}
            className="scrapbook-card relative rounded-3xl bg-[#DCEDE2] p-6 md:p-8 md:rotate-1"
          >
            <SpiralDoodle className="pointer-events-none absolute -bottom-4 -right-3 w-11 h-11" floatDelay={0.5} />
            <h3 className="font-marker text-2xl md:text-3xl font-semibold text-[#2F483E]">Software Andalan</h3>
            <p className="mt-1 text-sm text-[#2F483E]/78">
              Tools yang selalu kebuka tiap kali desain, edit foto-video, atau rapihin dokumen:
            </p>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOFTWARE_TOOLS.map((tool, idx) => (
                <li
                  key={tool}
                  className="flex items-center gap-2.5 rounded-xl border border-[#2F483E]/70 bg-[#FFFCFD] px-3.5 py-2.5 text-sm font-medium text-[#2F483E]"
                >
                  <span className="font-mono text-xs font-bold text-[#6C927C] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
