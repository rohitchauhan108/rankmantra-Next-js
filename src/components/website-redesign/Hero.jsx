"use client";

import { ArrowUpRight, ChartNoAxesColumnIncreasing, MonitorSmartphone, ShieldCheck, Zap } from "lucide-react";
import { HeroBackdrop } from "@/components/ui/ServiceHero";
import { TiltCard } from "@/components/home/fx";
import { scrollToContact } from "@/components/web-develop/ui";
import { primaryButton } from "@/components/wordpress-development/shapes";
import { RedesignLaptop } from "./Art";

const benefits = [
  { Icon: Zap, label: ["Modern Look", "& Feel"] },
  { Icon: MonitorSmartphone, label: ["Better", "User Experience"] },
  { Icon: ChartNoAxesColumnIncreasing, label: ["Higher", "Conversions"] },
  { Icon: ShieldCheck, label: ["Faster, Secure", "& Mobile-Ready"] },
];

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#161110] px-5 pb-28 pt-28 text-white sm:px-8 sm:pb-36 lg:pb-44 lg:pt-28">
        <HeroBackdrop />
        <div aria-hidden="true" className="absolute -bottom-36 -left-40 h-96 w-[30rem] rounded-full bg-red-600/80 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 -right-32 h-80 w-[36rem] rounded-full bg-red-600/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-4">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-red-400/40 bg-red-950/50 px-5 py-2 text-sm font-semibold">
              <MonitorSmartphone size={17} aria-hidden="true" className="text-red-400" /> Modern Digital Presence
            </p>
            <h1 className="mt-6 text-[2.75rem] leading-[1.08] text-white sm:text-7xl lg:text-5xl xl:text-[4.25rem]">
              Website <span className="block text-red-500">Redesigning</span>
            </h1>
            <p className="mt-6 max-w-[29rem] text-base leading-relaxed text-gray-300 md:text-lg">
              Revitalize your online presence with our comprehensive website redesign services. We modernize your site with
              current design trends, improved functionality, and a better user experience.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button type="button" onClick={scrollToContact} className={`${primaryButton} focus-visible:outline-white`}>
                Schedule a Call <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <a
                href="#before-after"
                className="rounded-full border border-white/40 px-6 py-3.5 font-bold transition-colors hover:bg-white hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7"
              >
                View Before &amp; After
              </a>
            </div>
          </div>
          <TiltCard max={6} glare={false}><RedesignLaptop /></TiltCard>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 110" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[56px] w-full sm:h-[84px] lg:h-[110px]">
          <path d="M1060 92 C1200 84 1330 46 1440 2 V111 H1000Z" fill="#fca5a5" opacity="0.6" />
          <path d="M0 82 C70 44 140 34 220 36 C340 38 420 78 540 78 C670 78 740 22 870 22 C1000 22 1090 72 1220 72 C1320 72 1390 48 1440 24 V111 H0Z" fill="#fff" />
        </svg>
      </section>

      <div className="bg-white px-5 pb-14 pt-8 sm:px-8 lg:pb-20">
        <ul data-motion="row" className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gray-200">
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
