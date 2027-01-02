"use client";

import { ArrowUpRight, Gem, RefreshCw, ShieldCheck, Zap } from "lucide-react";
import { HeroBackdrop } from "@/components/ui/ServiceHero";
import { TiltCard } from "@/components/home/fx";
import { scrollToContact } from "@/components/web-develop/ui";
import { primaryButton } from "@/components/wordpress-development/shapes";
import { LogoTablet } from "./Art";

const benefits = [
  { Icon: Gem, label: ["Unique &", "Custom Designs"] },
  { Icon: Zap, label: ["Brand-Focused", "& Meaningful"] },
  { Icon: RefreshCw, label: ["Multiple", "Concepts"] },
  { Icon: ShieldCheck, label: ["High-Quality", "& Versatile Files"] },
];

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#161110] px-5 pb-28 pt-28 text-white sm:px-8 sm:pb-36 lg:pb-40 lg:pt-28">
        <HeroBackdrop />
        <div aria-hidden="true" className="absolute -bottom-40 left-[20%] h-96 w-[44rem] rounded-full bg-red-700/50 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 -right-40 h-[30rem] w-[40rem] rounded-full bg-[#5c1212] blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-950/50 px-5 py-2 text-sm font-semibold">
              Creative Branding <ArrowUpRight size={15} aria-hidden="true" className="text-red-400" />
            </p>
            <h1 className="mt-6 text-[2.75rem] leading-[1.08] text-white sm:text-7xl lg:text-5xl xl:text-[4.5rem]">
              Logo <span className="text-red-500">Design</span>
            </h1>
            <p className="mt-6 max-w-[28rem] text-base leading-relaxed text-gray-300 md:text-lg">
              Create a memorable brand identity with our professional logo design services. We design unique, creative logos
              that capture your brand&apos;s essence.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button type="button" onClick={scrollToContact} className={`${primaryButton} focus-visible:outline-white`}>
                Schedule a Call <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <a
                href="#logo-work"
                className="rounded-full border border-white/40 px-6 py-3.5 font-bold transition-colors hover:bg-white hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7"
              >
                View Our Work
              </a>
            </div>
          </div>
          <TiltCard max={6} glare={false}><LogoTablet /></TiltCard>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[46px] w-full sm:h-[70px] lg:h-[90px]">
          <path d="M0 22 C90 10 200 14 300 30 C380 42 440 56 520 66 L400 91 H0Z M1120 84 C1240 78 1350 42 1440 2 V91 H1060Z" fill="#dc2626" />
          <path d="M0 78 C60 46 130 34 220 34 C360 36 470 68 600 68 C720 68 760 48 850 50 C960 52 1040 78 1160 78 C1280 78 1360 64 1440 52 V91 H0Z" fill="#fff" />
        </svg>
      </section>

      <div className="bg-white px-5 pb-14 pt-8 sm:px-8 lg:pb-20">
        <ul data-motion="row" className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-red-100">
          {benefits.map(({ Icon, label }) => (
            <li key={label[0]} className="flex items-center gap-3 sm:gap-5 lg:justify-center lg:py-3">
              <Icon strokeWidth={1.9} aria-hidden="true" className="h-8 w-8 shrink-0 text-red-600 sm:h-12 sm:w-12" />
              <span className="text-sm font-bold leading-snug text-gray-900 sm:text-lg sm:leading-snug lg:text-base xl:text-lg xl:leading-snug">{label[0]} <br />{label[1]}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
