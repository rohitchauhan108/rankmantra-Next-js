"use client";

import { ArrowUpRight, ChartColumnIncreasing, Search, ShieldCheck, Target, Trophy, Users } from "lucide-react";
import { HeroBackdrop } from "@/components/ui/ServiceHero";
import { TiltCard } from "@/components/home/fx";
import { scrollToContact } from "@/components/web-develop/ui";
import motion from "@/components/ui/SectionMotion.module.css";
import { Stage, onQuad, primaryButton, roundedPath } from "@/components/wordpress-development/shapes";

const stats = [
  { Icon: Trophy, value: "#1", label: "Rankings" },
  { Icon: ChartColumnIncreasing, value: "3X", label: "More Traffic" },
  { Icon: Users, value: "Higher", label: "Conversions" },
  { Icon: ShieldCheck, value: "Long-Term", label: "Growth" },
];

function Screen() {
  return (
    <div className="relative h-full overflow-hidden rounded-[10px] bg-gradient-to-br from-[#2b2224] to-[#161110]">
      <span className="absolute left-9 top-[92px] text-[84px] font-extrabold leading-none tracking-tight text-white">SEO</span>
      <svg viewBox="0 0 200 190" fill="none" className="absolute right-6 top-9 h-[205px] w-[216px]">
        <defs>
          <linearGradient id="seo-bar" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ef4444" /><stop offset="1" stopColor="#7f1d1d" /></linearGradient>
        </defs>
        {[[18, 42], [62, 66], [106, 88], [150, 124]].map(([x, h]) => (
          <rect key={x} x={x} y={186 - h} width="30" height={h} rx="3" fill="url(#seo-bar)" />
        ))}
        <path d="M4 142 L56 106 L96 92 L176 18" stroke="#fecaca" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M150 18 L180 14 L178 44" stroke="#fecaca" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="absolute bottom-[58px] left-[100px] flex h-[46px] w-[252px] items-center rounded-full bg-white pl-5">
        <span className="h-2 w-24 rounded-full bg-gray-200" />
        <span className="ml-auto grid h-[46px] w-[52px] place-items-center rounded-full bg-red-600 text-white"><Search size={24} strokeWidth={2.6} /></span>
      </span>
    </div>
  );
}

function Plant() {
  const leaves = [
    "M50 96 C26 84 8 62 2 34 C30 40 48 62 50 96Z", "M52 96 C78 82 96 60 104 34 C74 40 54 62 52 96Z",
    "M50 92 C34 60 36 26 54 2 C72 30 70 64 50 92Z", "M48 100 C26 104 2 94 -14 76 C12 70 36 80 48 100Z",
    "M54 100 C78 104 102 94 120 76 C92 70 66 80 54 100Z",
  ];
  return (
    <svg viewBox="-16 0 138 182" className={`${motion.pop} absolute left-[548px] top-[190px] h-[178px] w-[135px] overflow-visible`}>
      <defs>
        <linearGradient id="seo-leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#84cc16" /><stop offset="1" stopColor="#3f6212" /></linearGradient>
        <linearGradient id="seo-pot"><stop stopColor="#a8a29e" /><stop offset="0.4" stopColor="#fafaf9" /><stop offset="1" stopColor="#a8a29e" /></linearGradient>
      </defs>
      {leaves.map((d) => <path key={d} d={d} fill="url(#seo-leaf)" stroke="#365314" strokeWidth="0.8" />)}
      <path d="M50 92 V116" stroke="#3f6212" strokeWidth="4" />
      <path d="M14 110 H90 L84 174 Q83 182 74 182 H30 Q21 182 20 174Z" fill="url(#seo-pot)" />
    </svg>
  );
}

function Badge({ Icon, children, className, from }) {
  return (
    <span style={{ "--from": from }} className={`${motion.side} absolute flex items-center gap-3 whitespace-nowrap rounded-xl bg-gradient-to-b from-white to-red-50 px-5 py-4 text-[17px] font-bold text-gray-900 shadow-[0_14px_30px_rgba(0,0,0,0.45)] ${className}`}>
      <Icon size={26} className="text-red-600" /> {children}
    </span>
  );
}

