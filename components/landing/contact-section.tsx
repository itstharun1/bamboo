import { ArrowUpRightIcon } from "./icons";
import { MagneticButton, Reveal, SectionHeading } from "./ui";

export function ContactSection() {
  return (
    <section id="contact" className="section-shell pb-24">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="glass-panel overflow-hidden rounded-[34px]">
            <iframe
              title="Bamboo Paradise Cafe & Restaurant map"
              src="https://maps.google.com/maps?q=Keeranatham%2C%20Coimbatore&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-[28rem] w-full border-0 grayscale-[0.2] contrast-[1.05] saturate-[0.85]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-[34px] p-8 lg:p-10">
            <div className="absolute -right-12 top-0 h-48 w-48 rounded-full bg-gold/10 blur-[100px]" />
            <div className="relative">
              <SectionHeading
                eyebrow="Contact"
                title="Reserve your next calm, flavor-forward dining moment."
                description="Reach out for table bookings, directions, or a quick call before you head over. Everything is designed to keep the path to visit simple."
              />

              <div className="mt-8 space-y-4">
                {[
                  {
                    title: "Phone",
                    value: "+91 81909 09555",
                    href: "tel:+918190909555"
                  },
                  {
                    title: "Address",
                    value: "Keeranatham, Coimbatore, India",
                    href: "https://www.google.com/maps/search/?api=1&query=Keeranatham+Coimbatore"
                  },
                  {
                    title: "Hours",
                    value: "12 PM - 11 PM | All days",
                    href: "#home"
                  }
                ].map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/5 px-5 py-5 transition hover:border-gold/25 hover:bg-white/8"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-gold/75">
                        {item.title}
                      </p>
                      <p className="mt-2 text-lg font-medium text-white">{item.value}</p>
                    </div>
                    <span className="text-gold">
                      <ArrowUpRightIcon className="h-5 w-5" />
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton href="tel:+918190909555">Call Now</MagneticButton>
                <MagneticButton
                  href="https://www.google.com/maps/search/?api=1&query=Keeranatham+Coimbatore"
                  variant="ghost"
                  target="_blank"
                  rel="noreferrer"
                >
                  Get Directions
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
