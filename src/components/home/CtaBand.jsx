"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Code,
  MapPin,
  MousePointerClick,
  Search,
  Share2,
  ShieldCheck,
  Star,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Reveal } from "./fx";
import { Globe } from "./ServicesGlobe";

const YEARS = new Date().getFullYear() - 2015;

/* Icons that orbit the globe on the dashed circle. */
const orbit = [
  { Icon: Search, label: "SEO" },
  { Icon: Share2, label: "Social media" },
  { Icon: BarChart3, label: "Analytics" },
  { Icon: Code, label: "Web development" },
  { Icon: MapPin, label: "Local SEO" },
  { Icon: MousePointerClick, label: "PPC" },
];

/* Little twinkling dots scattered over the card. */
const sparkles = [
  "left-[8%] top-[14%]",
  "left-[46%] top-[10%]",
  "left-[30%] bottom-[12%]",
  "right-[40%] bottom-[22%]",
  "left-[18%] top-[48%]",
  "right-[6%] top-[30%]",
];

function OrbitGlobe() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      {/* Dashed orbit, slowly turning; icons counter-turn so they stay upright */}
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/25 animate-[spin_45s_linear_infinite] motion-reduce:animate-none">
        {orbit.map(({ Icon, label }, i) => {
          const a = (i / orbit.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <div
              key={label}
              title={label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}
            >
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white text-red-600 shadow-[0_6px_0_#fecaca,0_18px_30px_-10px_rgba(0,0,0,0.45)] animate-[spin_45s_linear_infinite_reverse] motion-reduce:animate-none">
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Soft inner halo */}
      <div className="absolute inset-[18%] rounded-full bg-white/10 ring-1 ring-white/15 shadow-[inset_0_0_60px_rgba(255,255,255,0.12)]" />

      {/* Globe with a tilted ring around it */}
      <div aria-hidden="true" className="absolute inset-[30%]">
        {/* back half of the ring, behind the globe */}
        <div className="absolute left-[-28%] right-[-28%] top-[36%] bottom-[36%] rounded-[50%] border-[5px] border-amber-300 [transform:rotate(-18deg)]" />
        <div className="relative h-full w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)]">
          <Globe />
        </div>
        {/* front half of the ring, drawn over the globe */}
        <div className="absolute left-[-28%] right-[-28%] top-[36%] bottom-[36%] rounded-[50%] border-[5px] border-amber-300 [clip-path:inset(50%_0_0_0)] [transform:rotate(-18deg)] shadow-[0_6px_12px_-4px_rgba(0,0,0,0.35)]" />
      </div>

      {/* Trust card */}
      <div className="absolute bottom-[4%] left-0 sm:-left-[4%] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_6px_0_rgba(0,0,0,0.12),0_20px_35px_-12px_rgba(0,0,0,0.45)] animate-[floatY_5s_ease-in-out_infinite]">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <ShieldCheck size={20} />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-bold text-gray-900">Trusted by 150+ brands</p>
          <p className="text-xs text-gray-500">Dehradun · India · Overseas</p>
        </div>
      </div>
    </div>
  );
}

export default function CtaBand() {
  return (
    <section className="w-full bg-white px-4 sm:px-6 py-20 secondary-font">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-red-600 via-red-700 to-[#4a1414] px-6 py-14 sm:px-12 lg:px-16 lg:py-16 shadow-[0_14px_0_#5b1515,0_50px_80px_-30px_rgba(185,28,28,0.7)]">
          {/* Grid + glows + sparkles */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div aria-hidden="true" className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-32 right-10 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl" />
          {sparkles.map((pos, i) => (
            <span
              key={pos}
              aria-hidden="true"
              className={`absolute ${pos} h-1.5 w-1.5 rounded-full bg-white animate-pulse`}
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ))}

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            {/* Copy */}
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                Free consultation · No obligation
              </span>

              <h2 className="mt-6 text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight text-white">
                Ready to grow your business{" "}
                <span className="text-amber-300">online?</span>
              </h2>

              <p className="mx-auto lg:mx-0 mt-5 max-w-xl text-base sm:text-lg text-red-100 primary-font leading-relaxed">
                Tell us about your goals and get a free, no-obligation growth
                plan from our Dehradun team, wherever your business is.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/contact-us/"
                  className="group inline-flex items-center gap-2 rounded-full bg-amber-300 px-7 py-4 text-base sm:text-lg font-bold text-gray-900 shadow-[0_6px_0_#b45309] transition-transform hover:-translate-y-1"
                >
                  Get a Free Proposal
                  <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="https://wa.me/918979249912"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-7 py-[14px] text-base sm:text-lg font-bold text-white transition-colors hover:bg-white/10"
                >
                  <FaWhatsapp size={20} /> WhatsApp Us
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-sm sm:text-base text-red-100">
                <span>
                  <strong className="text-white">{YEARS}+ years</strong> in digital marketing
                </span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/50" />
                <span>
                  <strong className="text-white">150+</strong> brands
                </span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/50" />
                <span className="inline-flex items-center gap-1.5">
                  <span className="flex text-amber-300" aria-label="5 stars">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} size={15} fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                  <strong className="text-white">Google reviews</strong>
                </span>
              </div>
            </div>

            {/* Globe */}
            <div className="px-6 sm:px-10 lg:px-4">
              <OrbitGlobe />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
