import { restaurantInfo } from "@/lib/site-data";
import {
  ClockIcon,
  LocationIcon,
  PhoneIcon,
  PriceTagIcon,
  SparkIcon
} from "./icons";
import { MagneticButton, Reveal, SectionHeading } from "./ui";

export function InfoSection() {
  return (
    <section className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <SectionHeading
            eyebrow="Restaurant Info"
            title="Practical details presented with the same premium calm as the dining room."
            description="Useful information is surfaced in soft glass cards so guests can plan quickly without breaking the immersive feel of the page."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {restaurantInfo.map((item, index) => (
              <Reveal key={item.label} delay={0.08 * index}>
                <div className="glass-panel rounded-[28px] p-6">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-gold">
                      {item.label === "Price" && <PriceTagIcon className="h-5 w-5" />}
                      {item.label === "Timings" && <ClockIcon className="h-5 w-5" />}
                      {item.label === "Phone" && <PhoneIcon className="h-5 w-5" />}
                      {item.label === "Location" && <LocationIcon className="h-5 w-5" />}
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-gold/75">
                        {item.label}
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-cream/68">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-[34px] p-8 lg:p-10">
            <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-gold/12 blur-[100px]" />
            <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-bamboo/15 blur-[110px]" />
            <div className="relative">
              <span className="inline-flex rounded-full border border-gold/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-gold/75">
                Planning your visit
              </span>
              <h3 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">
                Casual luxury that still feels inviting and effortless.
              </h3>
              <p className="mt-5 max-w-xl text-sm leading-8 text-cream/72 sm:text-base">
                Whether you are arriving for a family meal, a quick combo, or a quieter
                evening catch-up, Bamboo Paradise keeps the mood warm, grounded, and
                visually rich from arrival to dessert.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Comfort-first layout with intimate corners",
                  "Quick service formats for takeaway and delivery",
                  "Perfect for lunch breaks, evening snacks, and relaxed dinners"
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-4 rounded-[22px] border border-white/8 bg-white/5 px-4 py-4"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 bg-gold/10 text-gold">
                      <SparkIcon className="h-4 w-4" />
                    </span>
                    <p className="text-sm text-cream/74">{point}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton href="#contact">Plan Your Visit</MagneticButton>
                <MagneticButton href="tel:+918190909555" variant="ghost">
                  Call Now
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
