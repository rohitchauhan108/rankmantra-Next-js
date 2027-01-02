"use client";

/* Shared motion + 3D helpers for the home page sections. */

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* Fades and lifts its children into view once, when scrolled to. */
export function Reveal({ children, delay = 0, y = 28, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* A card that tilts toward the mouse in 3D, with a moving glare. */
export function TiltCard({ children, className = "", max = 10, glare = true }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [style, setStyle] = useState({});
  const [glarePos, setGlarePos] = useState(null);

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setStyle({
      transform: `perspective(1000px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateZ(0)`,
    });
    setGlarePos({ x: px * 100, y: py * 100 });
  };

  const onLeave = () => {
    setStyle({ transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)" });
    setGlarePos(null);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative transition-transform duration-200 ease-out [transform-style:preserve-3d] ${className}`}
      style={style}
    >
      {children}
      {glare && glarePos && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.35), transparent 55%)`,
          }}
        />
      )}
    </div>
  );
}

/* Counts up from 0 to `to` when scrolled into view. */
export function CountUp({ to, suffix = "", duration = 1600 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setValue(to);
      return;
    }
    const el = ref.current;
    if (!el) return;
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration, reduce]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

/* Eyebrow pill + two-tone heading + lead line, used by every section. */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  lead,
  align = "center",
  dark = false,
}) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "text-center max-w-3xl mx-auto" : "max-w-2xl"}>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] ${
          dark
            ? "bg-white/10 text-red-300 border border-white/15"
            : "bg-red-50 text-red-600 border border-red-100"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
        {eyebrow}
      </span>
      <h2
        className={`mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] ${
          dark ? "text-white" : "text-gray-900"
        }`}
      >
        {title} {highlight && <span className={dark ? "text-red-500" : "text-red-600"}>{highlight}</span>}
      </h2>
      {lead && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed primary-font ${
            dark ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
