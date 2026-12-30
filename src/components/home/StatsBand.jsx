"use client";

import Link from "next/link";
import { CalendarCheck, Users, Layers, Star, ArrowRight } from "lucide-react";
import { CountUp, Reveal, TiltCard } from "./fx";

const YEARS = new Date().getFullYear() - 2015;

const stats = [
  { icon: CalendarCheck, value: YEARS, suffix: "+", label: "Years of digital growth", note: "Since 2015" },
  { icon: Users, value: 150, suffix: "+", label: "Brands served", note: "India & overseas" },
  { icon: Layers, value: 16, suffix: "", label: "Services under one roof", note: "Marketing + web" },
  { icon: Star, value: 4.8, suffix: "/5", label: "Client satisfaction", note: "Average rating", decimal: true },
];

export default function StatsBand({ showRating = true }) {
  const shown = showRating ? stats : stats.filter((s) => !s.decimal);
  return (
    <section className="relative overflow-hidden bg-[#161110] py-16 lg:py-20 px-6 secondary-font">
      {/* Grid lines + glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div aria-hidden="true" className="absolute -top-32 left-1/4 h-80 w-80 rounded-full bg-red-600/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-[#7A6960]/40 blur-3xl" />

      <div className={`relative mx-auto max-w-7xl grid gap-5 ${showRating ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
        {shown.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <TiltCard className="h-full rounded-3xl">
              <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-7 backdrop-blur-sm shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)]">
                <div className="flex items-center justify-between [transform:translateZ(30px)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_6px_0_#7f1d1d]">
                    <s.icon size={22} />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                    {s.note}
                  </span>
                </div>
                <p className="mt-6 text-5xl font-extrabold text-white [transform:translateZ(40px)]">
                  {s.decimal ? (
                    <>
                      {s.value}
                      <span className="text-red-500">{s.suffix}</span>
                    </>
                  ) : (
                    <>
                      <CountUp to={s.value} />
                      <span className="text-red-500">{s.suffix}</span>
                    </>
                  )}
                </p>
                <p className="mt-2 text-base text-gray-300 primary-font">{s.label}</p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3} className="relative mx-auto mt-10 max-w-7xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-red-600 to-red-700 px-7 py-5 shadow-[0_8px_0_#7f1d1d,0_30px_50px_-20px_rgba(220,38,38,0.6)]">
          <p className="text-lg sm:text-xl font-bold text-white text-center sm:text-left">
            Get a free growth plan for your business: no cost, no obligation.
          </p>
          <Link
            href="/contact-us/"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-red-600 shadow-[0_4px_0_#fecaca] transition-transform hover:-translate-y-0.5"
          >
            Free Growth Plan
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
