"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  IoBulbOutline,
  IoDocumentTextOutline,
  IoStatsChartOutline,
  IoPeopleOutline,
  IoMapOutline,
  IoBarChartOutline,
  IoRepeatOutline,
  IoCallOutline,
} from "react-icons/io5";
import { SectionHeading } from "./fx";

const modes = {
  why: {
    label: "Why RankMantra",
    badge: ["Why", "RankMantra"],
    cards: [
      { icon: IoBulbOutline, title: "Strategy First", description: "We plan before we spend, so your budget has a purpose." },
      { icon: IoDocumentTextOutline, title: "Transparent Reporting", description: "Regular, jargon-free reports show exactly what's working." },
      { icon: IoStatsChartOutline, title: "Data-Driven Decisions", description: "Every campaign is tracked, tested and improved." },
      { icon: IoPeopleOutline, title: "One Team, Every Channel", description: "SEO, PPC, social and web work together instead of in silos." },
    ],
  },
  get: {
    label: "What You Get",
    badge: ["What", "You Get"],
    cards: [
      { icon: IoMapOutline, title: "A Custom Plan", description: "A strategy built around your goals and budget, not a template." },
      { icon: IoBarChartOutline, title: "Monthly Reports", description: "Clear numbers on traffic, leads and what your spend earned." },
      { icon: IoRepeatOutline, title: "Ongoing Optimisation", description: "Campaigns are reviewed and improved, never left on autopilot." },
      { icon: IoCallOutline, title: "Direct Team Access", description: "Call or meet the people actually working on your account." },
    ],
  },
};

const WhyChooseUs = () => {
  const [mode, setMode] = useState("why");
  const reduce = useReducedMotion();
  const isGet = mode === "get";
  const current = modes[mode];

  const labelClass = (active) =>
    `text-sm sm:text-lg font-semibold transition-colors ${
      active ? "text-red-600" : "text-gray-700 hover:text-gray-900"
    }`;

  return (
    <section className="w-full bg-[#FAF7F5] px-6 py-20 lg:py-24 secondary-font overflow-hidden border-b border-orange-100">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Businesses Choose"
          highlight="RankMantra"
          lead="Based in Dehradun and serving clients across India and abroad, we focus on the things that actually move your numbers."
        />

        {/* Toggle */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-3 sm:gap-5 rounded-full bg-white px-5 sm:px-8 py-3.5 shadow-[0_10px_30px_-12px_rgba(122,105,96,0.35)] border border-gray-100">
            <button type="button" onClick={() => setMode("why")} className={labelClass(!isGet)}>
              {modes.why.label}
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={isGet}
              aria-label="Show what you get"
              onClick={() => setMode(isGet ? "why" : "get")}
              className="relative h-9 w-[72px] shrink-0 rounded-full bg-[#1f1a17] shadow-inner focus:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
            >
              <span
                className={`absolute top-1 left-1 h-7 w-7 rounded-full bg-white shadow-md transition-transform duration-300 ${
                  isGet ? "translate-x-9" : "translate-x-0"
                }`}
              />
            </button>
            <button type="button" onClick={() => setMode("get")} className={labelClass(isGet)}>
              {modes.get.label}
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="relative mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={reduce ? false : { opacity: 0, rotateX: -12, y: 20 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, rotateX: 12, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 1200 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {current.cards.map((card, index) => {
                const Icon = card.icon;
                const isRight = index % 2 === 1;
                return (
                  <div key={card.title} className="relative">
                    <div
                      aria-hidden="true"
                      className={`absolute top-10 bottom-10 w-16 rounded-[28px] bg-gradient-to-b from-red-500 to-red-700 ${
                        isRight ? "-right-3 sm:-right-5" : "-left-3 sm:-left-5"
                      }`}
                    />
                    <article
                      className={`group relative h-full min-h-[260px] md:min-h-[300px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2b221e] via-[#211a17] to-[#141010] p-8 sm:p-12 flex flex-col justify-center shadow-[0_25px_50px_-20px_rgba(20,16,16,0.6)] transition-transform duration-300 hover:-translate-y-1 ${
                        isRight ? "md:items-end md:text-right" : ""
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-4 text-[90px] font-extrabold leading-none text-white/[0.04] select-none ${
                          isRight ? "left-8" : "right-8"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon size={40} aria-hidden="true" className="text-red-500 transition-transform duration-300 group-hover:scale-110" />
                      <h3 className="mt-8 text-2xl sm:text-3xl font-bold text-white">{card.title}</h3>
                      <p className="mt-4 max-w-sm text-base sm:text-lg leading-relaxed text-gray-300 primary-font">
                        {card.description}
                      </p>
                    </article>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Centre badge */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-52 w-52 items-center justify-center rounded-[44px] bg-[#FAF7F5]">
            <div className="flex h-44 w-44 flex-col items-center justify-center rounded-full bg-gradient-to-br from-red-400 via-red-600 to-red-800 text-white shadow-[inset_0_4px_10px_rgba(255,255,255,0.35),0_15px_30px_-10px_rgba(185,28,28,0.6)] animate-[floatY_5s_ease-in-out_infinite]">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-red-100">{current.badge[0]}</span>
              <span className="text-xl font-bold">{current.badge[1]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
