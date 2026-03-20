"use client";

import { motion } from "framer-motion";
import { galleryItems } from "@/lib/site-data";
import { Reveal, SectionHeading, cn } from "./ui";

type GallerySectionProps = {
  onSelect: (item: (typeof galleryItems)[number]) => void;
};

export function GallerySection({ onSelect }: GallerySectionProps) {
  return (
    <section id="gallery" className="section-shell">
      <SectionHeading
        eyebrow="Gallery"
        title="A masonry showcase built to feel cinematic, tactile, and alive."
        description="Each frame is treated like an atmosphere sample, highlighting the restaurant's mood, food styling, and layered interior glow."
      />

      <div className="mt-10 columns-1 gap-5 md:columns-2 xl:columns-3">
        {galleryItems.map((item, index) => (
          <Reveal key={item.title} className="mb-5 break-inside-avoid" delay={index * 0.05}>
            <motion.button
              type="button"
              onClick={() => onSelect(item)}
              className={cn(
                "group relative block w-full overflow-hidden rounded-[30px] border border-white/10 bg-white/5 text-left shadow-soft backdrop-blur-xl",
                item.span === "tall" && "min-h-[30rem]",
                item.span === "wide" && "min-h-[22rem]",
                item.span === "standard" && "min-h-[25rem]"
              )}
              whileHover={{ y: -8 }}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,22,17,0.08),rgba(8,22,17,0.55),rgba(8,22,17,0.94))]" />
              <div className="relative flex min-h-[inherit] items-end p-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-gold/75">
                    View full frame
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-cream/70">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </motion.button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
