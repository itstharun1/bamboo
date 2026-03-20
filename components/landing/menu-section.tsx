"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  menuCategories,
  menuItems,
  type MenuCategory
} from "@/lib/site-data";
import { Reveal, SectionHeading, cn } from "./ui";

type MenuSectionProps = {
  activeCategory: MenuCategory;
  onCategoryChange: (category: MenuCategory) => void;
};

export function MenuSection({
  activeCategory,
  onCategoryChange
}: MenuSectionProps) {
  const filteredMenu =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="section-shell">
      <div className="rounded-[40px] border border-white/8 bg-white/[0.03] px-5 py-10 shadow-panel sm:px-8 lg:px-10 lg:py-14">
        <SectionHeading
          eyebrow="Curated Menu"
          title="Interactive comfort food, elevated with a premium visual rhythm."
          description="Browse signature drinks, desserts, starters, and combos through a glassmorphism menu designed to feel tactile, soft, and alive."
          align="center"
          className="max-w-3xl"
        />

        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {menuCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={cn(
                "rounded-full border px-5 py-3 text-xs uppercase tracking-[0.24em] transition duration-300",
                activeCategory === category
                  ? "border-gold/30 bg-gold/12 text-white shadow-glow"
                  : "border-white/10 bg-white/5 text-cream/65 hover:border-white/20 hover:text-white"
              )}
            >
              {category}
            </button>
          ))}
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {filteredMenu.map((item, index) => (
              <motion.article
                key={item.name}
                layout
                className="group glass-panel relative overflow-hidden rounded-[30px] p-6"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{ y: -8, scale: 1.01 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/12 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4">
                    <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-gold/80">
                      {item.badge}
                    </span>
                    <span className="text-lg font-semibold text-white">{item.price}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-white">{item.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-cream/68">{item.description}</p>
                  <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.24em] text-cream/42">
                    <span>{item.category}</span>
                    <span className="text-gold/75">Freshly served</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
