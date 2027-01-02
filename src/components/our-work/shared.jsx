"use client";

/* Pieces shared by the three portfolio pages (web, SEO, social).

   Visual concept: "the studio floor". Each hero is a lit 3D stage on an
   oxblood background, with a perspective floor grid receding into the
   distance and the client work standing on it as a real 3D object that
   tilts with the visitor's pointer.

   Palette
     oxblood night  #1A0709  dark sections
     ember          #3B0D12  stage light
     signal red     #DC2626  brand (tailwind red-600)
     blush          #FECACA  soft accents on light sections
     paper          #FEFAF8  light sections

   The pages sit inside `.clean-type` (globals.css), which turns off the
   site-wide black-to-red gradient headings: on these dark and red
   backgrounds that gradient made the headlines unreadable. */

import Link from "next/link";
import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ChevronRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Reveal } from "@/components/home/fx";

export const PORTFOLIOS = [
  { slug: "web-development", label: "Web Development", short: "Web" },
  { slug: "seo", label: "SEO & GMB", short: "SEO" },
  { slug: "social-media-marketing", label: "Social Media", short: "Social" },
];

export const NIGHT = "#1A0709";
const EASE = [0.22, 1, 0.36, 1];

/* White type with a solid red extrusion, so the headline reads as an object on the stage. */
export const EXTRUDE =
  "0 1px 0 #b91c1c, 0 2px 0 #a51a1a, 0 3px 0 #911818, 0 4px 0 #7f1616, 0 5px 0 #6d1414, 0 6px 0 #5b1212, 0 18px 28px rgba(0,0,0,0.55)";

/* ---------- 3D primitives ---------- */

/* Pointer position across the window, -0.5 to 0.5 on each axis. Stays at 0 for touch and reduced motion. */
function usePointer() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e) => {
      x.set(e.clientX / window.innerWidth - 0.5);
      y.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);
  return { x, y };
}

/* A perspective stage. Children are positioned in 3D with <Layer z={...}>. */
export function Scene3D({ children, className = "", tiltX = 0, tiltY = 0, range = 7, perspective = 1600 }) {
  const { x, y } = usePointer();
  const spring = { stiffness: 70, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [tiltX + range, tiltX - range]), spring);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [tiltY - range, tiltY + range]), spring);
  return (
    <div className={className} style={{ perspective }}>
      <motion.div className="relative h-full w-full" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
    </div>
  );
}

/* One plane of a Scene3D. It flies forward from deep in the scene on load. */
export function Layer({ z = 0, delay = 0, className = "", style, children }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ ...style, transformStyle: "preserve-3d" }}
      initial={reduce ? false : { opacity: 0, z: z - 420 }}
      animate={{ opacity: 1, z }}
      transition={{ delay, duration: 1.1, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* The receding floor grid under each hero stage. */
export function StageFloor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] overflow-hidden" style={{ perspective: 600 }}>
      <div
        className="absolute -inset-x-1/2 bottom-[-40%] h-[160%] origin-bottom opacity-50"
        style={{
          transform: "rotateX(72deg)",
          backgroundImage:
            "linear-gradient(rgba(254,202,202,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(254,202,202,0.22) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to top, black 10%, transparent 80%)",
          WebkitMaskImage: "linear-gradient(to top, black 10%, transparent 80%)",
        }}
      />
    </div>
  );
}

/* ---------- Hero ---------- */

/* Oxblood hero: breadcrumb, extruded headline, lead, optional stats, and the 3D stage.
   layout="side" puts the stage on the right; layout="stacked" runs it full width under the text. */
export function PortfolioHero({ title, highlight, lead, stats = [], visual, current, layout = "side" }) {
  const stacked = layout === "stacked";
  const reduce = useReducedMotion();
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.7, ease: EASE },
  });

  return (
    <section
      className="relative overflow-hidden pb-24 pt-28 text-white sm:pt-32 lg:pb-32 lg:pt-36"
      style={{ background: `radial-gradient(ellipse 70% 60% at 70% 45%, #4a1016 0%, #2a0a0e 45%, ${NIGHT} 80%)` }}
    >
      <StageFloor />
      {/* stage light from above */}
      <div aria-hidden className="pointer-events-none absolute left-[55%] top-0 h-[70%] w-[40%] -translate-x-1/2 bg-gradient-to-b from-red-400/15 to-transparent blur-3xl" />

      <div className={`relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 ${stacked ? "" : "items-center lg:grid-cols-[1fr_1.1fr]"}`}>
        <div className={stacked ? "grid gap-x-16 lg:grid-cols-[1.15fr_1fr] lg:items-end" : ""}>
          <div>
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-sm text-white/55">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <ChevronRight size={14} aria-hidden />
            <span>Our portfolio</span>
            <ChevronRight size={14} aria-hidden />
            <span className="text-red-300">{PORTFOLIOS.find((p) => p.slug === current)?.label}</span>
          </nav>

          <motion.h1
            {...fade(0.05)}
            className="text-[2.6rem] leading-[1.02] text-white sm:text-6xl lg:text-[4.25rem]"
            style={{ fontWeight: 700, letterSpacing: "-0.02em", textShadow: EXTRUDE }}
          >
            {title} <span className="text-red-500">{highlight}</span>
          </motion.h1>
          </div>
          <div>

          <motion.p {...fade(0.15)} className={`${stacked ? "mt-8 lg:mt-0" : "mt-8"} max-w-[34rem] text-base leading-relaxed text-white/75 md:text-lg`}>
            {lead}
          </motion.p>

          {stats.length > 0 && (
            <motion.dl {...fade(0.25)} className="mt-9 flex max-w-xl flex-wrap divide-x divide-white/15">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse px-5 first:pl-0">
                  <dt className="mt-1 text-sm text-white/55">{s.label}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight text-white">{s.value}</dd>
                </div>
              ))}
            </motion.dl>
          )}

          <motion.div {...fade(0.35)} className="mt-10 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_5px_0_#7f1d1d,0_18px_40px_-10px_rgba(220,38,38,0.8)] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#7f1d1d,0_12px_30px_-10px_rgba(220,38,38,0.8)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              See the work <ArrowRight size={16} aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Start a project
            </a>
          </motion.div>
          </div>
        </div>

        {!stacked && <div className="relative">{visual}</div>}
      </div>
      {stacked && <div className="relative">{visual}</div>}
    </section>
  );
}

