"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { floatingLeaves, heroBadges, heroStats } from "@/lib/site-data";
import { SparkIcon } from "./icons";
import { MagneticButton, Reveal, TiltCard } from "./ui";

const heroImages = {
  ambience:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
  table:
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
  dish:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
} as const;

export function HeroSection() {
  const { scrollY } = useScroll();
  const backdropY = useTransform(scrollY, [0, 900], [0, 150]);
  const backdropScale = useTransform(scrollY, [0, 900], [1, 1.08]);
  const detailY = useTransform(scrollY, [0, 800], [0, -40]);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <motion.div className="absolute inset-0" style={{ y: backdropY, scale: backdropScale }}>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${heroImages.ambience})` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(6,18,14,0.82),rgba(9,25,19,0.54),rgba(6,18,14,0.84))]" />
      </motion.div>

      <div className="absolute inset-0 bg-ambiance opacity-95" />
      <div className="absolute left-1/2 top-20 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px]" />
      <div className="absolute right-[8%] top-[16%] h-[24rem] w-[5rem] rotate-[16deg] hero-ray" />
      <div className="absolute left-[6%] top-[18%] h-[18rem] w-[4rem] -rotate-[18deg] hero-ray opacity-35" />
      <div className="absolute bottom-0 left-0 h-64 w-full bg-gradient-to-t from-[#06120e] via-[#06120e]/70 to-transparent" />

      {floatingLeaves.map((leaf) => (
        <motion.span
          key={`${leaf.left}-${leaf.top}`}
          className="leaf-particle"
          style={{
            left: leaf.left,
            top: leaf.top,
            width: leaf.size,
            height: leaf.size * 0.62
          }}
          animate={{
            x: [0, 18, -10, 0],
            y: [0, -24, 18, 0],
            rotate: [0, 12, -8, 0]
          }}
          transition={{
            duration: leaf.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: leaf.delay
          }}
        />
      ))}

      <div className="section-shell relative z-10 grid gap-12 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-20">
        <div className="max-w-2xl">
          <Reveal>
            <div className="mb-6 flex flex-wrap gap-3">
              {heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="glass-panel rounded-full px-4 py-2 text-xs uppercase tracking-[0.25em] text-gold/75"
                >
                  {badge}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-sm uppercase tracking-[0.44em] text-bamboo/80">
              Keeranatham, Coimbatore
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <h1 className="text-balance mt-5 text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-8xl">
              Experience
              <span className="gold-text block">Nature&apos;s Flavor</span>
            </h1>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="text-balance mt-6 max-w-xl text-base leading-8 text-cream/74 sm:text-lg">
              A serene dining experience blending taste, nature, and comfort with
              elevated textures, warm service, and a cinematic premium mood.
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticButton href="#menu">Explore Menu</MagneticButton>
              <MagneticButton href="#contact" variant="ghost">
                Reserve Table
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={0.34}>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="glass-panel rounded-[26px] p-5">
                  <p className="text-lg font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-cream/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div style={{ y: detailY }} className="relative flex flex-col gap-6 lg:min-h-[40rem]">
          <Reveal className="lg:absolute lg:left-0 lg:top-12 lg:w-[72%]" delay={0.18}>
            <TiltCard className="glass-panel group">
              <div className="relative min-h-[24rem] overflow-hidden rounded-[32px] border border-white/5">
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${heroImages.table})` }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,20,15,0.08),rgba(7,20,15,0.72),rgba(7,20,15,0.94))]" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.26em] text-gold/75">
                    Signature space
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold text-white">
                    Interior calm shaped by bamboo textures and warm light.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-7 text-cream/72">
                    Layered seating, quiet corners, and an atmosphere built for long,
                    comfortable meals.
                  </p>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal
            className="glass-panel rounded-[28px] p-6 lg:absolute lg:right-0 lg:top-0 lg:w-[47%]"
            delay={0.24}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-gold/75">
                  Today&apos;s mood
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  Slow lunches. Warm evenings. Polished comfort.
                </h3>
              </div>
              <span className="ambient-ring flex h-12 w-12 items-center justify-center rounded-full text-gold">
                <SparkIcon className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-cream/70">
              Thoughtful plating, natural materials, and a premium softness that keeps
              the space calm even during busy service.
            </p>
          </Reveal>

          <Reveal
            className="glass-panel overflow-hidden rounded-[30px] lg:absolute lg:bottom-8 lg:right-10 lg:w-[56%]"
            delay={0.32}
          >
            <div className="grid sm:grid-cols-[0.95fr_1.05fr]">
              <img
                src={heroImages.dish}
                alt="Signature dining plate"
                className="h-56 w-full object-cover sm:h-full"
              />
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.26em] text-gold/75">
                  Curated comfort
                </p>
                <p className="mt-4 text-2xl font-semibold text-white">
                  Plates designed for flavorful familiarity with an elevated finish.
                </p>
                <div className="mt-5 space-y-3 text-sm text-cream/68">
                  <p>Paneer 65 and Gobi Manchurian for vibrant starters.</p>
                  <p>Fresh juice, milkshake, and dessert pairings for softer endings.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-xs uppercase tracking-[0.34em] text-cream/55"
      >
        Scroll
        <span className="flex h-16 w-10 items-start justify-center rounded-full border border-white/12 bg-white/5 p-2">
          <motion.span
            className="h-3 w-3 rounded-full bg-gold"
            animate={{ y: [0, 24, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
          />
        </span>
      </a>
    </section>
  );
}