/* Laptop on a red-lit slab. Decorative: what its labels say is also in the page text. */
function LaptopScene() {
  return (
    <Stage width={700} height={480} className={`${motion.center} mx-auto [--s:0.48] min-[420px]:[--s:0.54] sm:[--s:0.9] lg:[--s:0.72] xl:[--s:0.95]`}>
      <div aria-hidden="true">
        <svg viewBox="0 0 700 480" fill="none" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id="seo-slab"><stop stopColor="#ef4444" /><stop offset="0.35" stopColor="#7f1d1d" /><stop offset="1" stopColor="#44403c" /></linearGradient>
            <linearGradient id="seo-lid" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#57534e" /><stop offset="1" stopColor="#fca5a5" /></linearGradient>
            <filter id="seo-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="34" /></filter>
          </defs>
          <path d="M300 -60 C120 -40 20 90 60 250" stroke="#ef4444" strokeOpacity="0.35" strokeWidth="1.5" />
          <ellipse cx="400" cy="230" rx="260" ry="150" fill="#dc2626" opacity="0.6" filter="url(#seo-glow)" />
          <path d={roundedPath([[46, 404], [548, 392], [482, 470], [56, 444]], 20)} fill="url(#seo-slab)" />
          <path d={roundedPath([[186, 372], [546, 376], [506, 424], [82, 406]], 12)} fill="#292524" />
          <path d={roundedPath([[206, 130], [572, 64], [550, 380], [180, 370]], 18)} fill="url(#seo-lid)" />
        </svg>
        <div className="absolute left-0 top-0 rounded-[8px] bg-gradient-to-r from-[#fca5a5] via-[#93c5fd] to-[#d6d3d1] p-3" style={onQuad(480, 200, [[188, 364], [544, 370], [504, 414], [86, 396]])}>
          <div className="grid h-[112px] grid-cols-12 gap-1.5">
            {Array.from({ length: 48 }, (_, i) => <span key={i} className="rounded-[4px] bg-[#1c1917]/80" />)}
          </div>
          <span className="mx-auto mt-3 block h-[52px] w-40 rounded-md bg-black/10" />
        </div>
        <div className="absolute left-0 top-0 rounded-[18px] bg-[#0c0a09] p-3" style={onQuad(480, 372, [[213, 137], [564, 75], [543, 371], [187, 362]])}>
          <Screen />
        </div>
        <Plant />
        <Badge from="0 110px" Icon={ChartColumnIncreasing} className="left-[290px] top-[18px] -rotate-[4deg]">Higher Rankings</Badge>
        <Badge from="160px 0" Icon={Target} className="left-[2px] top-[258px] -rotate-2">Targeted Traffic</Badge>
        <Badge from="-160px 0" Icon={Users} className="left-[458px] top-[354px]">More Conversions</Badge>
      </div>
    </Stage>
  );
}

function HeroWave() {
  const edge = "M0 62 C80 30 180 22 270 36 C370 52 430 66 540 58 C660 48 740 20 860 24 C1000 30 1080 88 1230 86 C1330 84 1400 50 1440 16 V150 H0Z";
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 150" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[70px] w-full sm:h-[110px] lg:h-[150px]">
      <defs>
        <radialGradient id="seo-wave" cx="1" cy="0.1" r="0.3"><stop stopColor="#f87171" /><stop offset="1" stopColor="#fff" /></radialGradient>
      </defs>
      <path d={edge} fill="url(#seo-wave)" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#161110] px-5 pb-28 pt-28 text-white sm:px-8 sm:pb-36 lg:pb-44 lg:pt-32">
      <HeroBackdrop />
      <div aria-hidden="true" className="absolute -bottom-32 -left-20 h-80 w-[30rem] rounded-full bg-red-700/40 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-32 right-0 h-80 w-[36rem] rounded-full bg-red-600/50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-4">
          <div>
            <p className="inline-block rounded-full border border-red-400/40 bg-red-950/50 px-5 py-2 text-sm font-semibold">SEO &amp; Digital Marketing</p>
            <h1 className="mt-6 text-[2.5rem] leading-[1.1] text-white sm:text-6xl lg:text-5xl xl:text-[4rem] xl:leading-[1.08]">
              Search Engine Optimization &amp; <span className="block text-red-500">Marketing</span>
            </h1>
            <p className="mt-6 max-w-[30rem] text-base leading-relaxed text-gray-300 md:text-lg">
              Data-driven SEO and strategic digital marketing to boost rankings, drive targeted traffic, and grow your business online.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button type="button" onClick={scrollToContact} className={`${primaryButton} focus-visible:outline-white`}>
                Grow My Rankings <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <a
                href="#seo-services"
                className="rounded-full border border-white/40 px-6 py-3.5 font-bold transition-colors hover:bg-white hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7"
              >
                Our SEO Services
              </a>
            </div>
          </div>
          <TiltCard max={6} glare={false}><LaptopScene /></TiltCard>
        </div>

        <ul data-motion="row" className="mt-14 grid grid-cols-2 gap-y-8 rounded-3xl border border-white/15 bg-white/[0.03] px-4 py-7 sm:px-8 lg:mt-12 lg:grid-cols-4 lg:divide-x lg:divide-white/15 lg:px-4">
          {stats.map(({ Icon, value, label }) => (
            <li key={value} className="flex items-center gap-3 sm:justify-center sm:gap-5">
              <Icon size={42} strokeWidth={1.8} aria-hidden="true" className="h-8 w-8 shrink-0 text-red-500 sm:h-[42px] sm:w-[42px]" />
              <span className="leading-snug">
                <span className="block text-lg font-bold sm:text-xl">{value}</span>
                <span className="text-sm text-gray-300 sm:text-base">{label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <HeroWave />
    </section>
  );
}
