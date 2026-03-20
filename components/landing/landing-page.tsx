"use client";

import { AnimatePresence, motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { galleryItems, navigation, type MenuCategory } from "@/lib/site-data";
import { AboutSection } from "./about-section";
import { ContactSection } from "./contact-section";
import { FooterSection } from "./footer-section";
import { GallerySection } from "./gallery-section";
import { HeroSection } from "./hero-section";
import { HighlightsSection } from "./highlights-section";
import { MenuSection } from "./menu-section";
import { ServicesSection } from "./services-section";
import { InfoSection } from "./info-section";
import { MagneticButton, SpotlightCursor } from "./ui";

type GalleryItem = (typeof galleryItems)[number];

export function LandingPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!selectedImage) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedImage]);

  return (
    <div className="relative overflow-x-clip">
      <SpotlightCursor />
      <motion.div
        className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-gradient-to-r from-bamboo via-gold to-cream"
        style={{ scaleX: scrollYProgress }}
      />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[#07140f]/75 px-5 py-3 shadow-panel backdrop-blur-2xl">
          <a href="#home" className="flex items-center gap-3 text-sm text-white">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/25 bg-white/10 text-gold">
              BP
            </span>
            <span>
              <span className="block font-semibold uppercase tracking-[0.28em] text-gold/80">
                Bamboo Paradise
              </span>
              <span className="block text-xs text-cream/60">
                Cafe &amp; Restaurant
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rich-link text-sm text-cream/75 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <MagneticButton href="#contact" variant="ghost" className="hidden sm:inline-flex">
            Reserve Table
          </MagneticButton>
        </div>
      </header>

      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <ServicesSection />
        <InfoSection />
        <HighlightsSection />
        <GallerySection onSelect={setSelectedImage} />
        <ContactSection />
      </main>

      <FooterSection />

      <AnimatePresence>
        {selectedImage ? (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/72 p-4 backdrop-blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-[#06120e]/90 shadow-panel"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.24em] text-cream/70 transition hover:border-gold/30 hover:text-white"
              >
                Close
              </button>

              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="h-[55vh] w-full object-cover lg:h-[80vh]"
                />
                <div className="flex flex-col justify-end p-8">
                  <span className="inline-flex w-fit rounded-full border border-gold/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-gold/75">
                    Gallery moment
                  </span>
                  <h3 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">
                    {selectedImage.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-cream/72 sm:text-base">
                    {selectedImage.subtitle}
                  </p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    <div className="glass-panel rounded-[24px] p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-gold/70">
                        Ambience
                      </p>
                      <p className="mt-2 text-sm text-cream/75">
                        Bamboo-rich interiors, warm light, and a cinematic calm.
                      </p>
                    </div>
                    <div className="glass-panel rounded-[24px] p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-gold/70">
                        Best enjoyed
                      </p>
                      <p className="mt-2 text-sm text-cream/75">
                        During slow lunches, group dinners, and late evening visits.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
