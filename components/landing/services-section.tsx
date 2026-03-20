import { services } from "@/lib/site-data";
import { BagIcon, DeliveryIcon, LeafIcon, PlateIcon } from "./icons";
import { Reveal, SectionHeading, TiltCard } from "./ui";

export function ServicesSection() {
  return (
    <section id="services" className="section-shell">
      <SectionHeading
        eyebrow="Services"
        title="Thoughtful dining support across every way guests choose to order."
        description="Every service touchpoint keeps the same tone: calm, polished, and built around convenience without losing the warmth of the brand."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.08}>
            <TiltCard className="glass-panel group h-full p-6">
              <div className="flex h-full flex-col">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold transition duration-300 group-hover:scale-110 group-hover:shadow-glow">
                  {service.icon === "dine" && <PlateIcon className="h-6 w-6" />}
                  {service.icon === "bag" && <BagIcon className="h-6 w-6" />}
                  {service.icon === "delivery" && <DeliveryIcon className="h-6 w-6" />}
                  {service.icon === "leaf" && <LeafIcon className="h-6 w-6" />}
                </span>
                <h3 className="mt-6 text-2xl font-semibold text-white">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-cream/70">{service.description}</p>
                <span className="mt-6 text-xs uppercase tracking-[0.24em] text-bamboo/80">
                  Premium convenience
                </span>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