/* Links the three portfolio pages. Sits on the hero's bottom edge as a row of 3D keycaps (not sticky). */
export function PortfolioSwitcher({ current }) {
  return (
    <nav aria-label="Portfolio sections" className="relative z-10 -mt-8 flex justify-center px-4">
      <div className="flex gap-2 rounded-[22px] border border-[#eadfd9] bg-white p-2 shadow-[0_8px_0_#eadfd9,0_30px_50px_-20px_rgba(26,7,9,0.45)]">
        {PORTFOLIOS.map((p) => {
          const active = p.slug === current;
          return (
            <Link
              key={p.slug}
              href={`/our-work/${p.slug}/`}
              aria-current={active ? "page" : undefined}
              className={`rounded-2xl px-4 py-2.5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:px-6 ${
                active
                  ? "translate-y-0.5 bg-red-600 text-white shadow-[0_2px_0_#7f1d1d]"
                  : "bg-[#FEFAF8] text-gray-700 shadow-[0_4px_0_#eadfd9] hover:-translate-y-0.5 hover:text-red-600 hover:shadow-[0_6px_0_#fecaca]"
              }`}
            >
              <span className="sm:hidden">{p.short}</span>
              <span className="hidden sm:inline">{p.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/* ---------- Section pieces ---------- */

/* Section heading for the portfolio pages: one solid heading and a lead line, no eyebrow pill.
   Takes the same props as the home page's SectionHeading so it can stand in for it. */
export function PortfolioHeading({ title, highlight, lead, align = "center", dark = false }) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <h2
        className={`text-3xl leading-[1.08] sm:text-4xl lg:text-5xl ${dark ? "text-white" : "text-gray-900"}`}
        style={{ fontWeight: 700, letterSpacing: "-0.02em" }}
      >
        {title} {highlight && <span className={dark ? "text-red-500" : "text-red-600"}>{highlight}</span>}
      </h2>
      {lead && (
        <p className={`mt-5 text-base leading-relaxed md:text-lg ${dark ? "text-white/65" : "text-gray-600"} ${centered ? "mx-auto max-w-2xl" : ""}`}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}

/* A wall of tool logos on raised keycap tiles. */
export function ToolsWall({ tools }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {tools.map((t, i) => (
        <Reveal key={t.name} delay={(i % 4) * 0.05}>
          <li className="group flex h-32 flex-col items-center justify-center gap-3 rounded-3xl border border-[#eadfd9] bg-white p-5 shadow-[0_8px_0_#eadfd9] transition duration-200 hover:translate-y-1 hover:shadow-[0_4px_0_#fecaca]">
            <img src={t.img} alt="" loading="lazy" className="h-14 w-full object-contain" />
            <span className="text-sm font-semibold text-gray-600">{t.name}</span>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

const CONTACT = [
  { Icon: Mail, label: "Email", value: "info@rankmantra.com", href: "mailto:info@rankmantra.com" },
  { Icon: Phone, label: "Phone", value: "+91 89792 49912", href: "tel:+918979249912" },
  { Icon: Globe, label: "Website", value: "rankmantra.com", href: "https://rankmantra.com" },
  { Icon: MapPin, label: "Office", value: "Shyam Tower, Shimla Bypass Road, Dehradun 248171" },
];

/* Closing call to action: a thick red slab with the contact details. */
export function PortfolioContact({ title, highlight, lead }) {
  return (
    <section id="contact" className="scroll-mt-24 bg-[#FEFAF8] px-5 pb-28 pt-8 sm:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-gradient-to-br from-red-600 via-red-600 to-red-800 p-8 text-white shadow-[0_14px_0_#7f1d1d,0_50px_90px_-30px_rgba(127,29,29,0.8)] sm:p-12 lg:p-16">
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-white/10" />
        <div aria-hidden className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="text-3xl leading-[1.08] text-white sm:text-4xl lg:text-5xl" style={{ fontWeight: 700, letterSpacing: "-0.02em" }}>
              {title} {highlight}
            </h2>
            <p className="mt-5 max-w-lg text-base text-red-50/90 md:text-lg">{lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us/"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-red-700 shadow-[0_5px_0_#7f1d1d] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#7f1d1d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Contact us <ArrowRight size={16} aria-hidden />
              </Link>
              <a
                href="https://wa.me/918979249912"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <FaWhatsapp size={18} aria-hidden /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {CONTACT.map(({ Icon, label, value, href }) => {
              const body = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Icon size={18} aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold text-red-100/80">{label}</span>
                    <span className="mt-0.5 block text-sm font-semibold leading-snug text-white">{value}</span>
                  </span>
                </>
              );
              const cls = "flex h-full items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4";
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} className={`${cls} transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}>
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
