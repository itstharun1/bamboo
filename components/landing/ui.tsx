"use client";

import {
  type HTMLMotionProps,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring
} from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { useEffect } from "react";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 32
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", className)}>
      <span className="inline-flex rounded-full border border-gold/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold/80">
        {eyebrow}
      </span>
      <h2 className="text-balance mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      <p className="text-balance mt-5 max-w-2xl text-sm leading-7 text-cream/72 sm:text-base">
        {description}
      </p>
    </div>
  );
}

type MagneticButtonProps = Omit<HTMLMotionProps<"a">, "children"> & {
  children: ReactNode;
  variant?: "primary" | "ghost";
};

export function MagneticButton({
  children,
  className,
  variant = "primary",
  ...props
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 18, mass: 0.4 });

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - (bounds.left + bounds.width / 2);
    const offsetY = event.clientY - (bounds.top + bounds.height / 2);
    x.set(offsetX * 0.18);
    y.set(offsetY * 0.22);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      {...props}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3 text-sm font-medium tracking-[0.18em] transition-colors",
        variant === "primary"
          ? "border border-gold/35 bg-gradient-to-r from-[#f4deb0] via-gold to-[#8f6a21] text-ink shadow-glow"
          : "border border-white/14 bg-white/6 text-cream shadow-soft backdrop-blur-xl hover:border-gold/30 hover:text-white",
        className
      )}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      onBlur={reset}
    >
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.44),transparent_68%)] opacity-0 blur-xl transition duration-300 group-hover:opacity-100" />
      <span className="relative z-10">{children}</span>
    </motion.a>
  );
}

type TiltCardProps = {
  children: ReactNode;
  className?: string;
};

export function TiltCard({ children, className }: TiltCardProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const springRotateX = useSpring(rotateX, {
    stiffness: 170,
    damping: 18,
    mass: 0.5
  });
  const springRotateY = useSpring(rotateY, {
    stiffness: 170,
    damping: 18,
    mass: 0.5
  });
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.24), rgba(255,255,255,0.08) 18%, transparent 54%)`;

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateY.set(offsetX * 13);
    rotateX.set(offsetY * -12);
    glareX.set(((event.clientX - bounds.left) / bounds.width) * 100);
    glareY.set(((event.clientY - bounds.top) / bounds.height) * 100);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  }

  return (
    <div className="[perspective:1400px]">
      <motion.div
        className={cn("relative overflow-hidden rounded-[32px] [transform-style:preserve-3d]", className)}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          willChange: "transform"
        }}
        onMouseMove={handleMove}
        onMouseLeave={reset}
      >
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
          style={{ backgroundImage: glare }}
        />
        <div className="relative z-10 [transform:translateZ(28px)]">{children}</div>
      </motion.div>
    </div>
  );
}

export function SpotlightCursor() {
  const x = useMotionValue(-160);
  const y = useMotionValue(-160);
  const opacity = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 24, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 120, damping: 24, mass: 0.6 });
  const springOpacity = useSpring(opacity, { stiffness: 120, damping: 18 });

  useEffect(() => {
    function handleMove(event: globalThis.MouseEvent) {
      x.set(event.clientX - 160);
      y.set(event.clientY - 160);
      opacity.set(0.85);
    }

    function handleLeave() {
      opacity.set(0);
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, [opacity, x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(232,198,122,0.22),rgba(76,175,80,0.1)_42%,transparent_72%)] blur-3xl md:block"
      style={{ x: springX, y: springY, opacity: springOpacity }}
    />
  );
}
