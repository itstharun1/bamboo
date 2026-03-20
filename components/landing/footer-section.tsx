import { FacebookIcon, InstagramIcon } from "./icons";
import { Reveal } from "./ui";

export function FooterSection() {
  return (
    <footer className="border-t border-white/8 bg-black/20">
      <div className="section-shell py-10">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.36em] text-gold/75">
              Bamboo Paradise
            </p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-cream/66">
              A luxury-inspired restaurant landing page crafted around nature,
              serenity, and cinematic dining emotion.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="glass-panel flex h-12 w-12 items-center justify-center rounded-full text-cream/70 transition hover:text-white"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="glass-panel flex h-12 w-12 items-center justify-center rounded-full text-cream/70 transition hover:text-white"
              aria-label="Facebook"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
