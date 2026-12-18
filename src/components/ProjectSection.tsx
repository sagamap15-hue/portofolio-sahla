import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X, ZoomIn } from 'lucide-react';
import { PhotoItem, PROJECTS, ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { BoltSticker, StarSticker, WashiTape } from './Stickers';

interface ProjectSectionProps {
  onOpenLightbox: (photos: PhotoItem[], startIndex: number) => void;
}

export function ProjectSection({ onOpenLightbox }: ProjectSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="project" className="relative mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="font-mono text-xs md:text-sm font-bold text-[#C56789]">
            karya yang udah pernah aku garap
          </p>
          <h2 className="mt-1 font-marker text-3xl md:text-5xl font-semibold tracking-tight text-[#2F483E] text-balance">
            Project <span className="italic text-[#C56789]">Pilihan</span>
          </h2>
        </div>
        <p className="max-w-md text-sm md:text-base text-[#2F483E]/80">
          Enam project favorit aku nih—klik kartunya buat kepoin detail tugas, tools, sama dokumentasinya!
        </p>
      </motion.div>

      {/* 6 Numbered Soft Scrapbook Project Cards */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => {
          const isPink = project.accent === 'pink';
          const bgCard = isPink ? 'bg-[#FCE4EC]/70' : 'bg-[#DCEDE2]/70';
          const numberColor = isPink ? 'text-[#C56789]' : 'text-[#6C927C]';

          return (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: (idx % 3) * 0.08 }}
              whileHover={{ y: -6, rotate: 0 }}
              className={`scrapbook-card group relative flex h-full cursor-pointer flex-col justify-between rounded-[1.75rem] ${bgCard} bg-clip-padding p-5 text-left ${project.rotateClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97E9E]`}
            >
              <WashiTape
                color={isPink ? 'green' : 'pink'}
                className="absolute -top-2.5 right-6 rotate-3 z-10 w-16 h-4"
              />

              <div>
                {/* Big Aesthetic Number + Year */}
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`font-marker italic text-5xl leading-none font-semibold ${numberColor} tabular-nums`}
                  >
                    {project.number}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#2F483E]/65 pt-1">
                    {project.year}
                  </span>
                </div>

                {/* Cover Visual */}
                <div className="mt-3 aspect-[4/3] overflow-hidden rounded-2xl border border-[#2F483E]/50 bg-white">
                  <SafeImage
                    src={project.coverSrc}
                    alt={project.coverAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Title & Role */}
                <div className="mt-4">
                  <p className="font-mono text-xs font-bold text-[#2F483E]/65 truncate">
                    {project.organizer || 'Project Kreatif'}
                  </p>
                  <h3 className="mt-1 font-marker text-xl font-semibold text-[#2F483E] leading-snug group-hover:text-[#C56789] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs md:text-sm font-semibold text-[#2F483E]/82">
                    {project.role}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-[#2F483E]/78 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Clean Footer Tools + Action Cue */}
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-dashed border-[#2F483E]/25 pt-3">
                <span className="font-mono text-xs font-bold text-[#2F483E]/75 truncate">
                  {project.tools.join(' · ')}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2F483E] shrink-0 group-hover:translate-x-0.5 transition-transform">
                  Kepoin detail
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2F483E]/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border-2 border-[#2F483E] bg-[#FCF8F9] p-6 md:p-8 shadow-[8px_8px_0px_rgba(47,72,62,0.28)]"
            >
              <StarSticker className="pointer-events-none hidden sm:block absolute top-4 right-16 w-9 h-9" />
              <BoltSticker className="pointer-events-none hidden sm:block absolute bottom-4 right-6 w-8 h-8" />

              {/* Top Close Row */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs md:text-sm font-bold text-[#C56789]">
                    <span>PROJECT {selectedProject.number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#2F483E]/70">{selectedProject.year}</span>
                    {selectedProject.organizer && (
                      <>
                        <span aria-hidden="true" className="text-[#2F483E]/35">
                          ·
                        </span>
                        <span className="text-[#2F483E]/70">{selectedProject.organizer}</span>
                      </>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-marker text-2xl md:text-4xl font-semibold text-[#2F483E] text-balance"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm md:text-base font-medium text-[#2F483E]/82">
                    Role: {selectedProject.role}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup detail proyek"
                  className="sticker-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FCE4EC] text-[#2F483E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm md:text-base leading-relaxed text-[#2F483E]/88">
                {selectedProject.summary}
              </p>

              {/* Tasks Breakdown */}
              <div className="mt-6 rounded-2xl border border-[#2F483E]/60 bg-[#FFFCFD] p-5">
                <h4 className="font-mono text-xs font-bold text-[#2F483E]/70">
                  yang aku kerjain di sini
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.tasks.map((task, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2.5 text-sm md:text-[15px] text-[#2F483E]">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#A9CBB7] ring-1 ring-[#2F483E]"
                      />
                      <span>
                        {task.label && <strong className="font-semibold">{task.label}: </strong>}
                        {task.detail}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-dashed border-[#2F483E]/20 pt-3 flex flex-wrap items-center gap-2 text-xs md:text-sm font-mono font-bold text-[#2F483E]">
                  <span className="text-[#C56789]">Tools:</span>
                  <span>{selectedProject.tools.join(' · ')}</span>
                </div>
              </div>

              {/* Project Visuals */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-bold text-[#2F483E]/70 mb-3">
                  intip dokumentasinya
                </h4>
                <div
                  className={`grid gap-4 ${
                    selectedProject.images.length === 1
                      ? 'grid-cols-1 max-w-sm'
                      : selectedProject.images.length === 2
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : 'grid-cols-1 sm:grid-cols-3'
                  }`}
                >
                  {selectedProject.images.map((img, iIdx) => {
                    const modalPhotos: PhotoItem[] = selectedProject.images.map((item, k) => ({
                      id: `${selectedProject.id}-modal-${k}`,
                      src: item.src,
                      alt: item.alt,
                      caption: item.caption,
                      category: selectedProject.title,
                    }));

                    return (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => onOpenLightbox(modalPhotos, iIdx)}
                        className="group relative cursor-pointer overflow-hidden rounded-2xl border-2 border-[#2F483E] bg-white p-2 text-left shadow-[3px_3px_0px_rgba(47,72,62,0.18)] hover:-translate-y-0.5 transition-transform"
                      >
                        <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[#2F483E]/25 bg-[#FCE4EC]/25">
                          <SafeImage
                            src={img.src}
                            alt={img.alt}
                            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#2F483E]/0 opacity-0 transition-all duration-200 group-hover:bg-[#2F483E]/35 group-hover:opacity-100">
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#2F483E] bg-[#FCF8F9] px-2.5 py-1 text-xs font-semibold text-[#2F483E]">
                              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                              Perbesar
                            </span>
                          </div>
                        </div>
                        <p className="mt-2 text-xs font-medium text-[#2F483E]/82">{img.caption}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
