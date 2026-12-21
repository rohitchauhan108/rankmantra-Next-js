"use client";

import { Search, Map, Rocket, TrendingUp } from "lucide-react";
import { Reveal, SectionHeading, TiltCard } from "./fx";

const steps = [
  {
    icon: Search,
    title: "Audit & Research",
    text: "We study your website, competitors and audience to find the real opportunities.",
    chips: ["Site audit", "Keywords", "Competitors"],
  },
  {
    icon: Map,
    title: "Custom Strategy",
    text: "A clear plan built around your goals, budget and timeline, agreed with you.",
    chips: ["Goals", "Budget", "Roadmap"],
  },
  {
    icon: Rocket,
    title: "Launch & Optimise",
    text: "Campaigns go live, and we fine-tune them every week based on real data.",
    chips: ["SEO", "Ads", "Social"],
  },
  {
    icon: TrendingUp,
    title: "Report & Grow",
    text: "Monthly, jargon-free reports show your progress and where we push next.",
    chips: ["Reports", "Insights", "Scale"],
  },
];

export default function Process() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-20 lg:py-24 px-6 secondary-font border-b border-orange-100">
      <SectionHeading
        eyebrow="How We Work · Free, No Obligation"
        title="From First Call to"
        highlight="Measurable Growth"
        lead="A simple four-step process, with you in the loop at every stage."
      />

      <div className="relative mx-auto mt-16 max-w-7xl">
        {/* Connector line across the step pucks */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-[12%] right-[12%] top-[52px] h-[3px] rounded-full bg-gradient-to-r from-red-200 via-red-500 to-red-200"
        />

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <div className="flex h-full flex-col items-center text-center">
                <div className="relative z-10 flex h-[104px] w-[104px] items-center justify-center rounded-full bg-white shadow-[0_8px_0_#fecaca,0_25px_40px_-15px_rgba(220,38,38,0.45)]">
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[inset_0_3px_8px_rgba(255,255,255,0.35)]">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-red-100">
                      Step
                    </span>
                    <span className="text-2xl font-extrabold leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <TiltCard max={8} className="mt-8 w-full flex-1 rounded-3xl">
                  <div className="h-full rounded-3xl border border-gray-100 bg-gradient-to-b from-white to-[#FAF7F5] p-6 shadow-[0_20px_45px_-22px_rgba(122,105,96,0.45)]">
                    <s.icon className="mx-auto text-red-600" size={30} />
                    <h3 className="mt-4 text-xl font-bold text-gray-900">{s.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 primary-font leading-relaxed">{s.text}</p>
                    <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                      {s.chips.map((c) => (
                        <span
                          key={c}
                          className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
