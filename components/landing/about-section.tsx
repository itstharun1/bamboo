import { Reveal, SectionHeading } from "./ui";

const aboutImage =
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80";

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <div className="absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <Reveal>
          <div className="relative">
            <div className="ambient-ring absolute -left-8 top-10 h-32 w-32 rounded-full" />
            <div className="ambient-ring absolute -bottom-8 right-10 h-40 w-40 rounded-full" />
            <div className="glass-panel overflow-hidden rounded-[34px]">
              <div
                className="min-h-[30rem] bg-cover bg-center"
                style={{ backgroundImage: `url(${aboutImage})` }}
              />
            </div>
            <div className="glass-panel absolute -bottom-8 right-6 max-w-xs rounded-[28px] p-5 sm:p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-gold/75">
                Atmosphere
              </p>
              <p className="mt-3 text-lg font-medium text-white">
                Soft lighting, warm materials, and a quiet premium energy.
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="About"
            title="A peaceful dining environment crafted for comfort and flavor."
            description="Bamboo Paradise offers a serene escape where familiar favorites arrive with thoughtful presentation, inviting interiors, and a hospitality style that feels warm, grounded, and refined."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              "Nature-inspired interiors with bamboo-rich tones",
              "Balanced menu for families, groups, and comfort seekers",
              "Soft premium lighting with cinematic evening depth",
              "Designed for slow meals, quick bites, and celebrations"
            ].map((point, index) => (
              <Reveal key={point} delay={0.1 + index * 0.08}>
                <div className="glass-panel rounded-[26px] p-5">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                      0{index + 1}
                    </span>
                    <p className="text-sm leading-7 text-cream/72">{point}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
