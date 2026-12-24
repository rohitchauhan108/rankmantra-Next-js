"use client";

/* Pieces shared by the three portfolio pages (web, SEO, social). */

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Reveal } from "@/components/home/fx";

export const PORTFOLIOS = [
  { slug: "web-development", label: "Web Development", short: "Web" },
  { slug: "seo", label: "SEO & GMB", short: "SEO" },
  { slug: "social-media-marketing", label: "Social Media", short: "Social" },
];

/* Dark hero with breadcrumb, title, lead, stat chips and a visual slot on the right. */
export function PortfolioHero({ eyebrow, title, highlight, lead, stats = [], visual, current }) {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-[#0d0b0b] pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-28 text-white secondary-font">
      {/* glow + grid */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-red-600/30 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 right-0 h-[480px] w-[480px] rounded-full bg-orange-500/15 blur-[140px]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs font-medium text-white/50">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <span>Our Portfolio</span>
            <ChevronRight size={14} />
            <span className="text-red-400">{PORTFOLIOS.find((p) => p.slug === current)?.label}</span>
          </nav>

          <motion.span
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-red-300"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
            {eyebrow}
          </motion.span>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {title}{" "}
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-orange-300 bg-clip-text text-transparent">
              {highlight}
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7 }}
            className="primary-font mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
          >
            {lead}
          </motion.p>

          {stats.length > 0 && (
            <motion.dl
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.7 }}
              className="mt-9 grid max-w-xl grid-cols-3 gap-3"
            >
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur">
                  <dt className="order-2 mt-1 text-[11px] uppercase tracking-wider text-white/50">{s.label}</dt>
                  <dd className="text-2xl font-extrabold text-white sm:text-3xl">{s.value}</dd>
                </div>
              ))}
            </motion.dl>
          )}

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.7 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-[0_10px_30px_-8px_rgba(220,38,38,0.7)] transition hover:bg-red-500"
            >
              See the work <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Start a project
            </a>
          </motion.div>
        </div>

        <div className="relative">{visual}</div>
      </div>
    </section>
  );
}

/* Sticky pill bar that links the three portfolio pages together. */
export function PortfolioSwitcher({ current }) {
  return (
    <div className="sticky top-16 z-30 flex justify-center px-4 py-4 pointer-events-none secondary-font">
      <div className="pointer-events-auto flex gap-1 rounded-full border border-[#eadfd9] bg-white/90 p-1.5 shadow-[0_10px_30px_-12px_rgba(122,105,96,0.35)] backdrop-blur">
        {PORTFOLIOS.map((p) => {
          const active = p.slug === current;
          return (
            <Link
              key={p.slug}
              href={`/our-work/${p.slug}/`}
              aria-current={active ? "page" : undefined}
              className={`relative rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition sm:px-5 sm:text-sm ${
                active ? "text-white" : "text-gray-600 hover:text-red-600"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="portfolio-pill"
                  className="absolute inset-0 rounded-full bg-red-600"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">
                <span className="sm:hidden">{p.short}</span>
                <span className="hidden sm:inline">{p.label}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* A wall of tool logos on white tiles. */
export function ToolsWall({ tools }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {tools.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.05}>
          <div className="group flex h-32 flex-col items-center justify-center gap-3 rounded-3xl border border-[#eadfd9] bg-white p-5 shadow-[0_6px_0_#eadfd9] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_0_#fecaca]">
            <img src={t.img} alt={t.name} loading="lazy" className="h-14 w-full object-contain transition duration-300 group-hover:scale-110" />
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">{t.name}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

const CONTACT = [
  { Icon: Mail, label: "Email", value: "info@rankmantra.com", href: "mailto:info@rankmantra.com" },
  { Icon: Phone, label: "Phone", value: "+91 89792 49912", href: "tel:+918979249912" },
  { Icon: Globe, label: "Website", value: "rankmantra.com", href: "https://rankmantra.com" },
  { Icon: MapPin, label: "Location", value: "Shyam Tower, Shimla Bypass Road, Dehradun 248171" },
];

/* Closing call to action with the contact details from the portfolio PDFs. */
export function PortfolioContact({ title, highlight, lead }) {
  return (
    <section id="contact" className="scroll-mt-24 bg-[#FEFAF8] px-5 pb-24 pt-8 sm:px-8 secondary-font">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-gradient-to-br from-red-600 via-red-600 to-red-800 p-8 text-white shadow-[0_10px_0_#7f1d1d,0_40px_80px_-30px_rgba(220,38,38,0.7)] sm:p-12 lg:p-16">
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-white/10" />
        <div aria-hidden className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              {title} <span className="text-red-200">{highlight}</span>
            </h2>
            <p className="primary-font mt-5 max-w-lg text-base text-red-50/90 md:text-lg">{lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us/"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-red-700 transition hover:bg-red-50"
              >
                Contact us <ArrowRight size={16} />
              </Link>
              <a
                href="https://wa.me/918979249912"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <FaWhatsapp size={18} /> WhatsApp
              </a>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {CONTACT.map(({ Icon, label, value, href }) => {
              const body = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-red-200">{label}</span>
                    <span className="mt-0.5 block text-sm font-semibold leading-snug">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} className="flex h-full items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur transition hover:bg-white/20">
                      {body}
                    </a>
                  ) : (
                    <div className="flex h-full items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">{body}</div>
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
