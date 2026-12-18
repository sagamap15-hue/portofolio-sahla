/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { HobbyFeedSection } from './components/HobbyFeedSection';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { ProjectSection } from './components/ProjectSection';
import { SkillSection } from './components/SkillSection';
import { SparkleCursor } from './components/SparkleCursor';
import { PhotoItem } from './data/portfolioData';

export default function App() {
  const [lightboxPhotos, setLightboxPhotos] = useState<PhotoItem[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleOpenLightbox = useCallback((photos: PhotoItem[], startIndex: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(startIndex);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxPhotos(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="scrapbook-grid-bg min-h-screen text-[#2F483E]">
        <SparkleCursor />
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <SkillSection />
          <ExperienceSection onOpenLightbox={handleOpenLightbox} />
          <ProjectSection onOpenLightbox={handleOpenLightbox} />
          <GallerySection onOpenLightbox={handleOpenLightbox} />
          <HobbyFeedSection onOpenLightbox={handleOpenLightbox} />
          <ContactSection />
        </main>

        <LightboxModal
          photos={lightboxPhotos}
          currentIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onChangeIndex={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}
