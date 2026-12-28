"use client";

import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { PhotoItem, PHOTOS } from "@/data/photos";
import CinematicLoader from "./CinematicLoader";
import CustomCursor from "./CustomCursor";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import FloatingGallery3D from "./FloatingGallery3D";
import FeaturedShowcase from "./FeaturedShowcase";
import StorytellingSection from "./StorytellingSection";
import PortfolioSection from "./PortfolioSection";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import ImageLightbox from "./ImageLightbox";

export default function PortfolioApp() {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [lightboxList, setLightboxList] = useState<PhotoItem[]>(PHOTOS);

  const openPhoto = useCallback((photo: PhotoItem, list?: PhotoItem[]) => {
    setLightboxList(list && list.length > 0 ? list : PHOTOS);
    setSelectedPhoto(photo);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedPhoto(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-midnight text-ivory">
        <CinematicLoader />
        <CustomCursor />
        <Navbar />

        <main>
          <HeroSection onSelectPhoto={(p) => openPhoto(p, PHOTOS)} />
          <FloatingGallery3D onSelectPhoto={(p) => openPhoto(p, PHOTOS)} />
          <FeaturedShowcase onSelectPhoto={(p) => openPhoto(p, PHOTOS)} />
          <StorytellingSection onSelectPhoto={(p) => openPhoto(p, PHOTOS)} />
          <PortfolioSection onSelectPhoto={openPhoto} />
          <AboutSection onSelectPhoto={(p) => openPhoto(p, PHOTOS)} />
          <ContactSection />
        </main>

        <Footer />

        <ImageLightbox
          photo={selectedPhoto}
          photos={lightboxList}
          onClose={closeLightbox}
          onChange={setSelectedPhoto}
        />
      </div>
    </MotionConfig>
  );
}
