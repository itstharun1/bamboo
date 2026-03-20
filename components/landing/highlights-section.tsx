import { experienceHighlights } from "@/lib/site-data";
import { FamilyIcon, GroupIcon, ParkingIcon, SparkIcon } from "./icons";
import { Reveal, SectionHeading, TiltCard } from "./ui";

export function HighlightsSection() {
  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="Experience Highlights"
        title="Designed for casual comfort with enough polish to feel special."
        description="These feature cards add tactile motion and depth while reflecting the qualities guests notice first when they arrive."
        align="center"
        className="max-w-3xl"
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {experienceHighlights.map((highlight, index) => (
          <Reveal key={highlight.title} delay={index * 0.08}>
            <TiltCard className="glass-panel group h-full p-6">
              <div className="flex h-full flex-col">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/20 bg-white/5 text-gold">
                  {highlight.icon === "spark" && <SparkIcon className="h-6 w-6" />}
                  {highlight.icon === "group" && <GroupIcon className="h-6 w-6" />}
                  {highlight.icon === "family" && <FamilyIcon className="h-6 w-6" />}
                  {highlight.icon === "parking" && <ParkingIcon className="h-6 w-6" />}
                </span>
                <h3 className="mt-6 text-2xl font-semibold text-white">{highlight.title}</h3>
                <p className="mt-4 text-sm leading-7 text-cream/68">{highlight.description}</p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
